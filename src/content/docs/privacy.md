---
title: 隐私与许可
description: 瞬彩的数据处理方式、输出物权利归属、使用的开源组件与第三方着色器声明。
order: 6
---

## 数据处理

输入的歌词、音频与工程文件**只在本地处理，不会上传到任何服务器**。云端音乐搜索由程序直接访问酷狗 / 网易云接口，不经过第三方中转；登录凭据只保存在本机 `config` 目录。

与 VTube Studio 的联动走本机回环接口，语音、视频与角色数据不出本机。

## 权利

- 用本工具制作的**直播画面、视频与图片（输出物）的权利归制作者所有**。
- 所使用的歌词、音乐伴奏、字体与虚拟角色素材，权利归各自权利人所有。

## 使用的开源组件

| 用途 | 组件 |
| --- | --- |
| 运行时与界面 | .NET 10、WPF、WPF-UI（MIT License） |
| 图形渲染 | Vortice.Direct2D1 / Direct3D11 / DXGI / D3DCompiler（MIT License）、Microsoft.Web.WebView2 |
| Spout 输出 | SpoutDX / SpoutDXWrapper（BSD 2-Clause License） |
| 音频处理 | NAudio、NAudio.Vorbis（MIT License） |
| 日志 | Serilog 及其 Sinks（Apache License 2.0） |
| 其他库 | Newtonsoft.Json、QRCoder、Microsoft.Extensions.Http（MIT License）、Antelcat.I18N.WPF |

## 第三方着色器声明

部分后处理效果算法改编自以下以 MIT / The Unlicense / Public Domain 发布的开源作品：

- **CRT 显像管**：CRT-Lottes（Timothy Lottes，Public Domain）、wt-crt-effect（hanachiru，MIT）
- **万花筒**：Kaleidoscope（brogli，MIT）
- **Kuwahara 油画**：Post-Processing（Garrett Gunnell / Acerola，MIT）等
- **Bayer 抖动**：Post-Processing（Garrett Gunnell / Acerola，MIT）
- **棱镜色散**：AcerolaFX（Garrett Gunnell，MIT）、Kino（Keijiro Takahashi，The Unlicense）

完整声明见程序随包的 THIRD_PARTY_NOTICES 文档。

## 费用

免费提供。如遇收费渠道请谨慎辨别。
