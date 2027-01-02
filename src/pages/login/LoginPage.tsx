import type { ReactElement } from 'react'
import { Link } from 'react-router-dom'
import { PageContent } from '@/components/PageContent/PageContent'
import { PageHeader } from '@/components/PageHeader/PageHeader'
import { ROUTE_PATHS } from '@/constants/routes'
import styles from './LoginPage.module.css'

/**
 * 渲染供业务接入认证的登录页
 * @returns 登录页内容
 */
export function LoginPage(): ReactElement {
    return (
        <PageContent>
            <div className={styles.panel}>
                <PageHeader title='登录' description='在这里接入你的登录表单和认证接口。' />
                <Link to={ROUTE_PATHS.HOME}>返回首页</Link>
            </div>
        </PageContent>
    )
}
