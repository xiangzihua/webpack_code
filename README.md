# Webpack5 学习项目

这是一个基于 Webpack5 的前端构建工具学习项目，用于学习和实践 Webpack 的核心配置和功能。

## 📁 项目结构

## 🛠️ 技术栈

| 依赖          | 版本     | 说明               |
| ------------- | -------- | ------------------ |
| webpack       | ^5.72.0  | 模块打包工具       |
| webpack-cli   | ^4.9.2   | Webpack 命令行工具 |
| css-loader    | ^7.1.4   | CSS 加载器         |
| style-loader  | ^4.0.0   | 样式注入到 DOM     |
| less          | ^4.6.7   | LESS 预处理器      |
| less-loader   | ^12.3.3  | LESS 加载器        |
| sass          | ^1.101.0 | Sass 预处理器      |
| sass-loader   | ^16.0.8  | Sass 加载器        |
| stylus        | ^0.64.0  | Stylus 预处理器    |
| stylus-loader | ^8.1.3   | Stylus 加载器      |

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式构建

```bash
npx webpack --mode development
```

### 3. 生产模式构建

```bash
npx webpack --mode production
```

## ⚙️ Webpack 配置说明

### 入口配置

```javascript
// webpack.config.js
module.exports = {
  entry: './src/main.js',
  mode: 'development',
}
```

### 输出配置

```javascript
output: { 
  path: path.resolve(__dirname, 'dist'), // 输出目录（绝对路径） 
  filename: 'static/js/main.js' // 输出文件名 
}
```

### 加载器配置

| 加载器        | 处理文件             | 说明                        |
| ------------- | -------------------- | --------------------------- |
| css-loader    | `.css`             | 将 CSS 编译为 CommonJS 模块 |
| style-loader  | `.css`             | 将样式注入到 DOM            |
| less-loader   | `.less`            | 将 LESS 编译为 CSS          |
| sass-loader   | `.scss`, `.sass` | 将 Sass 编译为 CSS          |
| stylus-loader | `.styl`            | 将 Stylus 编译为 CSS        |

### 资源处理

**图片资源**：小于 10KB 的图片会被转换为 Base64 编码内联，较大的图片输出到 `static/imgs/` 目录。

```javascript
{ 
  test: /.(png|jpe?g|gif|webp)$/, 
  type: 'asset', 
  parser: {
    dataUrlCondition: { 
      maxSize: 10 * 1024 // 10KB 
    } 
  }, 
  generator: { filename: 'static/imgs/[hash:8][ext][query]' } }
```

## 📝 功能特性

- ✅ 支持原生 CSS 和多种 CSS 预处理器（LESS、Sass、Stylus）
- ✅ 图片资源自动处理（Base64 内联 / 独立文件）
- ✅ 模块化 JavaScript 打包
- ✅ 开发模式调试支持

` // 如果配置了指令就不需要使用npx，运行指令的方式默认.bin目录也会添加到环境变量中`

```json
    // 如果配置了指令就不需要使用npx，运行指令的方式默认.bin目录也会添加到环境变量中
```

npm i postcss-loader  postcss postcss-preset-env -D

postcss-loader 依赖于  postcss  需要些智能预设postcss-preset-env来解决样式兼容性问题

## 📄 许可证

ISC License
