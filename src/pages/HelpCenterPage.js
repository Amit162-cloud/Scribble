import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Search, BookOpen, CreditCard, Shield, Settings, Users, MessageCircle, ChevronDown, Mail } from 'lucide-react';
import Navbar from '../components/Navbar';
import './HelpCenterPage.css';

const HelpCenterPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const categories = [
    {
      icon: <BookOpen size={28} />,
      title: 'Getting Started',
      description: 'Learn the basics of using Scribble and setting up your profile'
    },
    {
      icon: <CreditCard size={28} />,
      title: 'Billing & Plans',
      description: 'Manage subscriptions, payments, and upgrade options'
    },
    {
      icon: <Shield size={28} />,
      title: 'Privacy & Security',
      description: 'Understand how we protect your data and account'
    },
    {
      icon: <Settings size={28} />,
      title: 'Account Settings',
      description: 'Customize your profile and manage preferences'
    },
    {
      icon: <Users size={28} />,
      title: 'Community Guidelines',
      description: 'Learn about our community standards and best practices'
    },
    {
      icon: <MessageCircle size={28} />,
      title: 'Support',
      description: 'Get help from our support team and resources'
    }
  ];

  const faqs = [
    {
      question: 'How do I create an account on Scribble?',
      answer: 'Click the "Sign up" button in the top right corner, fill in your details including name, email, and password. You can also sign up using your Google or social media accounts for faster registration.'
    },
    {
      question: 'What are the benefits of upgrading to Pro?',
      answer: 'Pro members get unlimited uploads, advanced analytics, priority support, custom portfolio themes, removal of Scribble branding, and access to exclusive design resources and challenges.'
    },
    {
      question: 'How do I upload my design work?',
      answer: 'After logging in, click the "+ Create New" button in the navigation bar. You can drag and drop your images or videos, add a title, description, and tags. Supported formats include JPG, PNG, GIF, and MP4.'
    },
    {
      question: 'Can I delete or edit my uploaded shots?',
      answer: 'Yes, you can edit or delete your shots anytime. Go to your profile, click on the shot you want to modify, and select the edit or delete option from the menu.'
    },
    {
      question: 'How does the Playoffs feature work?',
      answer: 'Playoffs are creative challenges where designers compete by submitting their work. Each challenge has specific requirements, deadlines, and prizes. Winners are selected based on creativity, execution, and community votes.'
    },
    {
      question: 'How can I get hired through Scribble?',
      answer: 'Build a strong portfolio by uploading your best work, keep your profile updated with your skills and experience, engage with the community, and browse the "Get Hired" section for job opportunities that match your expertise.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), debit cards, UPI, net banking, and digital wallets. All payments are processed securely through encrypted channels.'
    },
    {
      question: 'How do I cancel my Pro subscription?',
      answer: 'Go to Account Settings > Billing, and click "Cancel Subscription". Your Pro benefits will remain active until the end of your current billing period. You can reactivate anytime.'
    },
    {
      question: 'Is my work protected on Scribble?',
      answer: 'Yes, you retain full ownership of your work. We recommend adding watermarks to your images. You can also adjust privacy settings to control who can view and download your designs.'
    },
    {
      question: 'How do I report inappropriate content?',
      answer: 'Click the three-dot menu on any shot or comment and select "Report". Our moderation team reviews all reports within 24 hours and takes appropriate action according to our community guidelines.'
    }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="help-center-page">
      <Navbar />
      
      <div className="help-center-container">
        <div className="help-center-header">
          <HelpCircle size={48} className="help-center-icon" />
          <h1 className="help-center-title">Help Center</h1>
          <p className="help-center-subtitle">
            Get quick answers and learn how to make the most of Scribble
          </p>
          
          <div className="help-search-box">
            <Search size={20} className="help-search-icon" />
            <input
              type="text"
              placeholder="Search for help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="help-categories">
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              className="help-category-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-title">{category.title}</h3>
              <p className="category-description">{category.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="faq-section">
          <h2 className="faq-section-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                className="faq-item"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <div className="faq-question" onClick={() => toggleFaq(idx)}>
                  <span className="faq-question-text">{faq.question}</span>
                  <ChevronDown 
                    size={24} 
                    className={`faq-icon ${openFaq === idx ? 'open' : ''}`}
                  />
                </div>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="contact-support"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="contact-support-title">Still need help?</h2>
          <p className="contact-support-text">
            Our support team is here to help you with any questions or issues you may have.
            We typically respond within 24 hours.
          </p>
          <div className="contact-buttons">
            <motion.button
              className="contact-btn primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={20} />
              Chat with Support
            </motion.button>
            <motion.button
              className="contact-btn secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={20} />
              Email Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HelpCenterPage;
