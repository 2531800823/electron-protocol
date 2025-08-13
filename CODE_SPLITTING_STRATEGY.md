# 代码分包策略和文件命名规范

## 🎯 概述

本项目使用 Vite + React Router 实现智能的代码分包策略，通过魔法注释和配置优化，让打包后的文件名更加清晰和有意义。

## ✨ 魔法注释配置

### 页面组件分包

使用 `webpackChunkName` 魔法注释来指定打包后的文件名：

```tsx
// 首页组件 - 打包后生成 home-page.js
const HomePage = lazy(() => 
  import(/* webpackChunkName: "home-page" */ "../pages/Home")
);

// 关于页面组件 - 打包后生成 about-page.js
const AboutPage = lazy(() => 
  import(/* webpackChunkName: "about-page" */ "../pages/About")
);

// 设置页面组件 - 打包后生成 settings-page.js
const SettingsPage = lazy(() => 
  import(/* webpackChunkName: "settings-page" */ "../pages/Settings")
);

// 个人资料页面组件 - 打包后生成 profile-page.js
const ProfilePage = lazy(() => 
  import(/* webpackChunkName: "profile-page" */ "../pages/Profile")
);
```

### 魔法注释语法

```tsx
import(/* webpackChunkName: "chunk-name" */ "module-path")
```

- `webpackChunkName`: 指定 chunk 的名称
- `chunk-name`: 自定义的 chunk 名称，建议使用 kebab-case 格式

## 🏗️ Vite 配置优化

### 手动分包策略

```ts
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        // React 核心库
        'vendor-react': ['react', 'react-dom'],
        // 路由库
        'vendor-router': ['react-router-dom'],
        // Electron 相关库
        'vendor-electron': ['electron-updater']
      }
    }
  }
}
```

### 文件命名规范

```ts
output: {
  // 入口文件命名
  entryFileNames: 'js/[name]-[hash].js',
  
  // Chunk 文件命名
  chunkFileNames: 'js/[name]-[hash].js',
  
  // 资源文件命名
  assetFileNames: (assetInfo) => {
    const ext = assetInfo.name.split('.').pop();
    if (/\.(css)$/.test(assetInfo.name)) {
      return `css/[name]-[hash].${ext}`;
    }
    if (/\.(png|jpe?g|gif|svg|webp|ico)$/.test(assetInfo.name)) {
      return `images/[name]-[hash].${ext}`;
    }
    return `assets/[name]-[hash].${ext}`;
  }
}
```

## 📁 预期的文件结构

构建完成后，`dist` 目录结构如下：

```
dist/
├── index.html
├── js/
│   ├── index-[hash].js              # 主入口文件
│   ├── vendor-react-[hash].js       # React 核心库
│   ├── vendor-router-[hash].js      # React Router 库
│   ├── vendor-electron-[hash].js    # Electron 相关库
│   ├── home-page-[hash].js          # 首页组件
│   ├── about-page-[hash].js         # 关于页面组件
│   ├── settings-page-[hash].js      # 设置页面组件
│   └── profile-page-[hash].js       # 个人资料页面组件
├── css/
│   ├── index-[hash].css             # 主样式文件
│   ├── home-page-[hash].css         # 首页样式
│   ├── about-page-[hash].css        # 关于页面样式
│   ├── settings-page-[hash].css     # 设置页面样式
│   └── profile-page-[hash].css      # 个人资料页面样式
└── images/
    └── [name]-[hash].[ext]          # 图片资源
```

## 🚀 分包优势

### 1. 按需加载
- 用户只下载当前需要的页面代码
- 减少首屏加载时间
- 提高应用响应速度

### 2. 缓存优化
- 第三方库单独打包，便于长期缓存
- 页面组件独立打包，更新时只影响相关页面
- 提高缓存命中率

### 3. 并行下载
- 多个小文件可以并行下载
- 利用浏览器并发连接数限制
- 提高整体下载速度

### 4. 调试友好
- 清晰的文件命名便于定位问题
- 源码映射支持，便于调试
- 文件大小合理，便于分析

## 🔧 使用方法

### 开发环境
```bash
pnpm dev
```

### 生产构建
```bash
pnpm build1
```

### 预览构建结果
```bash
pnpm preview
```

## 📊 性能监控

### Bundle 分析
可以使用 `rollup-plugin-visualizer` 来分析打包结果：

```bash
# 安装分析工具
pnpm add -D rollup-plugin-visualizer

# 构建并生成分析报告
pnpm build1
```

### 关键指标
- **首屏 JS 大小**: 应该控制在 200KB 以内
- **总 JS 大小**: 应该控制在 1MB 以内
- **缓存命中率**: 第三方库应该达到 90% 以上
- **加载时间**: 首屏加载应该在 2 秒以内

## 🎨 最佳实践

### 1. 命名规范
- 使用 kebab-case 格式命名 chunk
- 名称应该具有描述性
- 避免使用过长的名称

### 2. 分包粒度
- 页面级别分包（当前实现）
- 功能模块分包（未来扩展）
- 第三方库分包（当前实现）

### 3. 缓存策略
- 第三方库使用长期缓存
- 页面组件使用短期缓存
- 主入口文件使用中等缓存

### 4. 监控和维护
- 定期分析打包结果
- 监控文件大小变化
- 优化过大的 chunk

## 🔮 未来扩展

### 1. 动态导入优化
```tsx
// 预加载关键页面
const preloadCriticalPages = () => {
  import(/* webpackPrefetch: true */ "../pages/Home");
  import(/* webpackPrefetch: true */ "../pages/About");
};
```

### 2. 路由级别分包
```tsx
// 按路由分组分包
const UserPages = lazy(() => 
  import(/* webpackChunkName: "user-pages" */ "../pages/User")
);
```

### 3. 条件分包
```tsx
// 根据条件动态分包
const ConditionalPage = lazy(() => 
  import(/* webpackChunkName: "conditional-page" */ 
    process.env.NODE_ENV === 'development' 
      ? "../pages/DevPage" 
      : "../pages/ProdPage"
  )
);
```

## 📝 注意事项

1. **魔法注释兼容性**: 确保构建工具支持 webpack 魔法注释
2. **文件大小平衡**: 避免过度分包导致文件过多
3. **缓存策略**: 合理设置缓存策略，避免频繁更新
4. **监控指标**: 定期监控和分析打包结果
5. **性能测试**: 在不同网络环境下测试加载性能

## 🎉 总结

通过合理的代码分包策略和文件命名规范，我们实现了：

- ✅ 清晰的代码分包结构
- ✅ 有意义的文件命名
- ✅ 优化的缓存策略
- ✅ 良好的开发体验
- ✅ 优秀的性能表现

这种策略让应用在保持功能完整性的同时，获得了更好的加载性能和用户体验。 