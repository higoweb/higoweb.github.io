<h1 align="center">HIGO！华为 × 鸿蒙</h1>

<p align="center">正经科技，不正经宣传。</p>

<p align="center">
  <a href="https://higoweb.github.io/"><b>🌐 在线预览</b></a>
  ·
  <a href="https://github.com/BUGProtectionAssociation"><b>BUGP 主页</b></a>
</p>

***

## 什么是 HIGO

**HIGO 是华为用户对自己的幽默自称。** 一种自嘲，也是一种身份认同。

它不是会员制，不查户口，不看你手机里装的是什么。它的唯一前提是：你愿意靠近这个生态。

> 不管你是不懂事的猴子，还是水果上的蛆，都可以成为 HIGO。
> —— 这就是鸿蒙生态的开放与包容，落到人身上的样子。

站点里有一个「入会仪式」区块：填一个代号，选一种出身，就能领一张会员卡。
不花钱，不发短信，也不会有人给你打电话。

***

## 这是什么

一个把华为设备和鸿蒙生态讲得**又好又逗**的单页站点。

没有发布会 PPT 的严肃，也没有参数表的一本正经——只有六个设备在你身边排成阵列，
以及一句"碰一下，它就懂了"。

> 本站为粉丝向搞笑宣传页面，**不隶属于华为技术有限公司**，也不代表其立场。
> 所有产品信息请以华为官网为准，"遥遥领先"在这里是修辞手法。

***

## 页面里有什么

| 区块 | 内容 |
| --- | --- |
| 英雄区 | 「别的品牌卖手机，华为卖的是一整个世界」 |
| **加入 HIGO** | 入会宣言 + 三种出身（猴子 / 蛆 / 开发者）+ 生成会员卡 |
| 全家桶 | 手机 / 手表 / 平板 / 电脑 / 耳机 / 车，六张卡片配吐槽文案 |
| 超级终端 | 点设备连线，中枢发光——真的能点 |
| 超能力 | 一碰传、多屏协同、任务接续、分布式能力 |
| 标语机 | 随机生成你的个人宣传语，一键复制 |
| 型号生成器 | 输入名字，生成「阿伟 Watch S 典藏版」式命名 |
| 开发者 | 终端打字动画 + DevEco Studio / ArkTS 介绍 |
| 评价 / FAQ | 虚构朋友圈评价 + 折叠问答 |

还有几个小彩蛋，自己找找看（提示：连点左上角的 logo）。

***

## 入口

**想买点什么：**

- [华为商城](https://www.vmall.com/) — 直接下单
- [华为官网](https://consumer.huawei.com/cn/) — 先看产品

**想写点什么：**

- [鸿蒙开发者官网](https://developer.huawei.com/consumer/cn/) — 文档、SDK、课程
- [开发文档](https://developer.huawei.com/consumer/cn/doc/) — 直接开读

***

## 技术

纯静态，零依赖，零构建。

```
index.html         单页结构
assets/style.css   样式（奶油纸感 + 粗黑字 + 贴纸拼贴）
assets/app.js      交互（标语机 / 型号生成 / 超级终端 / 打字机 / 彩蛋）
bugp.png           BUGP 组织 logo
favicon.* / icon-*.png  站点图标（见下）
```

本地预览：直接双击 `index.html`，或者

```bash
python -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

部署：推送到 `main`，GitHub Pages 自动发布。

***

## 图标

站点图标是导航栏那块黑色「HIGO」贴纸的缩小版：墨黑圆角方块 + 奶白粗体 H，
右边那笔改成小写 i 的样式（短竖 + 圆点）并用鸿蒙蓝 —— 读起来就是 H + i = Hi，16px 下依然认得出。

| 文件 | 用途 |
| --- | --- |
| `favicon.svg` | 现代浏览器首选，矢量，高分屏不糊 |
| `favicon.ico` | 16/24/32/48/64 多尺寸，老浏览器和 `/favicon.ico` 请求兜底 |
| `apple-touch-icon.png` | 180×180，iOS 添加到主屏 |
| `icon-192.png` / `icon-512.png` | Android / PWA 安装图标，内容收在 maskable 安全区内 |
| `site.webmanifest` | 站点名、主题色、图标清单 |

配色：`--ink #14110f`、`--paper #f2efe7` 取自 `assets/style.css`；i 用的是鸿蒙官方蓝 `#007dff`（站内 `--blue` 是 `#2b5cff`，两者故意不同）。
要改图标，改 `scripts/build-favicon.py` 里的几何参数后重跑 `python scripts/build-favicon.py`（依赖 Pillow），再手动同步 `favicon.svg`。

***

## License

[BLF License](./LICENSE) — BUG LIVES FREE。

***

<p align="center">
  <img src="bugp.png" alt="BUGP" width="64" />
</p>

<p align="center">由 <a href="https://github.com/BUGProtectionAssociation"><b>BUGP Association</b></a> 出品</p>

<p align="center">
  <a href="https://bugprotectionassociation.wordpress.com/">BLOG</a>
  ·
  <a href="https://bugprotectionassociation.itch.io/">ITCH</a>
  ·
  <a href="https://systemmanager.indiegala.com/">indiegala</a>
</p>

<p align="center"><sub>BUG is good, but... somebody are beating them.</sub></p>
