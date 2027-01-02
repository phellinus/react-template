# Nova Panel · React 项目模板

适合从零开始搭建 React 单页应用。使用 React、TypeScript、Vite、React Router 和 Axios，已安装 Ant Design，可按业务需要直接引入组件。克隆后即可运行首页、使用指南、登录占位页和 404 页面。

## 快速开始

使用 Node.js 20.19+ 或 22.12+ 和 pnpm 10。Node.js 版本要求来自 [Vite 7 文档](https://v7.vite.dev/guide/)。

```bash
git clone https://github.com/phellinus/react-template.git my-app
cd my-app
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的本地地址。创建自己的项目时，在 `package.json` 更新包名，在 `src/constants/app.ts` 和 `index.html` 更新应用名称。在独立 Git 仓库开发时，将 `origin` 指向新项目的仓库地址。

| 通用命令         | 用途                                   |
| ---------------- | -------------------------------------- |
| `pnpm typecheck` | 检查应用和 Vite 配置的 TypeScript 类型 |
| `pnpm lint`      | 运行 ESLint                            |
| `pnpm preview`   | 在本地预览最近一次构建的产物           |

## 环境与脚本

各环境的配置文件在项目根目录。启动和构建脚本通过 Vite 的 `--mode` 加载对应文件。

| 环境 | 配置文件           | 本地启动           | 构建                 |
| ---- | ------------------ | ------------------ | -------------------- |
| 开发 | `.env.development` | `pnpm dev`         | 日常开发使用热更新   |
| 测试 | `.env.test`        | `pnpm dev:test`    | `pnpm build:test`    |
| 预发 | `.env.staging`     | `pnpm dev:staging` | `pnpm build:staging` |
| 线上 | `.env.production`  | `pnpm dev:prod`    | `pnpm build`         |

`pnpm dev:prod` 用于在本地开发服务器中读取线上配置。发布时运行 `pnpm build`，再部署 `dist/`。测试、预发和线上构建共用 `dist/`，每次构建都会刷新目录中的产物。

在对应模式的文件中设置 `VITE_API_BASE_URL`。如果只想覆盖自己的配置，可创建对应的 `.env.<mode>.local`。例如调试测试环境时，可以在 `.env.test.local` 写入：

```dotenv
VITE_API_BASE_URL=http://localhost:3000
```

本地覆盖文件已被 Git 忽略。地址留空时走同源请求。修改配置后重启开发服务器，已构建的文件则需要重新构建。以 `VITE_` 开头的变量会暴露给浏览器，仅填写公开配置。[Vite 环境变量文档](https://v7.vite.dev/guide/env-and-mode)

## 目录结构

```text
public/
└── examples/guides/     # 欢迎页使用的静态 API 示例
src/
├── api/
│   ├── client.ts       # Axios 实例、响应解包和失败处理
│   ├── ApiError.ts     # API 错误类型
│   ├── types.ts        # 通用请求配置和响应结构
│   ├── constants.ts    # 请求超时和状态码约定
│   └── examples/       # 示例接口以及该接口独有的请求和响应类型
├── components/         # 公共组件及各自的 CSS Modules
├── constants/          # 应用名称、页面路径等全局常量
├── hooks/              # 跨页面复用的 React Hooks，如 useDocumentTitle
├── layouts/            # 共享布局及各自的 CSS Modules
├── pages/              # 页面组件、专用逻辑和 CSS Modules
├── router/             # 路由注册、按需加载和错误页
├── styles/global.css   # 全局基础样式和共享 CSS 变量
├── utils/              # 与 React 无关的工具函数
├── main.tsx            # 应用入口
└── vite-env.d.ts       # Vite 环境变量的类型声明
```

`@/` 指向 `src/`。页面可以调用公共组件、Hooks 和 API。只被单个页面使用的组件和逻辑可以先放在该页面目录，出现跨页面复用时再提取。

## 样式文件

组件、布局和页面使用 CSS Modules，将样式文件放在对应的 `.tsx` 旁边。组件中的 `import styles from './文件名.module.css'` 会得到该文件的类名映射，用 `className={styles.类名}` 应用局部样式。[Vite CSS Modules 文档](https://v7.vite.dev/guide/features#css-modules)

| 作用范围               | 示例                                              |
| ---------------------- | ------------------------------------------------- |
| 全局基础样式和共享变量 | `src/styles/global.css`                           |
| 公共组件               | `src/components/PageHeader/PageHeader.module.css` |
| 应用布局               | `src/layouts/AppLayout/AppLayout.module.css`      |
| 页面                   | `src/pages/welcome/WelcomePage.module.css`        |

## 新增页面和路由

1. 在 `src/pages/` 为新页面建目录，将页面组件、页面样式和加载逻辑放在一起，参考 `src/pages/welcome/`。
2. 在 `src/constants/routes.ts` 声明固定路径，在 `src/router/index.tsx` 注册路由。需要顶部导航的页面放在 `AppLayout` 的子路由中，独立页面参考 `/login`。
3. 使用 `Link` 或 `NavLink` 跳转。路由模块可以同时导出 `Component` 和 `loader`，在进入页面时加载数据。

| 路径       | 用途                           |
| ---------- | ------------------------------ |
| `/`        | 模板首页                       |
| `/welcome` | 使用指南，读取仓库自带的 JSON  |
| `/login`   | 登录占位页，认证由实际项目接入 |
| 其他路径   | 404 页面                       |

部署时发布 `dist/`，让静态站点将未命中文件的前端页面路径回退到 `index.html`，例如直接刷新 `/welcome`。后端接口由对应的 API 服务处理。部署到子路径时，在 Vite 中使用带首尾斜杠的 `base`，例如 `/my-app/`，路由会读取同一基础路径。[React Router SPA 部署说明](https://reactrouter.com/how-to/spa#deploying)

## 接入业务接口

按业务在 `src/api/` 中创建模块。模块导出请求函数，在函数旁声明专用的路径参数、查询参数、请求体和响应数据类型。共有的响应结构放在 `src/api/types.ts`。

当前的可运行示例来自 `src/api/examples/guides.ts`。它将 `GetGuideRequest` 的 `slug` 作为路径参数，返回 `Promise<Guide>`。打开 `/welcome` 即可看到响应数据。

```ts
import { getGuide } from '@/api/examples/guides'

const guide = await getGuide({ slug: 'getting-started' })
```

新增接口时用 `request<ResponseData, RequestBody, QueryParams>(config)` 声明对应类型。将请求体放在 `config.data`、查询参数放在 `config.params`，需要取消请求时传入 `config.signal`。只有响应数据类型是必填泛型，其余按接口需要声明。

| 后端返回                                    | 客户端行为                               |
| ------------------------------------------- | ---------------------------------------- |
| JSON 业务码 `200` 或 `"200"`                | 返回 `data`                              |
| 业务码 `40001` 或 HTTP 401                  | 抛出 `ApiError` 并从其他页面跳转到登录页 |
| 其他业务失败、HTTP 失败、超时或响应结构异常 | 抛出 `ApiError`，由调用方决定如何展示    |
| 请求取消                                    | 保留 Axios 的取消错误                    |

客户端检查响应结构的业务码和成功响应的 `data` 字段。业务数据的字段类型由各接口声明，运行时字段校验可以在对应模块中接入。后端的响应格式或登录失效约定不同时，在 `src/api/client.ts` 和 `src/api/constants.ts` 中调整。

客户端读取当前环境的 `VITE_API_BASE_URL`，默认携带凭证。跨域使用 Cookie 时，后端需允许当前前端来源和凭证。欢迎页的 JSON 由前端站点托管，配置 API 地址后仍可使用。

## 架构参考

- 从 Bulletproof React 借鉴跨页面共享的组件和 Hooks，以及统一客户端与业务接口声明的组织方式。[项目结构](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md) · [API 层](https://github.com/alan2207/bulletproof-react/blob/master/docs/api-layer.md)
- 从 Ant Design Pro 借鉴页面、服务与路由入口各自独立的组织方式。[源码目录](https://github.com/ant-design/ant-design-pro/tree/master/src) · [路由配置](https://github.com/ant-design/ant-design-pro/blob/master/config/routes.ts)
