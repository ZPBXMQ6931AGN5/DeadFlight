# 维护指南

## 本地开发

运行 `npm run build` 后用浏览器打开 `dist` 中的 HTML。修改源码后重新构建并刷新。所有脚本按 [清单](src/scripts.json) 的顺序在同一个经典脚本作用域中执行，以保留首发版的初始化时序和存档行为。新增脚本时，把路径加入清单，在 `src/main.js` 前完成注册。

- 界面骨架在 `src/page.html.in`。模板内的 `{{css:名称}}` 对应 `styles/名称.css`。图片在资源目录内独立存放，打包器会用 Base64 替换 `{{asset:相对路径}}`。
- 机内坐标以米为单位，正 Z 指向机尾，正 Y 向上。机外几何、观察窗和相机之间存在坐标偏移，修改时请同时检查机内观察及机外特写。
- 剧情节点通过稳定 ID 连接，中英文文本以竖线分隔。后载入的脚本会扩写早期场景。查找某个节点时请同时检查 `src/story` 和 `src/game/routing.js`，保留存档使用的节点和结局编号。
- `$audio` 会把 [清单](assets/audio/manifest.json) 中的 WAV 还原为游戏所用的 PCM。资源顺序决定生成文件的字节顺序。飞机音频元数据依次为原始名称、声道数、采样率、帧数和增益。构建时从 WAV 更新声道数、采样率和帧数。保留 16 位 PCM，TCAS 用 24 kHz 单声道，其他未列入 aircraft 的样本用 16 kHz 单声道。
- 夜班音轨由 [索引](assets/night/index.json) 指定。在线版按需解码，单文件构建直接嵌入。
- `npm test` 会重新构建两版，运行完整的剧情、移动、机模与音频调度测试。可用 `python test/media.py` 额外核对离线 PCM 并逐个解码 MP3，需要 Python 3 与 FFmpeg。
- 测试还检查音频格式、脚本加载、剧情连接、回溯、经济舱布置、舷窗与灯具。测试环境没有真实 GPU 或扬声器，请另行检查 WebGL 渲染和音频播放。

## 网页版

运行 `npm run build:web`，用静态服务器把 `dist/web/` 作为站点根目录打开。例如有 Python 3 时可运行 `python -m http.server 8000 --bind 127.0.0.1 --directory dist/web`，访问 [localhost](http://127.0.0.1:8000/)。直接打开文件时浏览器可能阻止读取录音。

- 脚本顺序、HTML 骨架、图片、MP3 和 WAV 由两种构建共用。`src/web/runtime.js` 在网页版启动前载入，负责分享和 Web Audio。仅特定版本执行的单行以 `/* web */` 或 `/* offline */` 标记。多行从 `/* offline start */` 或 `/* web start */` 开始，至 `/* end */` 结束。不要嵌套。
- 录音和图片使用相对路径，文件名包含内容摘要。修改共享逻辑时需同时测试两版，确认开始飞行、继续飞行、试听、停止、复制链接及浏览器拒绝剪贴板访问时的手动复制。
- [发布工作流](.github/workflows/pages.yml) 在 main 更新游戏、资源或构建脚本时运行，也可以手动触发。先执行测试并核对单文件版的 SHA-256，再把 `dist/web/` 发布到 GitHub Pages。修改会影响离线文件的代码时，同步维护版本和校验值。仓库设置中的 Pages 来源保持 GitHub Actions。
- 部署时通过 `PAGES_URL` 指定以斜线结尾的公开 HTTPS 根地址，供链接预览使用。分享按钮从浏览器当前目录生成不带查询参数和片段的链接。

## 发版

1. 更新 `package.json` 的版本，运行 `npm run build` 与 `npm test`。
2. 打开新生成的 HTML，检查中英文主菜单、机模预览与告警试听。在新存档中检查手册、观察窗和回溯。
3. 用构建命令输出的摘要更新 `checksums/DeadFlight-v版本号.html.sha256`。运行 `npm run verify:release`。
4. 将源码、资源和校验清单提交到版本控制。保持 `dist/` 未跟踪。在通过核验的提交上创建同名版本标签，将对应的单 HTML 作为 GitHub Release 附件上传。

补丁 v1.1.1 在本次校验文件提交到 main 后自动构建并发布。后续发版请一并提交对应的 `docs/v版本号.md` 和校验文件，在 main 上手动运行 [Release DeadFlight](.github/workflows/release.yml)。工作流会重新跑测试、核对单文件摘要，并跳过已经存在的版本。
