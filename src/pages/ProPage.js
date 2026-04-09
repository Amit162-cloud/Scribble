import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Crown, Star, TrendingUp, Users, Shield, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './ProPage.css';

const ProPage = () => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('yearly');

  const plans = [
    {
      name: 'Pro',
      icon: <Zap size={32} />,
      price: billingCycle === 'yearly' ? 8 : 12,
      period: billingCycle === 'yearly' ? '/month, billed yearly' : '/month',
      savings: billingCycle === 'yearly' ? 'Save $48/year' : null,
      popular: true,
      features: [
        'Unlimited uploads',
        'Unlimited projects',
        'Advanced analytics',
        'Priority support',
        'Custom profile URL',
        'Remove Scribble branding',
        'Video uploads up to 1 minute',
        'Boosted shots in search'
      ]
    },
    {
      name: 'Pro Business',
      icon: <Crown size={32} />,
      price: billingCycle === 'yearly' ? 20 : 28,
      period: billingCycle === 'yearly' ? '/month, billed yearly' : '/month',
      savings: billingCycle === 'yearly' ? 'Save $96/year' : null,
      popular: false,
      features: [
        'Everything in Pro',
        'Team collaboration (up to 5 members)',
        'Advanced team analytics',
        'Hiring tools & job board access',
        'Client presentation mode',
        'White-label portfolios',
        'Video uploads up to 5 minutes',
        'Premium support & onboarding'
      ]
    }
  ];

  const benefits = [
    {
      icon: <TrendingUp size={24} />,
      title: 'Get Discovered',
      description: 'Boost your visibility with featured placement and priority in search results'
    },
    {
      icon: <Users size={24} />,
      title: 'Build Your Network',
      description: 'Connect with top designers and potential clients from around the world'
    },
    {
      icon: <Shield size={24} />,
      title: 'Professional Tools',
      description: 'Access advanced analytics, custom branding, and premium features'
    },
    {
      icon: <Sparkles size={24} />,
      title: 'Stand Out',
      description: 'Showcase your work with unlimited uploads and extended video support'
    }
  ];

  return (
    <div className="pro-page">
      <Navbar />
      
      <div className="pro-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-badge">
            <Star size={16} fill="#fbbf24" color="#fbbf24" />
            <span>Upgrade Your Creative Career</span>
          </div>
          <h1 className="hero-title">
            Go Pro and Get <span className="gradient-text">Discovered</span>
          </h1>
          <p className="hero-subtitle">
            Join thousands of designers who've taken their portfolio to the next level with Scribble Pro
          </p>
        </motion.div>
      </div>

      <div className="pro-container">
        <div className="billing-toggle">
          <button
            className={billingCycle === 'monthly' ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => setBillingCycle('monthly')}
          >
            Monthly
          </button>
          <button
            className={billingCycle === 'yearly' ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => setBillingCycle('yearly')}
          >
            Yearly
            <span className="savings-badge">Save 33%</span>
          </button>
        </div>

        <div className="plans-grid">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              className={`plan-card ${plan.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {plan.popular && (
                <div className="popular-badge">
                  <Star size={14} fill="#fff" color="#fff" />
                  Most Popular
                </div>
              )}
              
              <div className="plan-icon">{plan.icon}</div>
              <h3 className="plan-name">{plan.name}</h3>
              
              <div className="plan-pricing">
                <span className="plan-price">${plan.price}</span>
                <span className="plan-period">{plan.period}</span>
              </div>
              
              {plan.savings && (
                <div className="plan-savings">{plan.savings}</div>
              )}

              <motion.button
                className="plan-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started
              </motion.button>

              <div className="plan-features">
                {plan.features.map((feature, i) => (
                  <div key={i} className="feature-item">
                    <Check size={18} className="check-icon" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="benefits-section">
          <h2 className="section-title">Why Go Pro?</h2>
          <div className="benefits-grid">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                className="benefit-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              >
                <div className="benefit-icon">{benefit.icon}</div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="testimonials-section">
          <h2 className="section-title">Loved by Designers Worldwide</h2>
          <div className="testimonials-grid">
            <motion.div
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "Going Pro was the best decision for my design career. I've landed 3 clients in the first month!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">S</div>
                <div>
                  <div className="author-name">Sarah Chen</div>
                  <div className="author-role">UI/UX Designer</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "The analytics and boosted visibility have been game-changing. Totally worth the investment."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">M</div>
                <div>
                  <div className="author-name">Marcus Johnson</div>
                  <div className="author-role">Brand Designer</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "Pro Business has transformed how our team collaborates. The client presentation mode is incredible."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">E</div>
                <div>
                  <div className="author-name">Emily Rodriguez</div>
                  <div className="author-role">Creative Director</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="cta-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h2 className="cta-title">Ready to Level Up?</h2>
          <p className="cta-subtitle">Join over 10,000 designers who've upgraded to Pro</p>
          <motion.button
            className="cta-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Free Trial
          </motion.button>
          <p className="cta-note">14-day free trial • No credit card required • Cancel anytime</p>
        </motion.div>
      </div>
    </div>
  );
};

export default ProPage;
