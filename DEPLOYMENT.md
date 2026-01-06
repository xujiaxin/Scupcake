# Vercel 部署说明

## 已修复的问题

1. ✅ 创建了 `vercel.json` 配置文件
2. ✅ 更新了 `vite.config.ts` 构建配置
3. ✅ 修复了 `index.html` 中的 importmap 问题（移除了 importmap，让 Vite 正确打包依赖）

## Vercel 部署步骤

### 1. 推送代码到 GitHub

```bash
git add .
git commit -m "Fix Vercel deployment configuration"
git push
```

### 2. 在 Vercel 中配置项目

1. 登录 [Vercel](https://vercel.com)
2. 导入你的 GitHub 仓库 `xujiaxin/Scupcake`
3. Vercel 会自动检测到 Vite 项目

### 3. 配置环境变量（可选）

如果需要使用 Gemini AI 功能，在 Vercel 项目设置中添加环境变量：

- **变量名**: `GEMINI_API_KEY`
- **值**: 你的 Gemini API Key

**路径**: Project Settings → Environment Variables

### 4. 部署

Vercel 会自动：
- 运行 `npm install`
- 运行 `npm run build`
- 部署 `dist` 目录中的文件

## 验证部署

部署完成后，访问你的 Vercel URL（通常是 `https://scupcake.vercel.app`）应该能看到应用正常运行。

## 故障排除

如果部署后仍然无法预览：

1. 检查 Vercel 构建日志，确认构建成功
2. 确认 `vercel.json` 文件已提交到仓库
3. 检查环境变量是否正确配置
4. 确认路由配置（项目使用 HashRouter，应该不需要额外配置）

