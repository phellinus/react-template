import type { ReactElement } from 'react'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import styles from './PageHeader.module.css'

interface PageHeaderProps {
    title: string
    description?: string
}

/**
 * 渲染页面标题和简介并同步浏览器标签标题
 * @param props 页面标题和简介
 * @returns 页面标题区
 */
export function PageHeader({ title, description }: PageHeaderProps): ReactElement {
    useDocumentTitle(title)

    return (
        <header className={styles.header}>
            <h1 className={styles.title}>{title}</h1>
            {description ? <p className={styles.description}>{description}</p> : null}
        </header>
    )
}
