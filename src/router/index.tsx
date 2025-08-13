import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Navigation from "../components/Navigation";
import UpdateElectron from "../components/update";
import "./router.css";

/**
 * 懒加载页面组件，实现代码分包
 * 使用魔法注释指定打包后的文件名，便于调试和维护
 */
const HomePage = lazy(() => 
  import(/* webpackChunkName: "home-page" */ "../pages/Home")
);
const AboutPage = lazy(() => 
  import(/* webpackChunkName: "about-page" */ "../pages/About")
);
const SettingsPage = lazy(() => 
  import(/* webpackChunkName: "settings-page" */ "../pages/Settings")
);
const ProfilePage = lazy(() => 
  import(/* webpackChunkName: "profile-page" */ "../pages/Profile")
);

/**
 * 加载中组件
 * 显示页面加载状态
 */
const LoadingPage: React.FC = () => (
  <div className="loading-container">
    <div className="loading-spinner"></div>
    <p>页面加载中...</p>
  </div>
);

/**
 * 404 页面组件
 * 处理未找到的路由
 */
const NotFoundPage: React.FC = () => (
  <div className="not-found">
    <h1>404 - 页面未找到</h1>
    <p>抱歉，您访问的页面不存在。</p>
  </div>
);

/**
 * 路由配置组件
 * 定义应用的所有路由和页面结构
 * 使用语义化的路由路径和组件名称
 * 
 * 打包后的文件命名规则：
 * - home-page.js - 首页组件
 * - about-page.js - 关于页面组件  
 * - settings-page.js - 设置页面组件
 * - profile-page.js - 个人资料页面组件
 */
const AppRouter: React.FC = () => {
  return (
    <div className="app-container">
      {/* 导航栏组件 */}
      <Navigation />
      
      {/* 主要内容区域 */}
      <main className="main-content">
        <Suspense fallback={<LoadingPage />}>
          <Routes>
            {/* 首页路由 - 应用主入口 */}
            <Route path="/" element={<HomePage />} />

            {/* 关于页面路由 - 应用信息展示 */}
            <Route path="/about" element={<AboutPage />} />

            {/* 设置页面路由 - 应用配置管理 */}
            <Route path="/settings" element={<SettingsPage />} />

            {/* 个人资料页面路由 - 用户信息管理 */}
            <Route path="/profile" element={<ProfilePage />} />

            {/* 404 页面路由 - 处理未找到的路由 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      
      {/* 应用更新组件 */}
      <UpdateElectron />
    </div>
  );
};

export default AppRouter;
