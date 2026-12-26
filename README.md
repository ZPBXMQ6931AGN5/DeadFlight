# 货航惊魂 3D · 第零号回执

**[▶ 在线游玩 · Play now](https://zpbxmq6931agn5.github.io/DeadFlight/)**　·　[下载单文件版](https://github.com/ZPBXMQ6931AGN5/DeadFlight/releases/latest)

**Dead Freight — Receipt Zero**　|　中文 / English　|　WebGL

> 00:17，日内瓦发来落地回执。  
> 00:18，你的 MD-11F 才从纽约起飞。

![雨夜中的 MD-11F](assets/images/cover.png)

你是 FX 071 的机长。飞机上只有三名机组成员，第三块显示器却要你呼叫乘务长。离目的地还有七个多小时。你可以翻开手册，把同事的回答录下来，或走到货舱尽头去看看，谁在替你签收。

## 夜班交接 · v1.1.0

手册写着，听到第四个人应答时，先数座位。你低头去看观察员的跳椅，身后却传来系安全带的声音。

本版有 117 个剧情节点、44 个结局。第一次上机，可以先到「机模预览 → 驾驶舱」练习手飞、辨认侧仪表，再去主货舱看 06 排右侧观察窗。练习不会占用剧情存档。

[操作说明与试飞建议](docs/night-watch.md) · [版本变化](docs/v1.1.0.md)

## 在线游玩

打开 **[https://zpbxmq6931agn5.github.io/DeadFlight/](https://zpbxmq6931agn5.github.io/DeadFlight/)**，在主菜单选择「开始飞行」。无需下载或登录 GitHub。可点右上角的分享图标复制链接。电脑推荐使用支持 WebGL 的浏览器并开启硬件加速，手机建议横屏，拖动环顾、用左下角摇杆行走。

每位玩家的进度、设置和结局档案都保存在当前浏览器中。链接只指向游戏首页，不携带进度。在线版和单文件版分别存档，可在主菜单的设置中导入和导出航班。原浏览器中没有新版进度时，游戏会尝试读取同一站点的首发版航班。图片和录音会在需要时从本站加载，请保持联网。

**English** · [Play in your browser](https://zpbxmq6931agn5.github.io/DeadFlight/) without signing in. Switch the language in the top right corner. Your save stays in this browser. Use **Share** to copy a clean game link.

## 下载离线版

**[下载最新版](https://github.com/ZPBXMQ6931AGN5/DeadFlight/releases/latest)** · [首发版 v1.0.0](https://github.com/ZPBXMQ6931AGN5/DeadFlight/releases/tag/v1.0.0)

1. 在 Release 的 **Assets** 中下载以 `.html` 结尾的游戏文件。本版文件名为 `DeadFlight-v1.1.0.html`。
2. 用启用了 WebGL 和硬件加速的浏览器打开文件。无需安装游戏或启动服务器。
3. 在主菜单选择「开始飞行」。想先熟悉机舱，可选择「机模预览」。该模式独立于剧情存档。

单文件内含模型生成代码、图片和音频。前情提要会尝试读取实机照片的在线原图，离线时使用内嵌副本。存档保存在浏览器本地，移动文件或更换浏览器可能导致旧进度不可见。

**English** · [Open Releases](https://github.com/ZPBXMQ6931AGN5/DeadFlight/releases/latest), download the HTML file under **Assets**, and open it in a WebGL-enabled browser. Switch languages in the main menu. The source archives are for developers.

## 在机上

在驾驶舱核对仪表和无线电，穿过随行员区，去主货舱检查封签和第六排右侧观察窗。声音也可能是证据。建议戴耳机并从较低音量开始。游戏含突然出现的声光效果、航空事故题材与心理恐怖内容，可在设置中减弱晃动与闪光。

| 操作 | 键位 |
| --- | --- |
| 环顾与缩放 | 拖动鼠标或方向键，滚轮缩放 |
| 起身或回座，步行，快走 | F，WASD，Shift |
| 接管或交还操纵，快速接管 | 入座后按回车或单击操纵盘，X 仅接管 |
| 手飞，回正视线，确认 AP OFF | W/S 俯仰，A/D 横滚，空格，G |
| 无线电，应答机，推力手柄 | U，T，Y |
| 调查，定位当前目标 | E 或点击，R |
| 舱段图，手册与证据，调查笔记 | M，N，I |
| 查看记录与回溯选择 | J |
| 手电，面板照明 | L，K |
| 机外视角，切换特写，展示起落架 | C，X，G |
| 隐藏界面，暂停 | H，Esc |

机模预览有六个参观区域，货机外观提供 15 个特写机位。进入客舱可直接查看 2-5-2 经济舱。

## 从源码构建

使用 Node.js 18 或更新版本。在仓库根目录运行下列命令，无需下载依赖。

```sh
npm run build
npm run build:web
npm test
```

`npm run build` 输出 `dist/DeadFlight-v1.1.0.html`。`npm run build:web` 输出 `dist/web/`，通过静态 HTTP 服务器访问该目录即可测试在线版。仓库启用 LF 行尾以保证跨平台构建一致。首发版 v1.0.0 对应第 12 版。运行 `npm run verify:release` 可核对当前构建产物的 SHA-256。修改游戏后，请使用常规构建和测试命令。

| 路径 | 内容 |
| --- | --- |
| [src/scripts.json](src/scripts.json) | 脚本装配顺序 |
| [src/aircraft](src/aircraft) · [src/cockpit](src/cockpit) · [src/cabin](src/cabin) | 机身、驾驶舱、货舱与客舱几何 |
| [src/render](src/render) · [src/core](src/core) | WebGL、着色器、投影和几何工具 |
| [src/story](src/story) · [src/game](src/game) | 剧本、条件分支、取证、回溯和移动 |
| [src/night](src/night) | 夜班支线、手飞与练习、音景及结局镜头 |
| [src/ui](src/ui) · [styles](styles) | 菜单、舱段图、笔记与界面样式 |
| [src/audio](src/audio) · [assets](assets) | 播放逻辑、独立 WAV、MP3、照片和封面 |
| [src/web](src/web) · [styles/web.css](styles/web.css) | 在线加载、分享与触屏布局 |
| [tools](tools) · [test](test) | 构建与无界面回归测试 |

[维护指南](CONTRIBUTING.md) · [素材与致敬](CREDITS.md)

本作是虚构的独立游戏，世界观致敬 Valve 的《半衰期》（Half-Life）。游戏中的飞行与维修情节仅为叙事和解谜服务。
