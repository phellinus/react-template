import { request } from '../client'

/** 查询示例指南所需的路径参数 */
export interface GetGuideRequest {
    /** 指南文件名 */
    slug: string
}

/** 示例指南的业务数据 */
export interface Guide {
    /** 指南标题 */
    title: string
    /** 指南摘要 */
    description: string
}

/**
 * 从站点自带的 JSON 获取示例指南
 * @param params 指南路径参数
 * @param signal 取消请求的信号
 * @returns 示例指南
 * @throws ApiError 表示请求失败或响应格式异常
 */
export function getGuide({ slug }: GetGuideRequest, signal?: AbortSignal): Promise<Guide> {
    // 示例文件由前端站点托管，部署子路径或配置独立后端时仍从正确位置读取
    return request<Guide>({
        method: 'GET',
        baseURL: import.meta.env.BASE_URL,
        url: `examples/guides/${encodeURIComponent(slug)}.json`,
        signal,
        withCredentials: false,
    })
}
