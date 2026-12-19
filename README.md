# 大排长龙的永琳诊所（HTML5 Canvas 反编译与简体中文汉化版）

将经典东方同人 Flash 动画《行列のできるえーりん診療所》（Eirin's Clinic that people queue up for）从 SWF（v7，`480×360`，`30 fps`，`2795` 帧，44.1kHz 立体声 MP3）反编译为纯 **HTML5 Canvas 矢量动画 + 音画同步播放**，并提供完整的 **简体中文汉化 / 中日双语 / 日文原版** 非破坏性覆写层。

## 在线预览

- **纯净无 UI 版（类 Ruffle 观感）**：<https://hakuwrt.xmb505.top/easter_egg/eirin_clinic/>
- **带控制栏播放器版**：<https://hakuwrt.xmb505.top/easter_egg/eirin_clinic/player.html>

支持通过 URL 参数指定初始语言：`?lang=zh`（默认中文汉化）、`?lang=bilingual`（中日双语）、`?lang=ja`（日文原版）。

## 主要特性

- **纯矢量 HTML5 Canvas 渲染**：无需 Flash 或 Ruffle/WASM，任意缩放与 HiDPI 下保持清晰。
- **精确音画同步**：以 `audio.currentTime` 驱动 30 fps 时间轴帧号，音频结束后自动走完尾帧并停在片尾界面。
- **非破坏性中文汉化**：保留原始 17 MB 导出代码 [animation.js](animation.js) 不变，通过 [zh-cn-paths.js](zh-cn-paths.js) 与 [zh-cn.js](zh-cn.js) 覆写：
  - 全部 19 句底部歌词
  - 画面内文字（加载界面、蕾蒂梗、症状其之①②⑨④、街景海报与药瓶、爱丽丝处方笺、帕秋莉场景电视字幕、文文速报/新闻及三处报纸、片尾按钮）
  - 矢量艺术字（`原作 上海爱丽丝幻乐团`、`大排长龙的 / 永琳的恋爱诊所`、`高压高糖高脂`、`动脉硬化`、`病名为爱`、`啊啊啊啊`、门口 `永远亭 / 永琳诊疗所 / 假日` 招牌）
  - 可随时即时切换 `中文汉化` / `中日双语` / `日文原版`
- **双模式入口**：
  - [pure.html](pure.html)：纯黑全屏居中 `4:3` 矢量画布，还原原 SWF 画布内按钮（`播放`、`高/中/低画质`、`重播`、`前往特设页面`）与隐藏的 Flash/Ruffle 风格右键菜单。
  - [index.html](index.html)：带播放/暂停、进度条拖动、清晰度切换、语言切换、音量与全屏按钮的完整播放器界面。
- **快捷键**：`Space` 播放/暂停、`R` 重播、`M` 静音、`F` 全屏；带控制栏版本额外支持 `←/→` 跳转。

## 文件说明

| 文件 | 说明 |
| --- | --- |
| `pure.html` | 纯净无 UI 版（部署为线上 `index.html`） |
| `index.html` | 带控制栏播放器版（部署为线上 `player.html`） |
| `canvas.js` | JPEXS FFDec Canvas 运行时（修复 `enhanceContext` 重复包裹、`Math.hypot` 描边缩放、位图 `cxform` 缓存等） |
| `animation.js` | 从 SWF 导出的全部矢量图形、变形形状、内嵌位图与 2795 帧时间轴 |
| `zh-cn-paths.js` | 从原矢量形状提取的纯几何轮廓数据（爱心、三处报纸、加载背景招牌） |
| `zh-cn.js` | 简体中文 / 中日双语 / 日文原版动态覆写层与字体排版 |
| `audio.mp3` | 从 SWF `SoundStreamHead`/`SoundStreamBlock` 提取的 44.1kHz 立体声 MP3 音轨 |

## 本地预览

可直接用浏览器打开 `pure.html` 或 `index.html`，也可以启动本地静态服务：

```bash
python3 -m http.server 8000
```

然后访问：
- 纯净无 UI 版：`http://localhost:8000/pure.html`
- 带控制栏版：`http://localhost:8000/index.html`

## 原作信息与免责声明

- **原作**：上海爱丽丝幻乐团（ZUN）
- **企画**：IOSYS「東方真華神祭」#9《行列のできるえーりん診療所》
- **映像**：take
- **作词**：七条レタス
- **歌**：3L
- **编曲**：D.watt + 溝口ゆうま
- **原曲**：東方永夜抄 ～ 竹取飛翔 / 千年幻想郷

本仓库仅用于 Flash 反编译、HTML5 Canvas 渲染与中文排版技术学习与同人交流，原作音画与角色版权归原作者及社团所有。
