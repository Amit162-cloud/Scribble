import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, DollarSign, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import './GetHiredPage.css';

const GetHiredPage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full-time', 'Part-time', 'Freelance', 'Remote'];

  const jobs = [
    {
      id: 1,
      title: 'Senior UI/UX Designer',
      company: 'TechCorp Solutions',
      location: 'Mumbai, India',
      type: 'Full-time',
      salary: '₹12-18 LPA',
      description: 'We are looking for a talented UI/UX designer to join our product team and create amazing user experiences.',
      tags: ['UI Design', 'UX Research', 'Figma', 'Prototyping'],
      posted: '2 days ago',
      logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=200&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Product Designer',
      company: 'StartupHub',
      location: 'Bangalore, India',
      type: 'Full-time',
      salary: '₹15-22 LPA',
      description: 'Join our fast-growing startup and help shape the future of digital products with innovative design solutions.',
      tags: ['Product Design', 'Design Systems', 'User Testing'],
      posted: '1 day ago',
      logo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=200&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Freelance Graphic Designer',
      company: 'Creative Agency',
      location: 'Remote',
      type: 'Freelance',
      salary: '₹50-80k/project',
      description: 'Looking for creative graphic designers to work on exciting branding and marketing projects for global clients.',
      tags: ['Branding', 'Illustration', 'Adobe Suite'],
      posted: '3 days ago',
      logo: 'https://images.unsplash.com/photo-1558403194-611308249627?w=200&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Motion Graphics Designer',
      company: 'MediaWorks Studio',
      location: 'Delhi, India',
      type: 'Full-time',
      salary: '₹10-15 LPA',
      description: 'Create stunning motion graphics and animations for advertising campaigns, social media, and video content.',
      tags: ['After Effects', 'Animation', 'Video Editing'],
      posted: '5 days ago',
      logo: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=200&h=200&fit=crop'
    },
    {
      id: 5,
      title: 'Web Designer',
      company: 'Digital Innovations',
      location: 'Pune, India',
      type: 'Part-time',
      salary: '₹6-9 LPA',
      description: 'Design beautiful and responsive websites that deliver exceptional user experiences across all devices.',
      tags: ['Web Design', 'HTML/CSS', 'Responsive Design'],
      posted: '1 week ago',
      logo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop'
    },
    {
      id: 6,
      title: 'Brand Identity Designer',
      company: 'BrandCraft',
      location: 'Remote',
      type: 'Freelance',
      salary: '₹60-100k/project',
      description: 'Help businesses establish their visual identity through logo design, brand guidelines, and marketing materials.',
      tags: ['Branding', 'Logo Design', 'Typography'],
      posted: '4 days ago',
      logo: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=200&h=200&fit=crop'
    },
    {
      id: 7,
      title: 'Mobile App Designer',
      company: 'AppVentures',
      location: 'Hyderabad, India',
      type: 'Full-time',
      salary: '₹14-20 LPA',
      description: 'Design intuitive mobile applications for iOS and Android platforms with focus on user engagement.',
      tags: ['Mobile Design', 'iOS', 'Android', 'Sketch'],
      posted: '2 days ago',
      logo: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&h=200&fit=crop'
    },
    {
      id: 8,
      title: 'Illustration Designer',
      company: 'Creative Minds',
      location: 'Remote',
      type: 'Part-time',
      salary: '₹40-60k/month',
      description: 'Create unique illustrations for digital products, marketing campaigns, and editorial content.',
      tags: ['Illustration', 'Digital Art', 'Procreate'],
      posted: '6 days ago',
      logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop'
    }
  ];

  const filteredJobs = filter === 'All' 
    ? jobs 
    : jobs.filter(job => job.type === filter || (filter === 'Remote' && job.location === 'Remote'));

  return (
    <div className="get-hired-page">
      <Navbar />
      
      <div className="get-hired-container">
        <div className="get-hired-header">
          <Briefcase size={48} className="get-hired-icon" />
          <h1 className="get-hired-title">Get Hired</h1>
          <p className="get-hired-subtitle">Discover amazing design opportunities and take your career to the next level</p>
        </div>

        <div className="get-hired-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`get-hired-filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="jobs-grid">
          {filteredJobs.map((job, idx) => (
            <motion.div
              key={job.id}
              className="job-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="job-header">
                <div className="company-logo" style={{ backgroundImage: `url(${job.logo})` }} />
                <div className="job-header-info">
                  <h3 className="job-title">{job.title}</h3>
                  <div className="company-name">{job.company}</div>
                  <div className="job-location">
                    <MapPin size={14} />
                    {job.location}
                  </div>
                </div>
              </div>

              <div className="job-tags">
                <span className="job-tag type-tag">{job.type}</span>
                {job.tags.map((tag, idx) => (
                  <span key={idx} className="job-tag">{tag}</span>
                ))}
              </div>

              <p className="job-description">{job.description}</p>

              <div className="job-footer">
                <div className="job-salary">
                  <DollarSign size={18} />
                  {job.salary}
                </div>
                <div className="job-posted">
                  <Clock size={14} />
                  {job.posted}
                </div>
              </div>

              <motion.button
                className="apply-btn"
                whileHover={{ gap: '12px' }}
                whileTap={{ scale: 0.98 }}
              >
                Apply Now
                <ArrowRight size={16} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GetHiredPage;
