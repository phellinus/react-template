import axios from 'axios'
import type { AxiosResponse } from 'axios'
import { ROUTE_PATHS } from '@/constants/routes'
import { ApiError } from './ApiError'
import { API_CODES, HTTP_UNAUTHORIZED_STATUS, REQUEST_TIMEOUT_MS } from './constants'
import type { ApiRequestConfig, ApiResponse } from './types'

const client = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: REQUEST_TIMEOUT_MS,
    timeoutErrorMessage: '请求超时，请稍后重试',
    withCredentials: true,
})

function hasBusinessCode(value: unknown): value is Pick<ApiResponse<unknown>, 'code'> {
    // 静态站点的回退规则有时会在接口路径返回 HTML，需要先确认业务状态码存在
    return (
        typeof value === 'object' &&
        value !== null &&
        'code' in value &&
        (typeof value.code === 'number' || typeof value.code === 'string')
    )
}

function redirectIfUnauthorized(status?: number, code?: ApiResponse<unknown>['code']): void {
    if (status !== HTTP_UNAUTHORIZED_STATUS && String(code) !== String(API_CODES.UNAUTHORIZED)) {
        return
    }

    const appUrl = new URL(import.meta.env.BASE_URL, window.location.origin)
    const loginUrl = new URL(ROUTE_PATHS.LOGIN.slice(1), appUrl)
    const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, '')

    // 登录请求本身也可能返回 401，避免用户留在登录页时被反复重载
    if (currentPath !== loginUrl.pathname.toLowerCase()) {
        window.location.replace(loginUrl.href)
    }
}

function normalizeHttpError(error: unknown): unknown {
    // 保留 Axios 的取消错误，调用方可以按原有方式区分取消和失败
    if (axios.isCancel(error) || !axios.isAxiosError<Partial<ApiResponse<unknown>>, unknown>(error)) {
        return error
    }

    const status = error.response?.status
    const payload = error.response?.data
    const code = hasBusinessCode(payload) ? payload.code : undefined
    const message = typeof payload?.msg === 'string' ? payload.msg : undefined
    redirectIfUnauthorized(status, code)

    return new ApiError(message || error.message || '请求失败', { code, status, cause: error })
}

function unwrapResponse<Data, Body>(response: AxiosResponse<ApiResponse<Data>, Body>): Data {
    const { data: payload, status } = response
    if (!hasBusinessCode(payload)) {
        throw new ApiError('接口响应格式不正确', { status })
    }

    if (String(payload.code) !== String(API_CODES.SUCCESS)) {
        redirectIfUnauthorized(status, payload.code)
        const message = typeof payload.msg === 'string' ? payload.msg : undefined
        throw new ApiError(message || '请求失败', { code: payload.code, status })
    }

    if (!Object.hasOwn(payload, 'data')) {
        throw new ApiError('接口响应缺少数据字段', { code: payload.code, status })
    }

    return payload.data
}

/**
 * 发送 API 请求并返回成功响应的业务数据
 * @typeParam Data 业务数据类型
 * @typeParam Body 请求体类型
 * @typeParam Params 查询参数类型
 * @param config 请求方法、地址、参数和取消信号等配置
 * @returns 响应中的 data 字段
 * @throws ApiError 表示业务失败、HTTP 失败或响应格式异常，取消时保留 Axios 原始错误
 */
export async function request<Data, Body = unknown, Params extends object = object>(
    config: ApiRequestConfig<Body, Params>,
): Promise<Data> {
    const response = await client
        .request<ApiResponse<Data>, AxiosResponse<ApiResponse<Data>, Body>, Body>(config)
        .catch((error: unknown): never => {
            throw normalizeHttpError(error)
        })

    return unwrapResponse(response)
}
