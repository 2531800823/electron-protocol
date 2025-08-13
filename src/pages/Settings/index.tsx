import React, { useState } from 'react'
import './settings.css'

/**
 * 设置页面组件
 * 提供应用的各种配置选项
 */
const Settings: React.FC = () => {
  const [settings, setSettings] = useState({
    theme: 'light',
    language: 'zh-CN',
    autoUpdate: true,
    notifications: true,
    sound: false
  })

  /**
   * 处理设置变更
   * @param key 设置项的键名
   * @param value 设置项的新值
   */
  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  return (
    <div className="settings-page">
      <h1>应用设置</h1>
      <div className="card">
        <h2>外观设置</h2>
        <div className="setting-item">
          <label htmlFor="theme">主题模式:</label>
          <select
            id="theme"
            value={settings.theme}
            onChange={(e) => handleSettingChange('theme', e.target.value)}
          >
            <option value="light">浅色主题</option>
            <option value="dark">深色主题</option>
            <option value="auto">跟随系统</option>
          </select>
        </div>

        <div className="setting-item">
          <label htmlFor="language">语言:</label>
          <select
            id="language"
            value={settings.language}
            onChange={(e) => handleSettingChange('language', e.target.value)}
          >
            <option value="zh-CN">简体中文</option>
            <option value="en-US">English</option>
          </select>
        </div>

        <h2>功能设置</h2>
        <div className="setting-item">
          <label htmlFor="autoUpdate">自动更新:</label>
          <input
            type="checkbox"
            id="autoUpdate"
            checked={settings.autoUpdate}
            onChange={(e) => handleSettingChange('autoUpdate', e.target.checked)}
          />
        </div>

        <div className="setting-item">
          <label htmlFor="notifications">通知提醒:</label>
          <input
            type="checkbox"
            id="notifications"
            checked={settings.notifications}
            onChange={(e) => handleSettingChange('notifications', e.target.checked)}
          />
        </div>

        <div className="setting-item">
          <label htmlFor="sound">声音提示:</label>
          <input
            type="checkbox"
            id="sound"
            checked={settings.sound}
            onChange={(e) => handleSettingChange('sound', e.target.checked)}
          />
        </div>
      </div>
    </div>
  )
}

export default Settings 