import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Image, Users, Briefcase } from 'lucide-react';
import Navbar from '../components/Navbar';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const popularTags = ['dashboard', 'landing page', 'e-commerce', 'logo', 'card', 'icons'];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shots?q=${searchQuery}`);
    }
  };

  return (
    <div className="home-page">
      <Navbar />
      
      <section className="hero-section">
        <div className="hero-container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Discover the<br />World's Top Designers
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Explore work from the most talented and accomplished<br />
              designers ready to take on your next project.
            </motion.p>

            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.button
                className="hero-btn primary"
                onClick={() => navigate('/shots')}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image size={18} />
                Shots
              </motion.button>
              <motion.button
                className="hero-btn secondary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Users size={18} />
                Designers
              </motion.button>
              <motion.button
                className="hero-btn secondary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Briefcase size={18} />
                Services
              </motion.button>
            </motion.div>

            <motion.form 
              className="hero-search"
              onSubmit={handleSearch}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="What type of design are you interested in?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <motion.button
                type="submit"
                className="search-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search size={18} />
              </motion.button>
            </motion.form>

            <motion.div 
              className="popular-tags"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="tags-label">Popular:</span>
              {popularTags.map((tag, idx) => (
                <motion.button
                  key={tag}
                  className="tag"
                  onClick={() => navigate(`/shots?q=${tag}`)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 + idx * 0.1 }}
                  whileHover={{ scale: 1.1, backgroundColor: '#ea4c89', color: '#fff' }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tag}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.div 
              className="featured-card"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="card-gradient">
                <div className="card-content">
                  <div className="card-badge">NEW</div>
                  <h3 className="card-title">The way it's<br />meant to sound</h3>
                  <p className="card-text">Experience premium audio quality with our latest smart speaker collection</p>
                  <div className="card-buttons">
                    <button className="card-btn dark">Get the iPhone</button>
                    <button className="card-btn light">Shop</button>
                  </div>
                  <motion.div 
                    className="speaker-image"
                    animate={{ 
                      y: [0, -10, 0],
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="speaker">
                      <div className="speaker-top"></div>
                      <div className="speaker-body">
                        <div className="speaker-mesh"></div>
                        <div className="speaker-dots">
                          <div className="dot"></div>
                          <div className="dot"></div>
                          <div className="dot"></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
              <div className="card-author">
                <div className="author-avatar">LS</div>
                <span>Leandro Sosa</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <motion.section 
        className="cta-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="cta-container">
          <div className="cta-badge">NEW</div>
          <h2 className="cta-title">Start a Project Brief</h2>
          <p className="cta-text">Tell us what you need and instantly connect with world-class talent ready to work on your project.</p>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;
