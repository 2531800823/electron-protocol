import React from 'react'

/**
 * 关于页面组件
 * 展示应用的相关信息和开发团队
 */
const About: React.FC = () => {
  return (
    <div className="about-page">
      <h1>关于我们</h1>
      <div className="card">
        <h2>应用信息</h2>
        <p>这是一个基于 Electron + Vite + React 的现代化桌面应用模板。</p>
        
        <h3>技术栈</h3>
        <ul>
          <li><strong>Electron:</strong> 跨平台桌面应用框架</li>
          <li><strong>Vite:</strong> 下一代前端构建工具</li>
          <li><strong>React:</strong> 用户界面构建库</li>
          <li><strong>TypeScript:</strong> JavaScript 的超集</li>
          <li><strong>Tailwind CSS:</strong> 实用优先的 CSS 框架</li>
        </ul>

        <h3>版本信息</h3>
        <p>当前版本: 2.2.0</p>
        <p>许可证: MIT</p>
        
        <h3>开发团队</h3>
        <p>草鞋没号 &lt;308487730@qq.com&gt;</p>
      </div>
    </div>
  )
}

export default About 