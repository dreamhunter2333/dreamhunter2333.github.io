# Dream Hunter's Blog

用 VitePress 搭建的个人博客，分享开发笔记、Linux 使用经验和个人项目。文章用 Markdown 编写，归档和 RSS 在构建时自动生成。

## 本地预览

开发环境使用 Node.js 22 和 Bun。在项目根目录运行以下命令，然后打开终端显示的预览地址。

```bash
bun install --frozen-lockfile
bun run dev
```

## 写文章

运行 `bun run new`，按提示选择分类并输入标题。也可以一次指定分类、标题和文件名。

```bash
bun run new -- linux "Linux 磁盘排查笔记" linux-disk-notes
```

这条命令会创建 `docs/posts/linux/linux-disk-notes.md`，自动填入标题、日期、分类和标签。打开文件，在一级标题下写正文即可。

## 内容维护

| 要修改的内容 | 文件或目录 |
| --- | --- |
| 博客文章 | [docs/posts/](docs/posts/) |
| 关于页 | [docs/pages/about.md](docs/pages/about.md) |
| 归档、项目和工坊页面 | [docs/pages/](docs/pages/) |
| 开源项目和工坊作品 | [docs/projects/](docs/projects/) 和 [docs/workshop/](docs/workshop/) |
| 站点信息、导航和共用文案 | [docs/_data/site.md](docs/_data/site.md) |
| 图片和静态资源 | [docs/public/](docs/public/) |
| 站点配置和主题 | [docs/.vitepress/](docs/.vitepress/) |

每个项目或作品用一个 Markdown 文件，只填写文件顶部的 YAML 元数据。修改站点信息或列表数据后，重启开发服务即可刷新。

## 检查与发布

```bash
bun run lint       # 检查并自动修复主题、配置和脚本中的代码问题
bun run build      # 构建静态站点
bun run preview    # 预览构建结果
```

推送到 `main` 分支后，GitHub Actions 会自动构建并发布博客。
