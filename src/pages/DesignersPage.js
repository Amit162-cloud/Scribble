import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Heart, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import './DesignersPage.css';

const DesignersPage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Product Design', 'UI/UX', 'Branding', 'Illustration', 'Web Design'];

  const designers = [
    { id: 1, name: 'Priya Sharma', username: '@priyasharma', avatar: 'PS', location: 'Mumbai, India', specialty: 'Product Design', followers: '12.5k', shots: 234, isPro: true, color: '#ea4c89' },
    { id: 2, name: 'Rahul Verma', username: '@rahulv', avatar: 'RV', location: 'Bangalore, India', specialty: 'UI/UX Design', followers: '8.3k', shots: 156, isPro: true, color: '#3b82f6' },
    { id: 3, name: 'Ananya Gupta', username: '@ananyag', avatar: 'AG', location: 'Delhi, India', specialty: 'Branding', followers: '15.2k', shots: 312, isPro: true, color: '#8b5cf6' },
    { id: 4, name: 'Arjun Patel', username: '@arjunp', avatar: 'AP', location: 'Pune, India', specialty: 'Illustration', followers: '9.7k', shots: 189, isPro: true, color: '#f59e0b' },
    { id: 5, name: 'Sneha Reddy', username: '@snehareddy', avatar: 'SR', location: 'Hyderabad, India', specialty: 'Web Design', followers: '11.4k', shots: 267, isPro: true, color: '#10b981' },
    { id: 6, name: 'Vikram Singh', username: '@vikrams', avatar: 'VS', location: 'Jaipur, India', specialty: 'Product Design', followers: '7.8k', shots: 145, isPro: false, color: '#ec4899' },
    { id: 7, name: 'Neha Kapoor', username: '@nehak', avatar: 'NK', location: 'Chennai, India', specialty: 'UI/UX Design', followers: '13.6k', shots: 298, isPro: true, color: '#06b6d4' },
    { id: 8, name: 'Aditya Mehta', username: '@adityam', avatar: 'AM', location: 'Kolkata, India', specialty: 'Branding', followers: '10.2k', shots: 223, isPro: true, color: '#f97316' },
    { id: 9, name: 'Kavya Iyer', username: '@kavyai', avatar: 'KI', location: 'Kochi, India', specialty: 'Illustration', followers: '14.8k', shots: 276, isPro: true, color: '#a855f7' },
    { id: 10, name: 'Rohan Das', username: '@rohand', avatar: 'RD', location: 'Ahmedabad, India', specialty: 'Web Design', followers: '9.1k', shots: 198, isPro: true, color: '#14b8a6' }
  ];

  const filteredDesigners = filter === 'All' 
    ? designers 
    : designers.filter(d => d.specialty === filter);

  return (
    <div className="designers-page">
      <Navbar showSearch={true} />
      
      <div className="designers-container">
        <div className="page-header">
          <h1>Browse Designers</h1>
          <p>Find and connect with talented designers from around India</p>
        </div>

        <div className="designers-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="designers-grid">
          {filteredDesigners.map((designer, idx) => (
            <motion.div
              key={designer.id}
              className="designer-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="designer-header">
                <div className="designer-avatar" style={{ background: designer.color }}>
                  {designer.avatar}
                </div>
                {designer.isPro && <span className="pro-badge">PRO</span>}
              </div>
              
              <h3 className="designer-name">{designer.name}</h3>
              <p className="designer-username">{designer.username}</p>
              
              <div className="designer-info">
                <div className="info-item">
                  <MapPin size={14} />
                  <span>{designer.location}</span>
                </div>
                <div className="info-item">
                  <Briefcase size={14} />
                  <span>{designer.specialty}</span>
                </div>
              </div>

              <div className="designer-stats">
                <div className="stat">
                  <div className="stat-value">{designer.followers}</div>
                  <div className="stat-label">Followers</div>
                </div>
                <div className="stat">
                  <div className="stat-value">{designer.shots}</div>
                  <div className="stat-label">Shots</div>
                </div>
              </div>

              <motion.button
                className="follow-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart size={16} />
                Follow
              </motion.button>

              <motion.button
                className="message-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle size={16} />
                Message
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesignersPage;
