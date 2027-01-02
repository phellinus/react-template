/** 后端响应约定中的业务状态码 */
export const API_CODES = {
    SUCCESS: 200,
    UNAUTHORIZED: 40001,
} as const

/** 用于识别会话失效的 HTTP 状态码 */
export const HTTP_UNAUTHORIZED_STATUS = 401

/** 单次 API 请求的默认超时时间，单位为毫秒 */
export const REQUEST_TIMEOUT_MS = 3000
