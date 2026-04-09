import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Sparkles, Users, Briefcase, BookOpen, Trophy, HelpCircle, LogOut, User as UserIcon, MessageCircle, Bell, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import './Navbar.css';

const Navbar = ({ showSearch = false }) => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [showMessagesDropdown, setShowMessagesDropdown] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const exploreItems = [
    { icon: <Sparkles size={18} />, label: 'Popular', path: '/shots?filter=popular' },
    { icon: <Sparkles size={18} />, label: 'New and Noteworthy', path: '/shots?filter=new' }
  ];

  const exploreCategories = [
    { label: 'Product Design', path: '/shots?category=product-design' },
    { label: 'Web Design', path: '/shots?category=web-design' },
    { label: 'Animation', path: '/shots?category=animation' },
    { label: 'Branding', path: '/shots?category=branding' },
    { label: 'Illustration', path: '/shots?category=illustration' },
    { label: 'Mobile', path: '/shots?category=mobile' },
    { label: 'Typography', path: '/shots?category=typography' },
    { label: 'Print', path: '/shots?category=print' }
  ];

  const hireTalentItems = [
    { icon: <Briefcase size={18} />, label: 'Start Project Brief', subtitle: 'Get recommendations and proposals', path: '/project-brief' },
    { icon: <Users size={18} />, label: 'Browse Profiles', subtitle: 'Find and message talent directly', path: '/designers' },
    { icon: <Sparkles size={18} />, label: 'Explore Services', subtitle: 'Hire quickly with pre-packaged services', path: '/services' }
  ];

  const communityItems = [
    { icon: <BookOpen size={18} />, label: 'Blog', subtitle: 'Design inspiration, stories and tips', path: '/blog' },
    { icon: <Trophy size={18} />, label: 'Playoffs', subtitle: 'Join creative challenges and show your skills', path: '/playoffs' },
    { icon: <HelpCircle size={18} />, label: 'Help Center', subtitle: 'Get quick answers and learn how to use Scribble', path: '/help' }
  ];

  const handleMouseEnter = (dropdown) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="logo">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Scribble
            </motion.span>
          </Link>
        </div>

        {showSearch && (
          <div className="search-container">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="search-input"
            />
          </div>
        )}

        <div className="navbar-center">
          <div 
            className="nav-item-wrapper"
            onMouseEnter={() => handleMouseEnter('explore')}
            onMouseLeave={handleMouseLeave}
          >
            <button className="nav-item">
              Explore <ChevronDown size={16} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'explore' && (
                <motion.div
                  className="dropdown-menu explore-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="dropdown-section">
                    {exploreItems.map((item, idx) => (
                      <div key={idx} className="dropdown-item" onClick={() => navigate(item.path)}>
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="dropdown-divider" />
                  <div className="dropdown-categories">
                    {exploreCategories.map((cat, idx) => (
                      <div key={idx} className="category-item" onClick={() => navigate(cat.path)}>
                        {cat.label}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div 
            className="nav-item-wrapper"
            onMouseEnter={() => handleMouseEnter('hire')}
            onMouseLeave={handleMouseLeave}
          >
            <button className="nav-item">
              Hire Talent <ChevronDown size={16} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'hire' && (
                <motion.div
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {hireTalentItems.map((item, idx) => (
                    <div key={idx} className="dropdown-item-large" onClick={() => navigate(item.path)}>
                      {item.icon}
                      <div>
                        <div className="item-label">{item.label}</div>
                        <div className="item-subtitle">{item.subtitle}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="nav-item-wrapper">
            <button className="nav-item" onClick={() => navigate('/get-hired')}>
              Get Hired <ChevronDown size={16} />
            </button>
          </div>

          <div 
            className="nav-item-wrapper"
            onMouseEnter={() => handleMouseEnter('community')}
            onMouseLeave={handleMouseLeave}
          >
            <button className="nav-item">
              Community <ChevronDown size={16} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'community' && (
                <motion.div
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {communityItems.map((item, idx) => (
                    <div key={idx} className="dropdown-item-large" onClick={() => navigate(item.path)}>
                      {item.icon}
                      <div>
                        <div className="item-label">{item.label}</div>
                        <div className="item-subtitle">{item.subtitle}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="navbar-right">
          {isAuthenticated ? (
            <>
              <motion.button
                className="btn-upgrade-pro"
                onClick={() => navigate('/pro')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Upgrade to Pro
              </motion.button>
              
              <motion.button
                className="btn-create"
                onClick={() => navigate('/create')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus size={18} />
                Create New
              </motion.button>

              <div className="nav-item-wrapper">
                <motion.button
                  className="icon-btn"
                  onClick={() => setShowMessagesDropdown(!showMessagesDropdown)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageCircle size={20} />
                </motion.button>
                <AnimatePresence>
                  {showMessagesDropdown && (
                    <motion.div
                      className="dropdown-menu messages-dropdown"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="messages-header">
                        <h3>Your Messages</h3>
                      </div>
                      <div className="messages-empty">
                        <p>You have no messages</p>
                      </div>
                      <motion.button
                        className="view-all-btn"
                        onClick={() => {
                          setShowMessagesDropdown(false);
                          navigate('/messages');
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        View All Messages
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="nav-item-wrapper">
                <motion.button
                  className="icon-btn notification-btn"
                  onClick={() => setShowNotificationsDropdown(!showNotificationsDropdown)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="notification-badge">{unreadCount}</span>
                  )}
                </motion.button>
                <AnimatePresence>
                  {showNotificationsDropdown && (
                    <motion.div
                      className="dropdown-menu notifications-dropdown"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="messages-header">
                        <h3>Notifications</h3>
                      </div>
                      <div className="messages-empty">
                        <p>You have no notifications</p>
                      </div>
                      <motion.button
                        className="view-all-btn"
                        onClick={() => {
                          setShowNotificationsDropdown(false);
                          navigate('/notifications');
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        View All Notifications
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div 
                className="nav-item-wrapper"
                onMouseEnter={() => handleMouseEnter('profile')}
                onMouseLeave={handleMouseLeave}
              >
                <button className="profile-btn">
                  <div className="profile-avatar">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </button>
                <AnimatePresence>
                  {activeDropdown === 'profile' && (
                    <motion.div
                      className="dropdown-menu profile-dropdown"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="dropdown-item" onClick={() => navigate('/profile')}>
                        <UserIcon size={18} />
                        <span>My Profile</span>
                      </div>
                      <div className="dropdown-divider" />
                      <div className="dropdown-item logout-item" onClick={handleLogout}>
                        <LogOut size={18} />
                        <span>Log Out</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <motion.button
                className="btn-upgrade-pro"
                onClick={() => navigate('/pro')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Upgrade to Pro
              </motion.button>
              <motion.button
                className="btn-signup"
                onClick={() => navigate('/signup')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign up
              </motion.button>
              <motion.button
                className="btn-login"
                onClick={() => navigate('/login')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Log In
              </motion.button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
