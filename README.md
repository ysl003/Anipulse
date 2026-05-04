# AniPulse 🎬

一个基于 Next.js 的动漫聚合搜索与播放平台，集成多数据源，支持苹果 CMS (977dm) 数据对接。

## 特性

- **多数据源聚合** — 集成 Jikan API、Consumet（AnimeSaturn/AnimeKai）、Bangumi 以及苹果 CMS (977dm)
- **AI 驱动的数据解析** — 使用智能爬虫解析第三方动漫源并提取播放链接
- **智能搜索** — 跨数据源搜索，自动聚合结果
- **播放功能** — 内嵌视频播放器，支持多线路切换
- **中文名桥接** — 通过 Bangumi API 自动获取中文标题
- **现代技术栈** — Next.js 16 + TypeScript + Tailwind CSS 4

## 技术架构

```
kazumi-web/
├── src/
│   ├── app/           # Next.js App Router
│   │   ├── anime/     # 动漫详情页
│   │   ├── watch/     # 视频播放页
│   │   ├── search/    # 搜索页
│   │   ├── type/      # 分类页
│   │   └── api/       # API 路由
│   │       └── 977/   # 苹果 CMS 数据接口
│   ├── components/    # UI 组件
│   └── lib/          # 工具库（爬虫、API 客户端）
```

## 快速开始

```bash
npm install
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 构建部署

```bash
npm run build
npm start
```

## 数据来源

- [苹果 CMS (977dm)](https://977dm.com) — 中文动漫数据
- [Jikan API](https://jikan.moe) — MyAnimeList 非官方 API
- [Consumet](https://consumet.org) — 流媒体源聚合
- [Bangumi](https://bgm.tv) — 中文动漫资料
