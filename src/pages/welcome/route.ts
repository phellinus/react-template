import type { LoaderFunctionArgs } from 'react-router-dom'
import { getGuide } from '@/api/examples/guides'
import type { Guide } from '@/api/examples/guides'

export { WelcomePage as Component } from './WelcomePage'

const STARTER_GUIDE_SLUG = 'getting-started'

/**
 * 在进入指南页时加载示例数据
 * @param args React Router 提供的加载器参数
 * @returns 指南页面所需的数据
 * @throws ApiError 表示示例请求失败
 */
export function loader({ request }: LoaderFunctionArgs): Promise<Guide> {
    // 路由变化时让 React Router 取消旧请求，避免页面切换后继续加载无关数据
    return getGuide({ slug: STARTER_GUIDE_SLUG }, request.signal)
}
