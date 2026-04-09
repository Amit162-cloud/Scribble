import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Upload } from 'lucide-react';
import Navbar from '../components/Navbar';
import './ProjectBriefPage.css';

const ProjectBriefPage = () => {
  const [formData, setFormData] = useState({
    projectName: '',
    projectType: '',
    description: '',
    budget: '',
    timeline: '',
    requirements: ''
  });

  const [selectedBudget, setSelectedBudget] = useState('');
  const [selectedTimeline, setSelectedTimeline] = useState('');

  const budgetOptions = [
    { id: 'small', title: 'Small Project', range: '₹25,000 - ₹75,000' },
    { id: 'medium', title: 'Medium Project', range: '₹75,000 - ₹2,00,000' },
    { id: 'large', title: 'Large Project', range: '₹2,00,000 - ₹5,00,000' },
    { id: 'enterprise', title: 'Enterprise', range: '₹5,00,000+' }
  ];

  const timelineOptions = [
    'Less than 1 month',
    '1-3 months',
    '3-6 months',
    '6+ months'
  ];

  const projectTypes = [
    'Logo Design',
    'Brand Identity',
    'Web Design',
    'Mobile App Design',
    'UI/UX Design',
    'Illustration',
    'Motion Graphics',
    'Product Design',
    'Other'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', { ...formData, budget: selectedBudget, timeline: selectedTimeline });
    // Handle form submission
  };

  return (
    <div className="project-brief-page">
      <Navbar />
      
      <div className="project-brief-container">
        <div className="brief-header">
          <Briefcase size={48} className="brief-icon" />
          <h1 className="brief-title">Start a Project Brief</h1>
          <p className="brief-subtitle">
            Tell us about your project and get matched with the perfect designers
          </p>
        </div>

        <motion.form
          className="brief-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="form-section">
            <label className="form-label">Project Name</label>
            <p className="form-description">Give your project a clear, descriptive name</p>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Modern E-commerce Website Redesign"
              value={formData.projectName}
              onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
              required
            />
          </div>

          <div className="form-section">
            <label className="form-label">Project Type</label>
            <p className="form-description">What type of design work do you need?</p>
            <select
              className="form-select"
              value={formData.projectType}
              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              required
            >
              <option value="">Select project type</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="form-section">
            <label className="form-label">Project Description</label>
            <p className="form-description">Describe your project goals, target audience, and vision</p>
            <textarea
              className="form-textarea"
              placeholder="Tell us about your project..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div className="form-section">
            <label className="form-label">Budget Range</label>
            <p className="form-description">Select your estimated budget for this project</p>
            <div className="budget-options">
              {budgetOptions.map((option) => (
                <div
                  key={option.id}
                  className={`budget-option ${selectedBudget === option.id ? 'selected' : ''}`}
                  onClick={() => setSelectedBudget(option.id)}
                >
                  <div className="budget-option-title">{option.title}</div>
                  <div className="budget-option-range">{option.range}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-section">
            <label className="form-label">Timeline</label>
            <p className="form-description">When do you need this project completed?</p>
            <div className="timeline-options">
              {timelineOptions.map((option) => (
                <div
                  key={option}
                  className={`timeline-option ${selectedTimeline === option ? 'selected' : ''}`}
                  onClick={() => setSelectedTimeline(option)}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>

          <div className="form-section">
            <label className="form-label">Additional Requirements</label>
            <p className="form-description">Any specific requirements, preferences, or constraints?</p>
            <textarea
              className="form-textarea"
              placeholder="e.g., Must follow brand guidelines, need source files, prefer specific design style..."
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
            />
          </div>

          <div className="form-section">
            <label className="form-label">Attachments (Optional)</label>
            <p className="form-description">Upload any reference files, brand assets, or inspiration</p>
            <div className="file-upload-area">
              <Upload size={32} className="upload-icon" />
              <div className="upload-text">Click to upload or drag and drop</div>
              <div className="upload-hint">PDF, PNG, JPG up to 10MB</div>
            </div>
          </div>

          <div className="form-actions">
            <motion.button
              type="button"
              className="btn-save-draft"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Save as Draft
            </motion.button>
            <motion.button
              type="submit"
              className="btn-submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Submit Project Brief
            </motion.button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default ProjectBriefPage;
