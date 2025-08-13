import React, { useState } from 'react'
import './profile.css'

/**
 * 个人资料页面组件
 * 展示和编辑用户个人信息
 */
const Profile: React.FC = () => {
  const [profile, setProfile] = useState({
    username: 'electron_user',
    email: 'user@example.com',
    avatar: '',
    bio: '这是一个 Electron 应用的用户',
    location: '中国',
    website: 'https://github.com/electron-vite'
  })

  const [isEditing, setIsEditing] = useState(false)

  /**
   * 处理输入框变更
   * @param key 字段名
   * @param value 新值
   */
  const handleInputChange = (key: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      [key]: value
    }))
  }

  /**
   * 保存个人资料
   */
  const handleSave = () => {
    setIsEditing(false)
    // 这里可以添加保存到后端的逻辑
    console.log('保存个人资料:', profile)
  }

  /**
   * 取消编辑
   */
  const handleCancel = () => {
    setIsEditing(false)
    // 重置为原始数据
    setProfile({
      username: 'electron_user',
      email: 'user@example.com',
      avatar: '',
      bio: '这是一个 Electron 应用的用户',
      location: '中国',
      website: 'https://github.com/electron-vite'
    })
  }

  return (
    <div className="profile-page">
      <h1>个人资料</h1>
      <div className="card">
        <div className="profile-header">
          <div className="avatar-section">
            <img
              src={profile.avatar || 'https://via.placeholder.com/100x100?text=Avatar'}
              alt="用户头像"
              className="avatar"
            />
            {isEditing && (
              <button className="avatar-upload-btn">更换头像</button>
            )}
          </div>
          
          <div className="profile-actions">
            {!isEditing ? (
              <button 
                className="edit-btn"
                onClick={() => setIsEditing(true)}
              >
                编辑资料
              </button>
            ) : (
              <div className="edit-actions">
                <button 
                  className="save-btn"
                  onClick={handleSave}
                >
                  保存
                </button>
                <button 
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  取消
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label htmlFor="username">用户名:</label>
            {isEditing ? (
              <input
                type="text"
                id="username"
                value={profile.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                disabled
              />
            ) : (
              <span className="profile-value">{profile.username}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">邮箱:</label>
            {isEditing ? (
              <input
                type="email"
                id="email"
                value={profile.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            ) : (
              <span className="profile-value">{profile.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="bio">个人简介:</label>
            {isEditing ? (
              <textarea
                id="bio"
                value={profile.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                rows={3}
              />
            ) : (
              <span className="profile-value">{profile.bio}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="location">所在地:</label>
            {isEditing ? (
              <input
                type="text"
                id="location"
                value={profile.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
              />
            ) : (
              <span className="profile-value">{profile.location}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="website">个人网站:</label>
            {isEditing ? (
              <input
                type="url"
                id="website"
                value={profile.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
              />
            ) : (
              <a 
                href={profile.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="profile-value"
              >
                {profile.website}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile 