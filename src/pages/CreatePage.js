import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import './CreatePage.css';

const CreatePage = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'video/mp4'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a valid image (PNG, JPG, GIF) or video (MP4) file');
      return;
    }

    // Validate file size (10MB for images, 20MB for videos)
    const maxSize = file.type.startsWith('video/') ? 20 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxSize) {
      alert(`File size must be less than ${file.type.startsWith('video/') ? '20MB' : '10MB'}`);
      return;
    }

    setUploadedFile(file);

    // Create preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSaveDraft = () => {
    // Save draft logic here
    alert('Draft saved!');
  };

  const handleContinue = () => {
    if (!uploadedFile) {
      alert('Please upload a file first');
      return;
    }
    // Continue to next step
    alert('Continuing to next step...');
  };

  return (
    <div className="create-page">
      <Navbar />
      
      <div className="create-container">
        <div className="create-header">
          <h1 className="create-title">What have you been working on?</h1>
          <div className="create-actions">
            <motion.button
              className="btn-save-draft"
              onClick={handleSaveDraft}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Save as draft
            </motion.button>
            <motion.button
              className="btn-continue"
              onClick={handleContinue}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Continue
            </motion.button>
          </div>
        </div>

        <div className="upload-section">
          {!uploadedFile ? (
            <motion.div
              className={`upload-area ${dragActive ? 'drag-active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="upload-icon">
                <ImageIcon size={64} />
              </div>
              
              <div className="upload-text">
                <p className="upload-main-text">
                  Drag and drop an image, or{' '}
                  <button className="browse-btn" onClick={handleBrowseClick}>
                    Browse
                  </button>
                </p>
                <p className="upload-sub-text">
                  Minimum 1600px width recommended. Max 10MB each (20MB for videos)
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                className="file-input"
                accept="image/png,image/jpeg,image/jpg,image/gif,video/mp4"
                onChange={handleChange}
              />

              <div className="upload-info">
                <div className="info-columns">
                  <div className="info-column">
                    <ul className="info-list">
                      <li>High resolution images (png, jpg, gif)</li>
                      <li>Animated gifs</li>
                    </ul>
                  </div>
                  <div className="info-column">
                    <ul className="info-list">
                      <li>Videos (mp4)</li>
                      <li>Only upload media you own the rights to</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              className="preview-area"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <button className="remove-file-btn" onClick={handleRemoveFile}>
                <X size={20} />
              </button>
              
              {uploadedFile.type.startsWith('video/') ? (
                <video className="preview-media" controls>
                  <source src={previewUrl} type={uploadedFile.type} />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img className="preview-media" src={previewUrl} alt="Preview" />
              )}
              
              <div className="file-info">
                <p className="file-name">{uploadedFile.name}</p>
                <p className="file-size">
                  {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
