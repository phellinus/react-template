import { useEffect } from 'react'
import { APP_NAME } from '@/constants/app'

/**
 * 为当前页面设置浏览器标签标题
 * @param title 页面标题
 * @returns 无返回值
 */
export function useDocumentTitle(title: string): void {
    useEffect(() => {
        const previousTitle = document.title
        document.title = `${title} · ${APP_NAME}`

        // 在页面卸载后恢复标题，避免临时页面的标题影响其他视图
        return (): void => {
            document.title = previousTitle
        }
    }, [title])
}
