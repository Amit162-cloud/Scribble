import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import './MessagesPage.css';

const MessagesPage = () => {
  const [filter, setFilter] = useState('All Messages');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const filterOptions = ['All Messages', 'Unread', 'Archived'];

  // Empty messages array - you can add messages here later
  const messages = [];

  return (
    <div className="messages-page">
      <Navbar />
      
      <div className="messages-container">
        <div className="messages-header-section">
          <h1 className="messages-title">Messages</h1>
        </div>

        <div className="messages-content">
          <div className="messages-sidebar">
            <div className="filter-dropdown-wrapper">
              <button 
                className="filter-dropdown-btn"
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              >
                {filter}
                <ChevronDown size={16} />
              </button>
              
              {showFilterDropdown && (
                <div className="filter-dropdown-menu">
                  {filterOptions.map((option) => (
                    <div
                      key={option}
                      className="filter-option"
                      onClick={() => {
                        setFilter(option);
                        setShowFilterDropdown(false);
                      }}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="messages-list">
              {messages.length === 0 ? (
                <div className="no-messages">
                  <p>There are no messages.</p>
                </div>
              ) : (
                messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className="message-item"
                    whileHover={{ backgroundColor: '#f8f7f9' }}
                  >
                    <div className="message-avatar">{message.avatar}</div>
                    <div className="message-info">
                      <div className="message-sender">{message.sender}</div>
                      <div className="message-preview">{message.preview}</div>
                    </div>
                    <div className="message-time">{message.time}</div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
