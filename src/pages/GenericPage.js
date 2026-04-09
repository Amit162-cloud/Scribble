import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import './GenericPage.css';

const GenericPage = ({ title, subtitle, icon }) => {
  return (
    <div className="generic-page">
      <Navbar showSearch={true} />
      
      <div className="generic-container">
        <motion.div 
          className="generic-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="generic-icon">{icon}</div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <motion.button
            className="generic-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Coming Soon
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default GenericPage;
