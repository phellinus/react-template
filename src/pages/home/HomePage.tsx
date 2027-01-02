import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/PageHeader/PageHeader'
import { APP_NAME } from '@/constants/app'
import { ROUTE_PATHS } from '@/constants/routes'
import styles from './HomePage.module.css'

/**
 * 渲染模板首页
 * @returns 首页内容
 */
export function HomePage(): ReactElement {
    return (
        <div className={styles.intro}>
            <PageHeader title={`欢迎来到 ${APP_NAME}`} description='使用现成的路由、公共组件和请求客户端开始开发。' />
            <Link to={ROUTE_PATHS.WELCOME}>查看使用指南</Link>
        </div>
    )
}
