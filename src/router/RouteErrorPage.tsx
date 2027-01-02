import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { PageContent } from '@/components/PageContent/PageContent'
import { PageHeader } from '@/components/PageHeader/PageHeader'
import { ROUTE_PATHS } from '@/constants/routes'

/**
 * 渲染路由加载或页面渲染失败后的恢复入口
 * @returns 路由错误页
 */
export function RouteErrorPage(): ReactElement {
    return (
        <PageContent>
            <PageHeader title='页面加载失败' description='请稍后重试，或返回首页继续浏览。' />
            <Link to={ROUTE_PATHS.HOME}>返回首页</Link>
        </PageContent>
    )
}
