import type { ReactElement, ReactNode } from 'react'
import styles from './PageContent.module.css'

interface PageContentProps {
    children: ReactNode
}

/**
 * 渲染具有统一宽度和留白的页面主体
 * @param props 页面主体内容
 * @returns 页面主区域
 */
export function PageContent({ children }: PageContentProps): ReactElement {
    return <main className={styles.content}>{children}</main>
}
