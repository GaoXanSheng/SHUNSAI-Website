---
title: 隐私与许可
description: 本地数据处理方式、输出物版权归属、开源组件清单与第三方着色器声明。
order: 6
---

## 数据处理

音频、歌词和工程文件只在本地读写，不会上传到任何服务器。云端搜歌由客户端直接请求酷狗或网易云接口，不经过中转；登录凭据只存在本机 `config` 目录。

与 VTube Studio 的通信走本机回环地址，语音、画面和角色姿态不出本机。

## 版权归属

用瞬彩输出的直播画面、录屏与截图，版权归创作者所有。使用到的伴奏、歌词、字体与虚拟形象素材，版权仍归原权利人。

## 开源组件

| 用途 | 组件 |
| --- | --- |
| 运行时与界面 | .NET 10、WPF、WPF-UI（MIT License） |
| 图形渲染 | Vortice.Direct2D1 / Direct3D11 / DXGI / D3DCompiler（MIT License）、Microsoft.Web.WebView2 |
| Spout 输出 | SpoutDX / SpoutDXWrapper（BSD 2-Clause License） |
| 音频处理 | NAudio、NAudio.Vorbis（MIT License） |
| 日志 | Serilog 及其 Sinks（Apache License 2.0） |
| 其他库 | Newtonsoft.Json、QRCoder、Microsoft.Extensions.Http（MIT License）、Antelcat.I18N.WPF |

## 第三方着色器声明

部分后处理着色器改编自以下开源项目（MIT / The Unlicense / Public Domain）：

- **CRT 显像管**：CRT-Lottes（Timothy Lottes，Public Domain）、wt-crt-effect（hanachiru，MIT）
- **万花筒**：Kaleidoscope（brogli，MIT）
- **Kuwahara 油画**：Post-Processing（Garrett Gunnell / Acerola，MIT）等
- **Bayer 抖动**：Post-Processing（Garrett Gunnell / Acerola，MIT）
- **棱镜色散**：AcerolaFX（Garrett Gunnell，MIT）、Kino（Keijiro Takahashi，The Unlicense）

完整许可文本随安装包附带在 `THIRD_PARTY_NOTICES` 中。

## 费用

瞬彩免费提供。遇到收费下载渠道请注意甄别。
