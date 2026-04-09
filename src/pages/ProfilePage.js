import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin, Link as LinkIcon, Mail, Briefcase, Edit2, Save, X, Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('shots');
  
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    username: user?.email?.split('@')[0] || 'johndoe',
    bio: 'Product Designer crafting beautiful digital experiences',
    location: 'Mumbai, India',
    website: 'www.portfolio.com',
    email: user?.email || 'john@example.com',
    specialty: 'Product Design',
    skills: ['UI Design', 'UX Research', 'Figma', 'Prototyping', 'Design Systems'],
    experience: '5+ years',
    availability: 'Available for freelance'
  });

  const [editData, setEditData] = useState(profileData);

  const stats = {
    shots: 156,
    followers: '12.5k',
    following: 234,
    likes: '45.2k'
  };

  const userShots = [
    { id: 1, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop', likes: 234, views: '5.2k' },
    { id: 2, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', likes: 189, views: '4.1k' },
    { id: 3, image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop', likes: 312, views: '6.8k' },
    { id: 4, image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop', likes: 156, views: '3.5k' },
    { id: 5, image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop', likes: 278, views: '5.9k' },
    { id: 6, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop', likes: 201, views: '4.6k' }
  ];

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const addSkill = () => {
    const newSkill = prompt('Enter new skill:');
    if (newSkill && newSkill.trim()) {
      setEditData({ ...editData, skills: [...editData.skills, newSkill.trim()] });
    }
  };

  const removeSkill = (skillToRemove) => {
    setEditData({ ...editData, skills: editData.skills.filter(skill => skill !== skillToRemove) });
  };

  return (
    <div className="profile-page">
      <Navbar />
      
      <div className="profile-container">
        <div className="profile-header-section">
          <div className="profile-cover">
            <div className="cover-gradient"></div>
          </div>
          
          <div className="profile-info-wrapper">
            <div className="profile-avatar-section">
              <div className="profile-avatar-large">
                {profileData.name.charAt(0).toUpperCase()}
                <button className="avatar-edit-btn">
                  <Camera size={16} />
                </button>
              </div>
            </div>

            <div className="profile-main-info">
              <div className="profile-name-section">
                {isEditing ? (
                  <input
                    type="text"
                    className="edit-input name-input"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  />
                ) : (
                  <h1 className="profile-name">{profileData.name}</h1>
                )}
                <p className="profile-username">@{profileData.username}</p>
              </div>

              {!isEditing ? (
                <motion.button
                  className="edit-profile-btn"
                  onClick={() => setIsEditing(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Edit2 size={16} />
                  Edit Profile
                </motion.button>
              ) : (
                <div className="edit-actions">
                  <motion.button
                    className="save-btn"
                    onClick={handleSave}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Save size={16} />
                    Save
                  </motion.button>
                  <motion.button
                    className="cancel-btn"
                    onClick={handleCancel}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <X size={16} />
                    Cancel
                  </motion.button>
                </div>
              )}
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-value">{stats.shots}</div>
              <div className="stat-label">Shots</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.followers}</div>
              <div className="stat-label">Followers</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.following}</div>
              <div className="stat-label">Following</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.likes}</div>
              <div className="stat-label">Likes</div>
            </div>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-sidebar">
            <div className="sidebar-section">
              <h3 className="sidebar-title">About</h3>
              {isEditing ? (
                <textarea
                  className="edit-textarea"
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                />
              ) : (
                <p className="profile-bio">{profileData.bio}</p>
              )}
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-title">Details</h3>
              <div className="detail-items">
                <div className="detail-item">
                  <MapPin size={16} />
                  {isEditing ? (
                    <input
                      type="text"
                      className="edit-input-small"
                      value={editData.location}
                      onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                    />
                  ) : (
                    <span>{profileData.location}</span>
                  )}
                </div>
                <div className="detail-item">
                  <LinkIcon size={16} />
                  {isEditing ? (
                    <input
                      type="text"
                      className="edit-input-small"
                      value={editData.website}
                      onChange={(e) => setEditData({ ...editData, website: e.target.value })}
                    />
                  ) : (
                    <a href={`https://${profileData.website}`} target="_blank" rel="noopener noreferrer">
                      {profileData.website}
                    </a>
                  )}
                </div>
                <div className="detail-item">
                  <Mail size={16} />
                  <span>{profileData.email}</span>
                </div>
                <div className="detail-item">
                  <Briefcase size={16} />
                  {isEditing ? (
                    <input
                      type="text"
                      className="edit-input-small"
                      value={editData.specialty}
                      onChange={(e) => setEditData({ ...editData, specialty: e.target.value })}
                    />
                  ) : (
                    <span>{profileData.specialty}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-title">Skills</h3>
              <div className="skills-list">
                {(isEditing ? editData.skills : profileData.skills).map((skill, idx) => (
                  <div key={idx} className="skill-tag">
                    {skill}
                    {isEditing && (
                      <button className="remove-skill-btn" onClick={() => removeSkill(skill)}>
                        <X size={12} />
                      </button>
                    )}
                  </div>
                ))}
                {isEditing && (
                  <button className="add-skill-btn" onClick={addSkill}>
                    <Plus size={14} />
                    Add Skill
                  </button>
                )}
              </div>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-title">Experience</h3>
              {isEditing ? (
                <input
                  type="text"
                  className="edit-input-small"
                  value={editData.experience}
                  onChange={(e) => setEditData({ ...editData, experience: e.target.value })}
                />
              ) : (
                <p className="experience-text">{profileData.experience}</p>
              )}
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-title">Availability</h3>
              {isEditing ? (
                <select
                  className="edit-select"
                  value={editData.availability}
                  onChange={(e) => setEditData({ ...editData, availability: e.target.value })}
                >
                  <option>Available for freelance</option>
                  <option>Available for full-time</option>
                  <option>Not available</option>
                  <option>Open to opportunities</option>
                </select>
              ) : (
                <p className="availability-text">{profileData.availability}</p>
              )}
            </div>
          </div>

          <div className="profile-main-content">
            <div className="content-tabs">
              <button
                className={`tab-btn ${activeTab === 'shots' ? 'active' : ''}`}
                onClick={() => setActiveTab('shots')}
              >
                Shots
              </button>
              <button
                className={`tab-btn ${activeTab === 'collections' ? 'active' : ''}`}
                onClick={() => setActiveTab('collections')}
              >
                Collections
              </button>
              <button
                className={`tab-btn ${activeTab === 'liked' ? 'active' : ''}`}
                onClick={() => setActiveTab('liked')}
              >
                Liked Shots
              </button>
            </div>

            <div className="shots-grid">
              {userShots.map((shot, idx) => (
                <motion.div
                  key={shot.id}
                  className="shot-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -8 }}
                >
                  <div className="shot-image" style={{ backgroundImage: `url(${shot.image})` }}>
                    <div className="shot-overlay">
                      <div className="shot-stats-overlay">
                        <span>❤️ {shot.likes}</span>
                        <span>👁️ {shot.views}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
