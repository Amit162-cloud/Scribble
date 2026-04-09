import { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Code, Smartphone, Video, Package, Zap, Pen, Layout, Star, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import './ServicesPage.css';

const ServicesPage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Design', 'Development', 'Marketing', 'Video'];

  const services = [
    { id: 1, icon: <Palette size={32} />, title: 'Logo Design', description: 'Professional logo design for your brand identity', price: 'From ₹25,000', color: '#ea4c89', providers: 234, rating: 4.9, category: 'Design' },
    { id: 2, icon: <Code size={32} />, title: 'Web Development', description: 'Custom responsive website development', price: 'From ₹1,20,000', color: '#3b82f6', providers: 189, rating: 4.8, category: 'Development' },
    { id: 3, icon: <Smartphone size={32} />, title: 'Mobile App Design', description: 'iOS and Android app UI/UX design', price: 'From ₹80,000', color: '#8b5cf6', providers: 156, rating: 4.9, category: 'Design' },
    { id: 4, icon: <Video size={32} />, title: 'Motion Graphics', description: 'Animated videos and motion graphics', price: 'From ₹50,000', color: '#f59e0b', providers: 123, rating: 4.7, category: 'Video' },
    { id: 5, icon: <Package size={32} />, title: 'Brand Identity', description: 'Complete branding package with guidelines', price: 'From ₹1,60,000', color: '#10b981', providers: 98, rating: 4.9, category: 'Design' },
    { id: 6, icon: <Zap size={32} />, title: 'UI/UX Design', description: 'User interface and experience design', price: 'From ₹65,000', color: '#ec4899', providers: 267, rating: 4.8, category: 'Design' },
    { id: 7, icon: <Pen size={32} />, title: 'Illustration', description: 'Custom illustrations for digital and print', price: 'From ₹30,000', color: '#f97316', providers: 145, rating: 4.8, category: 'Design' },
    { id: 8, icon: <Layout size={32} />, title: 'Landing Page Design', description: 'High-converting landing page design', price: 'From ₹40,000', color: '#06b6d4', providers: 198, rating: 4.7, category: 'Marketing' }
  ];

  const filteredServices = filter === 'All' 
    ? services 
    : services.filter(s => s.category === filter);

  return (
    <div className="services-page">
      <Navbar showSearch={true} />
      
      <div className="services-container">
        <div className="page-header">
          <h1>Explore Services</h1>
          <p>Hire quickly with pre-packaged design and development services</p>
        </div>

        <div className="services-filters">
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

        <div className="services-grid">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="service-icon" style={{ background: service.color }}>
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <div className="service-rating">
                <Star size={16} fill="#f59e0b" color="#f59e0b" />
                <span className="rating-value">{service.rating}</span>
                <span className="rating-count">({service.providers})</span>
              </div>

              <div className="service-footer">
                <div className="service-price">{service.price}</div>
                <div className="service-providers">{service.providers} providers</div>
              </div>
              
              <motion.button
                className="service-btn"
                whileHover={{ gap: '12px' }}
                whileTap={{ scale: 0.95 }}
              >
                Browse Services
                <ArrowRight size={16} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
