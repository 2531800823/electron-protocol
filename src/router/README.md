# 路由系统说明

## 概述

本项目使用 React Router v6 实现了完整的路由系统，支持页面懒加载和代码分包。

## 路由结构

```
/                    - 首页 (Home)
/about              - 关于页面 (About)
/settings           - 设置页面 (Settings)
/profile            - 个人资料页面 (Profile)
/*                  - 404 页面
```

## 代码分包

使用 React 的 `lazy()` 和 `Suspense` 实现代码分包：

- **首页**: `src/pages/Home/index.tsx`
- **关于页面**: `src/pages/About/index.tsx`
- **设置页面**: `src/pages/Settings/index.tsx`
- **个人资料页面**: `src/pages/Profile/index.tsx`

## 组件结构

### 导航组件
- 位置: `src/components/Navigation/`
- 功能: 提供应用的主要导航功能
- 样式: `navigation.css`

### 路由配置
- 位置: `src/router/index.tsx`
- 功能: 定义所有路由和页面结构
- 样式: `router.css`

## 使用方法

### 添加新页面

1. 在 `src/pages/` 目录下创建新的页面组件
2. 在 `src/router/index.tsx` 中添加懒加载导入
3. 在路由配置中添加新的路由
4. 在导航组件中添加对应的导航链接

### 示例

```tsx
// 1. 创建页面组件
const NewPage: React.FC = () => {
  return <div>新页面内容</div>
}

export default NewPage

// 2. 添加懒加载导入
const NewPage = lazy(() => import('../pages/NewPage'))

// 3. 添加路由
<Route path="/new-page" element={<NewPage />} />

// 4. 添加导航链接
<NavLink to="/new-page">新页面</NavLink>
```

## 样式系统

每个页面都有自己的样式文件，实现了样式的模块化管理：

- `src/pages/Home/` - 首页样式
- `src/pages/About/` - 关于页面样式
- `src/pages/Settings/settings.css` - 设置页面样式
- `src/pages/Profile/profile.css` - 个人资料页面样式

## 响应式设计

所有页面都支持响应式设计，在移动设备上有良好的显示效果。

## 性能优化

- 使用懒加载减少初始包大小
- 代码分包提高加载性能
- 路由级别的代码分割 