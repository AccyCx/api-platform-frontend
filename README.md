# API 开放平台 - 前端管理控制台

> 基于 [Geeker-Admin](https://github.com/HalseySpicy/Geeker-Admin) 深度二次开发的管理员后台，服务于 [API 开放平台](https://github.com/AccyCx/api-open-platform) 后端。

### 关于本项目

本项目是 **API 开放平台** 的前端部分，在原 Geeker-Admin 框架基础上进行了大幅定制化改造，作为平台管理员和开发者的统一操作入口。原 Geeker-Admin 是一款优秀的 Vue3 后台管理框架，本项目在此基础上保留了其核心组件能力（ProTable、指令、Hooks 等），并针对 API 平台业务进行了重构。

### 与原 Geeker-Admin 的主要差异

- **网络层改造**：Axios 拦截器对齐后端认证体系 —— Token 改为 `Authorization` 请求头，业务状态码改为 `code=0` 判断成功
- **登录模块重构**：对接后端用户注册/登录接口（JWT Token + AK/SK 颁发），`LoginForm.vue` 重写
- **首页大盘定制**：替换欢迎页为接口统计卡片 + ECharts TOP 5 调用排行柱状图，数据全部来自后端 API
- **接口资产管理**：基于 ProTable 实现完整 CRUD，TSX 动态渲染 HTTP 方法和上下线状态标签，封装 `InterfaceDrawer.vue` 抽屉组件
- **在线调试沙箱**：封装 `InvokeDrawer.vue`，输入 JSON 参数即可实时发起带签名的接口调用并展示结果
- **菜单路由重构**：裁剪无关页面（数据大屏、表单 demo 等），仅保留平台业务页面

### 技术栈

| 类别 | 选型 |
|------|------|
| 框架 | Vue 3.4 (Composition API / `<script setup>`) + TypeScript |
| 构建 | Vite 5 |
| UI 组件 | Element Plus |
| 状态管理 | Pinia（持久化插件） |
| 路由 | Vue Router（动态权限路由 + 懒加载） |
| 网络请求 | Axios（拦截器、请求取消） |
| 图表 | ECharts 5 |
| 代码规范 | ESLint + Prettier + Stylelint + Husky + lint-staged |

### 项目结构

```text
api-platform-frontend
├─ build                   # Vite 配置项
├─ public                  # 静态资源文件
├─ src
│  ├─ api                  # API 接口管理
│  │  └─ modules           # 业务模块接口（login、interfaceInfo、user）
│  ├─ assets               # 静态资源（图标、图片、字体）
│  ├─ components           # 全局组件（ProTable、ECharts、SearchForm 等）
│  ├─ config               # 全局配置项
│  ├─ directives           # 全局指令（权限、复制、水印、拖拽、节流、防抖）
│  ├─ enums                # 项目常用枚举
│  ├─ hooks                # 常用 Hooks 封装
│  ├─ layouts              # 框架布局模块
│  ├─ routers              # 路由管理（静态路由 + 动态路由）
│  ├─ stores               # Pinia store（auth、global、keepAlive、tabs、user）
│  ├─ styles               # 全局样式文件
│  ├─ typings              # 全局 TS 声明
│  ├─ utils                # 常用工具库
│  ├─ views                # 业务页面
│  │  ├─ home              # 首页大盘（接口统计 + ECharts）
│  │  ├─ login             # 登录页
│  │  └─ proTable          # 接口资产管理（CRUD + 在线调试沙箱）
│  ├─ App.vue              # 项目主组件
│  └─ main.ts              # 项目入口文件
├─ .env.development        # 开发环境配置（API 代理 http://localhost:8101）
├─ .env.production         # 生产环境配置
├─ .eslintrc.cjs           # ESLint 校验配置
├─ .prettierrc.cjs         # Prettier 格式化配置
├─ package.json            # 依赖包管理
├─ tsconfig.json           # TypeScript 配置
└─ vite.config.ts          # Vite 全局配置
```

### 安装与运行

- **安装依赖：**

```bash
pnpm install
```

- **本地开发：**

```bash
pnpm dev
```

默认运行在 `http://localhost:5173`，代理 `/api` 请求到 `http://localhost:8101`（后端 Backend 服务）。

- **生产构建：**

```bash
pnpm build:pro
```

### 浏览器支持

支持现代浏览器（Chrome、Edge、Firefox、Safari 最新两个版本），不支持 IE。

### 致谢

本项目前端基于 [Geeker-Admin](https://github.com/HalseySpicy/Geeker-Admin) 二次开发，感谢原作者的开源贡献。
