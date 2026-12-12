# Dream Hunter's Blog

个人博客站点，基于 VitePress 构建并做了主题定制，提供文章列表、分类、标签、归档、评论与互动等功能。

## 开发与构建
```bash
bun run dev        # 本地开发
bun run build      # 构建产物
bun run preview    # 预览构建产物
bun run lint       # 检查并修复主题、配置与脚本的代码格式
```

## 目录结构
```
docs/
  .vitepress/         # 站点配置与主题
  _data/site.md       # 站点信息、导航和共用文案（更改后重启开发服务）
  posts/              # 文章内容
  projects/           # 开源项目元数据
  workshop/           # 工坊作品元数据
  pages/              # 归档、项目、工坊和关于页面
  public/             # 静态资源
scripts/              # 工具脚本（如新建文章）
```

## 新建文章
```
bun run new
# 或
bun run new -- 分类 "标题" [slug]
```

## 发布

推送到 `dreamhunter2333/dreamhunter2333.github.io` 的 `main` 分支后，GitHub Actions 自动构建并发布到 [dreamhunter2333.com](https://dreamhunter2333.com/)。域名在该仓库的 Pages 设置中管理。

Giscus 继续使用 `dreamhunter2333/dreamhunter-blog` 的 Discussions，保留原有评论。
