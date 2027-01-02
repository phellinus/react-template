import type { AxiosRequestConfig } from 'axios'

/**
 * 描述后端返回的 JSON 响应结构
 * @typeParam Data 业务数据类型
 */
export interface ApiResponse<Data> {
    /** 业务状态码，兼容以字符串返回状态码的后端 */
    code: number | string
    /** 后端提供的提示文字 */
    msg?: string | null
    /** 业务数据 */
    data: Data
}

/**
 * 描述 API 请求配置及其请求体和查询参数
 * @typeParam Body 请求体类型
 * @typeParam Params 查询参数类型
 */
export type ApiRequestConfig<Body, Params extends object> = Omit<AxiosRequestConfig<Body>, 'params'> & {
    /** URL 查询参数 */
    params?: Params
}
