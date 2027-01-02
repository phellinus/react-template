import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/PageHeader/PageHeader'
import { ROUTE_PATHS } from '@/constants/routes'
import styles from './NotFoundPage.module.css'

/**
 * 渲染未匹配到路由时的 404 页面
 * @returns 404 页面内容
 */
export function NotFoundPage(): ReactElement {
    return (
        <div className={styles.message}>
            <PageHeader title='404 · 页面不存在' description='请检查访问地址，或返回首页继续浏览。' />
            <Link to={ROUTE_PATHS.HOME}>返回首页</Link>
        </div>
    )
}
