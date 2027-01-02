import type { ApiResponse } from './types'

interface ApiErrorOptions extends ErrorOptions {
    // 后端返回业务状态码时才有值
    code?: ApiResponse<unknown>['code']
    // 服务端返回 HTTP 响应时才有值
    status?: number
}

/** 表示业务失败、HTTP 失败或响应格式异常 */
export class ApiError extends Error {
    /** 后端业务状态码 */
    readonly code?: ApiResponse<unknown>['code']

    /** HTTP 状态码 */
    readonly status?: number

    /**
     * 创建可供调用方识别的 API 错误
     * @param message 错误提示
     * @param options 后端状态及原始错误
     */
    constructor(message: string, options: ApiErrorOptions = {}) {
        super(message, options)
        this.name = 'ApiError'
        this.code = options.code
        this.status = options.status
    }
}
