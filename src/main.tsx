import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from '@/router'
import '@/styles/global.css'

const root = document.getElementById('root')
if (!root) {
    throw new Error('应用缺少根节点')
}

createRoot(root).render(<RouterProvider router={router} />)
