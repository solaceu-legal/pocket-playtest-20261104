# 摸鱼小铺 · 游戏厅

在线地址：https://pocket.lenia.tech/

## 游戏

| 顺序 | 游戏 | 入口 |
| --- | --- | --- |
| 1 · 首页推荐 | 地道战 · 保卫高家庄 | `didaozhan.html` |
| 2 | 航战之港区奇袭 | `harbor-raid.html` |
| 3 | 抽屉对对碰 | `play.html?game=drawer` |
| 4 | 夜市出餐员 | `play.html?game=night` |

首页支持分类、最近游玩和本机通关记录。游戏进度保存在浏览器本机，不需要账号。原抽屉与夜市游戏及其反馈、音效设置保留在 `play.html`，使用原存储键，已有通关记录可以继续使用。

## TapTap 小游戏隐私政策

《地道战之保卫高家庄》TapTap 小游戏的隐私政策：
https://pocket.lenia.tech/didaozhan-privacy.html

该政策对应 TapTap 小游戏版本的平台登录、本地存档、设备适配和可选战报保存能力；不用于说明本站其他游戏或网页版的全部数据处理。页面为独立静态 HTML，不嵌入统计脚本，不加入游戏的离线缓存资源列表。

## 本地预览

在仓库目录运行 `python3 -m http.server 8765`，打开 `http://localhost:8765/`。

## 发布

GitHub Pages 从 `main` 分支根目录发布；`CNAME` 保持 `pocket.lenia.tech`。
修改首页、游戏、图片或脚本后运行：

```sh
python3 scripts/build-offline.py
node --check catalog.js
node --check app.js
node --check sw.js
```

构建脚本同步首页离线副本、资源 SHA-256 与缓存版本。离线安装会校验全套资源后启用新版本；HTML 在线优先，离线回退已安装副本。首次联网加载完成后，四款游戏均支持离线打开。

## 素材

地道战枪声和脚步采样来源、作者与 CC0 信息保留于游戏源码。背景音乐与原提示音的说明在 `licenses/`。首页地道战封面取自游戏原画；港区和夜市使用本站 SVG 插画。
