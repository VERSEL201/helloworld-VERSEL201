# HelloWorld 网站（Node.js）

我的第一个 AI 开发的网站：浏览器访问显示问候语 + 当前服务器时间。

## 本地运行

```bash
node server.js
# 或
npm start
```

然后浏览器打开：http://localhost:3000

## 项目结构

```
helloworld-VERSEL201/
├── api/
│   └── index.js        # Vercel Serverless Function（部署后提供页面与服务器时间）
├── public/
│   └── index.html      # 静态首页（本地预览用，时间由前端 JS 渲染）
├── server.js           # 本地开发用 Node.js HTTP 服务器（零第三方依赖）
├── vercel.json         # 路由：根路径 / → /api/index
├── package.json        # 项目描述与启动脚本
└── README.md           # 本说明
```

## 部署到 Vercel

1. 把代码推送到 GitHub 仓库；
2. 打开 https://vercel.com ，用 GitHub 账号登录；
3. Add New → Project → Import 选择本仓库；
4. Framework 保持 Other，保持默认配置 → Deploy；
5. 等待约 1 分钟，获得 `*.vercel.app` 公网网址；
6. 在 Project → Domains 中绑定自定义域名（按 Vercel 给出的 CNAME / TXT 记录配置 DNS）。

## 说明

- 本地运行使用 Node.js 内置 `http` 模块，无需 `npm install`。
- Vercel 部署后由 `api/index.js` 这个 Serverless Function 在每次请求时动态生成服务器时间（东八区）。
- DNS 记录（CNAME / TXT）配置在域名解析面板里，不是网址，不能粘贴到浏览器地址栏直接打开；浏览器里打开的是 Vercel 分配的网址或已绑定好的自定义域名。
