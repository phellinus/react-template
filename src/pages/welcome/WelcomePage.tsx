import type { ReactElement } from 'react'
import { useLoaderData } from 'react-router-dom'
import { PageHeader } from '@/components/PageHeader/PageHeader'
import type { loader } from './route'
import styles from './WelcomePage.module.css'

/**
 * 渲染使用指南和示例接口数据
 * @returns 指南页面内容
 */
export function WelcomePage(): ReactElement {
    const guide = useLoaderData<typeof loader>()

    return (
        <>
            <PageHeader title='使用指南' />
            <section className={styles.guide} aria-labelledby='guide-heading'>
                <h2 id='guide-heading'>{guide.title}</h2>
                <p>{guide.description}</p>
            </section>
        </>
    )
}
