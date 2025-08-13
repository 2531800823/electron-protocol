import React from 'react'
import logoVite from '../../assets/logo-vite.svg'
import logoElectron from '../../assets/logo-electron.svg'

/**
 * 首页组件
 * 展示应用的主要功能和欢迎信息
 */
const Home: React.FC = () => {
  return (
    <div className="home-page">
      <div className="logo-box">
        <a href="https://github.com/electron-vite/electron-vite-react" target="_blank" rel="noopener noreferrer">
          <img src={logoVite} className="logo vite" alt="Electron + Vite logo" />
          <img src={logoElectron} className="logo electron" alt="Electron + Vite logo" />
        </a>
      </div>
      <h1>欢迎使用 Electron + Vite + React</h1>
      <div className="card">
        <h2>主要功能</h2>
        <ul>
          <li>🚀 基于 Electron 的跨平台桌面应用</li>
          <li>⚡ 使用 Vite 进行快速构建</li>
          <li>⚛️ React 18 现代化 UI 框架</li>
          <li>🎨 Tailwind CSS 样式系统</li>
          <li>📱 响应式设计</li>
        </ul>
      </div>
      <p className="read-the-docs">
        点击 Electron + Vite logo 了解更多信息
      </p>
    </div>
  )
}

export default Home 