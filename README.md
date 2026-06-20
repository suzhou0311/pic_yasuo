# 图片压缩工具站 - Apple Design 风格

一个简洁、优雅的图片压缩工具，采用 Apple Design 风格，完全基于前端技术实现，无需后端支持。

## 功能特性

✨ **核心功能**
- 🖼️ 支持图片上传（点击选择或拖放）
- 📉 智能图片压缩，保持画质
- 📊 实时显示压缩前后对比
- 💾 一键下载压缩后的图片
- ⚡ 压缩进度实时显示

🎨 **Apple Design 风格**
- 毛玻璃效果（Backdrop Blur）
- 渐变背景和按钮
- 圆角卡片设计
- 流畅的动画过渡
- 优雅的色彩搭配

⚙️ **自定义选项**
- 压缩质量调节（10%-100%）
- 最大宽度限制
- 输出格式选择（JPEG、PNG、WebP）

## 技术栈

- **HTML5** - 语义化标记
- **Tailwind CSS** - 快速样式开发
- **Vanilla JavaScript** - 原生JS实现所有功能
- **browser-image-compression** - 图片压缩核心库
- **Font Awesome** - 图标库

## 使用方法

### 直接使用

1. 打开 `index.html` 文件在浏览器中
2. 拖放图片到上传区域或点击选择文件
3. 调整压缩参数（可选）
4. 等待压缩完成
5. 查看对比结果并下载压缩后的图片

### 本地开发

```bash
# 克隆或下载项目
# 使用任意HTTP服务器启动
python -m http.server 8000
# 或
npx serve .
# 或
http-server .
```

然后在浏览器中访问 `http://localhost:8000`

## 项目结构

```
.
├── index.html          # 主页面
├── app.js             # 核心JavaScript功能
└── README.md          # 项目说明
```

## 核心功能说明

### 图片压缩

使用 `browser-image-compression` 库实现高效的图片压缩：
- 支持多种图片格式
- 自动调整图片质量
- 保持图片比例
- 使用Web Worker避免UI阻塞

### 拖放上传

完整的拖放功能支持：
- 拖拽进入/离开状态反馈
- 拖放释放处理
- 文件类型验证

### 实时预览

- 压缩前后图片对比
- 文件大小和分辨率统计
- 压缩率计算

### 用户体验

- 加载进度条
- 成功/错误通知
- 流畅的动画效果
- 响应式设计，支持移动端

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 隐私说明

✅ 所有图片处理完全在本地浏览器中完成
✅ 图片不会上传到任何服务器
✅ 保护您的隐私安全

## 性能优化

- 使用Web Worker进行后台压缩
- 懒加载图片预览
- 优化的文件大小计算
- 内存管理和资源清理

## 许可证

MIT License - 可自由使用和修改

## 致谢

- [browser-image-compression](https://github.com/Donaldcwl/browser-image-compression) - 图片压缩库
- [Tailwind CSS](https://tailwindcss.com/) - CSS框架
- [Font Awesome](https://fontawesome.com/) - 图标库# pic_yasuo
