import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, ChevronDown, Heart, MessageCircle, UserPlus, Trophy, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useNotifications } from '../context/NotificationContext';
import './NotificationsPage.css';

const NotificationsPage = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All Notifications');
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotification } = useNotifications();

  const filterOptions = ['All Notifications', 'Unread', 'Mentions', 'Likes', 'Comments'];

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'like': return <Heart size={20} className="notification-icon like" />;
      case 'comment': return <MessageCircle size={20} className="notification-icon comment" />;
      case 'follow': return <UserPlus size={20} className="notification-icon follow" />;
      case 'playoff': return <Trophy size={20} className="notification-icon playoff" />;
      default: return <Bell size={20} className="notification-icon" />;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (selectedFilter === 'All Notifications') return true;
    if (selectedFilter === 'Unread') return !notification.read;
    if (selectedFilter === 'Likes') return notification.type === 'like';
    if (selectedFilter === 'Comments') return notification.type === 'comment';
    return true;
  });

  const handleNotificationClick = (notificationId) => {
    markAsRead(notificationId);
  };

  return (
    <div className="notifications-page">
      <Navbar />
      
      <div className="notifications-container">
        <div className="notifications-header">
          <div className="header-left">
            <h1 className="notifications-title">Notifications</h1>
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount} new</span>
            )}
          </div>
          
          {notifications.length > 0 && (
            <button className="mark-all-read-btn" onClick={markAllAsRead}>
              Mark all as read
            </button>
          )}
        </div>

        <div className="notifications-filter-container">
          <div className="filter-dropdown">
            <button 
              className="filter-button"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              {selectedFilter}
              <ChevronDown size={18} />
            </button>
            
            {filterOpen && (
              <div className="filter-menu">
                {filterOptions.map((option) => (
                  <div
                    key={option}
                    className={`filter-option ${selectedFilter === option ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedFilter(option);
                      setFilterOpen(false);
                    }}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="notifications-content">
          {filteredNotifications.length === 0 ? (
            <div className="empty-state">
              <Bell size={48} className="empty-icon" />
              <p>There are no notifications.</p>
            </div>
          ) : (
            <div className="notifications-list">
              {filteredNotifications.map((notification, idx) => (
                <motion.div
                  key={notification.id}
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => handleNotificationClick(notification.id)}
                >
                  <div className="notification-avatar" style={{ backgroundImage: `url(${notification.avatar})` }} />
                  
                  <div className="notification-content-text">
                    <div className="notification-text">
                      <strong>{notification.user}</strong> {notification.message}
                    </div>
                    <div className="notification-time">{notification.time}</div>
                  </div>

                  <div className="notification-actions">
                    {getNotificationIcon(notification.type)}
                    <button 
                      className="clear-notification-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearNotification(notification.id);
                      }}
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {!notification.read && <div className="unread-dot" />}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
