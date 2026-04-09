import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Clock, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import './PlayoffsPage.css';

const PlayoffsPage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Active', 'Upcoming', 'Completed'];

  const playoffs = [
    {
      id: 1,
      title: 'Mobile App Icon Design Challenge',
      description: 'Design a unique and memorable app icon that stands out on any device screen.',
      status: 'Active',
      prize: '₹40,000',
      participants: 234,
      deadline: '5 days left',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
      category: 'Mobile Design'
    },
    {
      id: 2,
      title: 'E-commerce Landing Page Redesign',
      description: 'Create a modern, conversion-focused landing page for an online fashion store.',
      status: 'Active',
      prize: '₹60,000',
      participants: 189,
      deadline: '8 days left',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
      category: 'Web Design'
    },
    {
      id: 3,
      title: 'Logo Design for Tech Startup',
      description: 'Design a clean, professional logo for an AI-powered productivity tool.',
      status: 'Active',
      prize: '₹50,000',
      participants: 312,
      deadline: '3 days left',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=500&fit=crop',
      category: 'Branding'
    },
    {
      id: 4,
      title: 'Animated Loading Screen',
      description: 'Create an engaging loading animation that keeps users entertained while they wait.',
      status: 'Upcoming',
      prize: '₹35,000',
      participants: 0,
      deadline: 'Starts in 2 days',
      image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&h=500&fit=crop',
      category: 'Animation'
    },
    {
      id: 5,
      title: 'Social Media Post Template Pack',
      description: 'Design a cohesive set of Instagram post templates for lifestyle brands.',
      status: 'Active',
      prize: '₹45,000',
      participants: 167,
      deadline: '10 days left',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop',
      category: 'Social Media'
    },
    {
      id: 6,
      title: 'Dashboard UI Design Challenge',
      description: 'Create an intuitive analytics dashboard with data visualization components.',
      status: 'Upcoming',
      prize: '₹65,000',
      participants: 0,
      deadline: 'Starts in 5 days',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
      category: 'UI Design'
    },
    {
      id: 7,
      title: 'Character Illustration Series',
      description: 'Design a set of 3 unique characters for a mobile game with fantasy theme.',
      status: 'Completed',
      prize: '₹55,000',
      participants: 421,
      deadline: 'Ended',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop',
      category: 'Illustration'
    },
    {
      id: 8,
      title: 'Typography Poster Design',
      description: 'Create a bold typographic poster promoting creativity and innovation.',
      status: 'Active',
      prize: '₹38,000',
      participants: 278,
      deadline: '6 days left',
      image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800&h=500&fit=crop',
      category: 'Typography'
    }
  ];

  const filteredPlayoffs = filter === 'All' 
    ? playoffs 
    : playoffs.filter(playoff => playoff.status === filter);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return '#10b981';
      case 'Upcoming': return '#f59e0b';
      case 'Completed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  return (
    <div className="playoffs-page">
      <Navbar />
      
      <div className="playoffs-container">
        <div className="playoffs-header">
          <Trophy size={48} className="playoffs-icon" />
          <h1 className="playoffs-title">Playoffs</h1>
          <p className="playoffs-subtitle">Join creative challenges, showcase your skills, and win prizes</p>
        </div>

        <div className="playoffs-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`playoffs-filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="playoffs-grid">
          {filteredPlayoffs.map((playoff, idx) => (
            <motion.div
              key={playoff.id}
              className="playoff-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="playoff-image" style={{ backgroundImage: `url(${playoff.image})` }}>
                <div 
                  className="playoff-status-badge" 
                  style={{ backgroundColor: getStatusColor(playoff.status) }}
                >
                  {playoff.status}
                </div>
                <div className="playoff-prize-badge">
                  <Trophy size={16} />
                  {playoff.prize}
                </div>
              </div>
              <div className="playoff-content">
                <div className="playoff-category">{playoff.category}</div>
                <h3 className="playoff-title-text">{playoff.title}</h3>
                <p className="playoff-description">{playoff.description}</p>
                <div className="playoff-meta">
                  <div className="playoff-meta-item">
                    <Users size={16} />
                    <span>{playoff.participants} participants</span>
                  </div>
                  <div className="playoff-meta-item">
                    <Clock size={16} />
                    <span>{playoff.deadline}</span>
                  </div>
                </div>
                <motion.button
                  className="join-playoff-btn"
                  whileHover={{ gap: '12px' }}
                  disabled={playoff.status === 'Completed'}
                >
                  {playoff.status === 'Completed' ? 'View Results' : 
                   playoff.status === 'Upcoming' ? 'Get Notified' : 'Join Challenge'}
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayoffsPage;
