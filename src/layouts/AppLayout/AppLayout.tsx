import type { ReactElement } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { PageContent } from '@/components/PageContent/PageContent'
import { APP_NAME } from '@/constants/app'
import { ROUTE_PATHS } from '@/constants/routes'
import styles from './AppLayout.module.css'

/**
 * 渲染站点顶部导航并提供子路由的内容区域
 * @returns 站点布局
 */
export function AppLayout(): ReactElement {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerInner}>
                    <Link className={styles.brand} to={ROUTE_PATHS.HOME}>
                        {APP_NAME}
                    </Link>
                    <nav className={styles.nav} aria-label='主导航'>
                        <NavLink to={ROUTE_PATHS.HOME} end>
                            首页
                        </NavLink>
                        <NavLink to={ROUTE_PATHS.WELCOME}>使用指南</NavLink>
                        <NavLink to={ROUTE_PATHS.LOGIN}>登录</NavLink>
                    </nav>
                </div>
            </header>
            <PageContent>
                <Outlet />
            </PageContent>
        </>
    )
}
