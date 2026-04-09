import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import HomePage from './pages/HomePage';
import ShotsPage from './pages/ShotsPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import DesignersPage from './pages/DesignersPage';
import ServicesPage from './pages/ServicesPage';
import GenericPage from './pages/GenericPage';
import ProPage from './pages/ProPage';
import CreatePage from './pages/CreatePage';
import MessagesPage from './pages/MessagesPage';
import NotificationsPage from './pages/NotificationsPage';
import BlogPage from './pages/BlogPage';
import PlayoffsPage from './pages/PlayoffsPage';
import GetHiredPage from './pages/GetHiredPage';
import HelpCenterPage from './pages/HelpCenterPage';
import ProjectBriefPage from './pages/ProjectBriefPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shots" element={<ShotsPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/pro" element={<ProPage />} />
          <Route path="/designers" element={<DesignersPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/project-brief" element={<ProjectBriefPage />} />
          <Route path="/get-hired" element={<GetHiredPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/playoffs" element={<PlayoffsPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
