import type { ReactElement } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { PageContent } from '@/components/PageContent/PageContent'
import { ROUTE_PATHS } from '@/constants/routes'
import { AppLayout } from '@/layouts/AppLayout/AppLayout'
import { RouteErrorPage } from './RouteErrorPage'

function RouteLoading(): ReactElement {
    return (
        <PageContent>
            <div role='status'>正在加载页面</div>
        </PageContent>
    )
}

/** 注册站点布局、独立登录页和路由级兜底 */
export const router = createBrowserRouter(
    [
        {
            ErrorBoundary: RouteErrorPage,
            HydrateFallback: RouteLoading,
            children: [
                {
                    Component: AppLayout,
                    children: [
                        {
                            index: true,
                            lazy: () =>
                                import('@/pages/home/HomePage').then(({ HomePage }) => ({ Component: HomePage })),
                        },
                        {
                            path: ROUTE_PATHS.WELCOME,
                            lazy: () => import('@/pages/welcome/route'),
                        },
                        {
                            path: '*',
                            lazy: () =>
                                import('@/pages/not-found/NotFoundPage').then(({ NotFoundPage }) => ({
                                    Component: NotFoundPage,
                                })),
                        },
                    ],
                },
                {
                    path: ROUTE_PATHS.LOGIN,
                    lazy: () => import('@/pages/login/LoginPage').then(({ LoginPage }) => ({ Component: LoginPage })),
                },
            ],
        },
    ],
    { basename: import.meta.env.BASE_URL },
)
