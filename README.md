# StickerSmash 🎨

一款基于 **React Native (Expo)** 的照片贴纸应用 —— 从相册选照片，然后添加 emoji 贴纸，制作趣味图片。

> 📱 此项目源自 Expo 官方教程，使用 Expo SDK 54 + Expo Router v6 + TypeScript 构建。

---

## 功能特性 ✨

- 📷 **从相册选取照片** — 调用系统相册，选择一张图片作为背景
- 🖼️ **默认占位图** — 也可以使用内建背景图直接开始
- 😊 **6 种 emoji 贴纸** — 通过底部弹窗选择喜欢的贴纸
- 🔄 **重置** — 一键回到初始状态
- 💾 **保存图片** — （待实现）将合成后的图片保存到本地
- 📱 **多平台支持** — iOS / Android / Web

---

## 技术栈 🛠️

| 技术 | 版本 | 用途 |
|------|------|------|
| React Native | 0.81.5 | 跨平台移动框架 |
| Expo SDK | 54 | 开发工具链与原生模块 |
| Expo Router | v6 | 基于文件的路由 |
| TypeScript | 5.9 (strict) | 类型安全 |
| expo-image | ~3.0.11 | 高性能图片渲染 |
| expo-image-picker | ~17.0.11 | 系统相册调用 |
| @expo/vector-icons | ^15.0.3 | 图标库 |
| React | 19.1.0 | UI 框架 |
| New Architecture | 已启用 | React Native 新架构 |
| React Compiler | 已启用 | 自动优化渲染 |

---

## 快速开始 🚀

### 环境要求

- Node.js ≥ 18
- npm 或 yarn
- Expo CLI（可选）
- iOS 模拟器（Xcode）或 Android 模拟器（Android Studio）
- 或使用 **[Expo Go](https://expo.dev/go)** app 在实体机上运行

### 安装与运行

```bash
# 1. 进入项目目录
cd StickerSmash

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npx expo start
```

在终端输出中，按对应按键打开：

- `i` — iOS 模拟器
- `a` — Android 模拟器
- `w` — Web 浏览器

---

## 项目结构 📂

```
StickerSmash/
├── app/                              # Expo Router 文件路由目录
│   ├── _layout.tsx                   # 根布局（Stack 导航器）
│   ├── +not-found.tsx                # 404 页面
│   └── (tabs)/                       # Tab 导航组
│       ├── _layout.tsx               # Tab 布局（Home + About）
│       ├── index.tsx                 # 🏠 主页（核心功能入口）
│       └── about.tsx                 # ℹ️ 关于页（占位符）
│
├── app/components/                   # 自定义 UI 组件
│   ├── Button.tsx                    # 按钮（支持 primary 主题）
│   ├── CircleButton.tsx              # 圆形 "+" 按钮（添加贴纸）
│   ├── EmojiPicker.tsx               # 底部 Modal 弹窗
│   ├── EmojiList.tsx                 # 横向滚动 emoji 列表
│   ├── EmojiSticker.tsx              # 贴纸组件（放置在图片上）
│   ├── IconButton.tsx                # 图标 + 文字按钮
│   └── ImageViewer.tsx               # 图片展示组件
│
├── assets/                           # 静态资源
│   └── images/                       # 图片资源
│       ├── background-image.png      # 默认背景图
│       ├── emoji1.png ~ emoji6.png   # 6 个 emoji 贴纸
│       ├── icon.png                  # App 图标
│       ├── splash-icon.png           # 启动画面
│       └── ...
│
├── tsconfig.json                     # TypeScript 配置（含 @/* 路径别名）
├── app.json                          # Expo 应用配置
└── package.json                      # 依赖与脚本
```

### 关键文件说明

| 文件 | 说明 |
|------|------|
| `app/_layout.tsx` | 根 Stack 导航布局，注册 (tabs) 路由组 |
| `app/(tabs)/_layout.tsx` | 底部 Tab 栏布局，含 Home 和 About 两个标签 |
| `app/(tabs)/index.tsx` | 主页，管理所有核心状态与功能逻辑 |
| `app/components/ImageViewer.tsx` | 接收图片源并展示 |
| `app/components/Button.tsx` | 支持 "primary" 主题的按钮组件 |
| `app/components/CircleButton.tsx` | 圆形 "+" 按钮，触发贴纸选择 |
| `app/components/EmojiPicker.tsx` | 底部弹出 Modal，包含标题和关闭按钮 |
| `app/components/EmojiList.tsx` | 横向 FlatList 展示 6 个 emoji 贴纸 |
| `app/components/EmojiSticker.tsx` | 放置在图片上的贴纸（待接入主页面） |
| `app/components/IconButton.tsx` | 图标+文字组合按钮（Reset、Save） |

---

## 应用流程 🔄

```
1️⃣ 启动应用
   ┌─────────────────────┐
   │   占位背景图          │
   │   + 两个按钮          │
   └─────────────────────┘
        │
        ├── [Choose a photo] → 打开系统相册选图
        └── [Use this photo] → 直接使用占位图
        │
        ▼
2️⃣ 图片已选择
   ┌─────────────────────┐
   │   用户图片            │
   └─────────────────────┘
   [Reset]   [+]   [Save]
        │      │
        │      ▼
        │  3️⃣ 底部弹出 Emoji 选择器
        │     ┌──────────────────────┐
        │     │  😊 🎉 ❤️ 🔥 ⭐ 🎨 │
        │     └──────────────────────┘
        │           │
        │           ▼ 选中一个 emoji
        │     贴纸显示在图片上
        │
        ▼
   [Save] → 保存合成图片（待实现）
```

---

## 已知问题 & TODO 📋

### 已修复
- ✅ **路径别名错误** — `EmojiList.tsx` 中 emoji 图片路径已从错误的相对路径 `../assets/images/` 改为 `@/assets/images/`

### 待完成
- ⬜ **EmojiSticker 未接入主页面** — `EmojiSticker.tsx` 组件已定义但没有在 `index.tsx` 中使用，选择贴纸后无法在图片上显示
- ⬜ **保存图片未实现** — `onSaveImageAsync` 函数体为空，保存功能待实现
- ⬜ **贴纸交互** — 贴纸拖动、缩放、删除等交互功能未实现
- ⬜ **About 页面** — `about.tsx` 仅为占位符，内容待补充
- ⬜ **权限处理** — 图片库权限的全面错误处理与引导

---

## 许可证 📄

本项目基于 [MIT License](LICENSE) 开源。
