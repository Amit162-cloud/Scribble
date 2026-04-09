import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, SlidersHorizontal, Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './ShotsPage.css';

const ShotsPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [filter, setFilter] = useState('All');
  const [likedShots, setLikedShots] = useState([]);
  const [savedShots, setSavedShots] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedTimeframe, setSelectedTimeframe] = useState('This Past Week');
  const [searchTag, setSearchTag] = useState('');

  useEffect(() => {
    if (categoryParam) {
      const categoryMap = {
        'product-design': 'Product Design',
        'web-design': 'Web Design',
        'animation': 'Animation',
        'branding': 'Branding',
        'illustration': 'Illustration',
        'mobile': 'Mobile',
        'typography': 'Typography',
        'print': 'Print'
      };
      setFilter(categoryMap[categoryParam] || 'All');
    }
  }, [categoryParam]);

  useEffect(() => {
    const filterParam = searchParams.get('filter');
    if (filterParam === 'popular') {
      setFilter('Popular');
    } else if (filterParam === 'new') {
      setFilter('New');
    }
  }, [searchParams]);

  const handleLike = (shotId) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    
    setLikedShots(prev => 
      prev.includes(shotId) 
        ? prev.filter(id => id !== shotId)
        : [...prev, shotId]
    );
  };

  const handleSave = (shotId) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    
    setSavedShots(prev => 
      prev.includes(shotId) 
        ? prev.filter(id => id !== shotId)
        : [...prev, shotId]
    );
  };

  const handleView = (shotId) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    
    console.log('Viewing shot:', shotId);
    // Navigate to shot detail page
  };

  const allShots = [
    // Product Design - 12 posts
    { id: 1, title: 'Dashboard Analytics', author: 'Layo', avatar: 'L', likes: 234, views: '8.2k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 2, title: 'Task Management App', author: 'Emote', avatar: 'E', likes: 312, views: '12.8k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 3, title: 'UI/UX Design System', author: 'Ronas IT', avatar: 'R', likes: 445, views: '15.3k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 4, title: 'Banking App Interface', author: 'FinTech Studio', avatar: 'F', likes: 289, views: '9.7k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 5, title: 'SaaS Dashboard', author: 'Product Labs', avatar: 'P', likes: 356, views: '11.2k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 6, title: 'CRM Dashboard', author: 'DataViz Pro', avatar: 'D', likes: 412, views: '14.5k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80', type: 'dashboard' },
    { id: 7, title: 'E-learning Platform', author: 'EduTech', avatar: 'E', likes: 298, views: '10.3k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 8, title: 'Healthcare Dashboard', author: 'MedUI', avatar: 'M', likes: 367, views: '12.9k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 9, title: 'Project Management Tool', author: 'TaskFlow', avatar: 'T', likes: 423, views: '15.1k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 10, title: 'Analytics Platform', author: 'DataHub', avatar: 'D', likes: 389, views: '13.6k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&sat=-100', type: 'dashboard' },
    { id: 11, title: 'Social Media Dashboard', author: 'SocialPro', avatar: 'S', likes: 456, views: '16.2k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 12, title: 'Crypto Wallet App', author: 'BlockChain UI', avatar: 'B', likes: 534, views: '18.7k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop', type: 'mobile' },
    
    // Web Design - 12 posts
    { id: 13, title: 'BOGO E-commerce', author: 'Creative Lab', avatar: 'C', likes: 198, views: '7.7k', isPro: false, category: 'Web Design', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop', type: 'ecommerce' },
    { id: 14, title: 'Portfolio Website', author: 'WebCraft', avatar: 'W', likes: 267, views: '8.9k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 15, title: 'Agency Landing Page', author: 'Digital Agency', avatar: 'D', likes: 423, views: '14.1k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 16, title: 'Restaurant Website', author: 'Food Design', avatar: 'F', likes: 178, views: '6.3k', isPro: false, category: 'Web Design', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop', type: 'ecommerce' },
    { id: 17, title: 'Fashion Store', author: 'StyleWeb', avatar: 'S', likes: 512, views: '17.8k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop', type: 'ecommerce' },
    { id: 18, title: 'SaaS Landing Page', author: 'StartupUI', avatar: 'S', likes: 389, views: '13.4k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 19, title: 'Real Estate Website', author: 'PropTech', avatar: 'P', likes: 298, views: '10.5k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 20, title: 'Travel Agency Site', author: 'TravelWeb', avatar: 'T', likes: 445, views: '15.6k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop', type: 'ecommerce' },
    { id: 21, title: 'Fitness Studio Website', author: 'FitWeb', avatar: 'F', likes: 334, views: '11.8k', isPro: false, category: 'Web Design', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 22, title: 'Photography Portfolio', author: 'PhotoPro', avatar: 'P', likes: 567, views: '19.3k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 23, title: 'Music Festival Site', author: 'EventWeb', avatar: 'E', likes: 478, views: '16.7k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop', type: 'ecommerce' },
    { id: 24, title: 'Corporate Website', author: 'CorpDesign', avatar: 'C', likes: 289, views: '9.9k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop', type: 'design-system' },
    
    // Branding - 10 posts
    { id: 25, title: 'Brand Identity Design', author: 'Bato', avatar: 'B', likes: 534, views: '18.7k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 26, title: 'Coffee Shop Branding', author: 'Brand Studio', avatar: 'B', likes: 389, views: '13.2k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 27, title: 'Tech Startup Logo', author: 'Logo Masters', avatar: 'L', likes: 456, views: '15.8k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 28, title: 'Fashion Brand Identity', author: 'Style Co', avatar: 'S', likes: 612, views: '21.4k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 29, title: 'Organic Food Brand', author: 'GreenBrand', avatar: 'G', likes: 423, views: '14.9k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 30, title: 'Fitness Brand Identity', author: 'FitBrand', avatar: 'F', likes: 367, views: '12.7k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 31, title: 'Luxury Hotel Branding', author: 'LuxDesign', avatar: 'L', likes: 589, views: '20.1k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 32, title: 'Cosmetics Brand', author: 'BeautyBrand', avatar: 'B', likes: 478, views: '16.5k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 33, title: 'Craft Beer Branding', author: 'BrewBrand', avatar: 'B', likes: 334, views: '11.6k', isPro: false, category: 'Branding', image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 34, title: 'Pet Care Brand', author: 'PetBrand', avatar: 'P', likes: 298, views: '10.2k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    
    // Illustration - 10 posts
    { id: 35, title: 'Brand Mascot', author: 'Icon Studio', avatar: 'I', likes: 289, views: '10.2k', isPro: false, category: 'Illustration', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 36, title: '3D Character Design', author: '3D Artist', avatar: '3', likes: 567, views: '19.3k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 37, title: 'Isometric Illustrations', author: 'Iso Design', avatar: 'I', likes: 423, views: '14.7k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 38, title: 'Editorial Illustrations', author: 'Art Studio', avatar: 'A', likes: 334, views: '11.8k', isPro: false, category: 'Illustration', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 39, title: 'Children Book Illustrations', author: 'KidsArt', avatar: 'K', likes: 478, views: '16.4k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 40, title: 'Fantasy Character Art', author: 'FantasyArt', avatar: 'F', likes: 612, views: '21.2k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 41, title: 'Vector Illustrations', author: 'VectorPro', avatar: 'V', likes: 389, views: '13.5k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 42, title: 'Botanical Illustrations', author: 'NatureArt', avatar: 'N', likes: 445, views: '15.3k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 43, title: 'Abstract Art', author: 'AbstractPro', avatar: 'A', likes: 356, views: '12.4k', isPro: false, category: 'Illustration', image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop', type: 'illustration' },
    { id: 44, title: 'Comic Style Art', author: 'ComicArt', avatar: 'C', likes: 523, views: '18.1k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&h=600&fit=crop', type: 'illustration' },
    
    // Mobile - 10 posts
    { id: 45, title: 'Fitness Tracking App', author: 'Health Tech', avatar: 'H', likes: 445, views: '16.2k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 46, title: 'Food Delivery App', author: 'Delivery Co', avatar: 'D', likes: 523, views: '18.9k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80', type: 'mobile' },
    { id: 47, title: 'Music Streaming App', author: 'Audio Design', avatar: 'A', likes: 678, views: '23.4k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 48, title: 'Travel Booking App', author: 'Travel UI', avatar: 'T', likes: 389, views: '13.7k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 49, title: 'Banking Mobile App', author: 'FinMobile', avatar: 'F', likes: 567, views: '19.8k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop&q=80', type: 'mobile' },
    { id: 50, title: 'Social Media App', author: 'SocialMobile', avatar: 'S', likes: 612, views: '21.3k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 51, title: 'E-commerce App', author: 'ShopMobile', avatar: 'S', likes: 478, views: '16.9k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 52, title: 'Meditation App', author: 'ZenMobile', avatar: 'Z', likes: 334, views: '11.7k', isPro: false, category: 'Mobile', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 53, title: 'Weather App', author: 'WeatherUI', avatar: 'W', likes: 423, views: '14.8k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 54, title: 'News Reader App', author: 'NewsMobile', avatar: 'N', likes: 298, views: '10.4k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop', type: 'mobile' },
    
    // Animation - 8 posts
    { id: 55, title: 'Loading Animations', author: 'Motion Lab', avatar: 'M', likes: 756, views: '26.3k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 56, title: 'Micro Interactions', author: 'Animate Studio', avatar: 'A', likes: 634, views: '22.1k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 57, title: 'UI Transitions', author: 'Motion Design', avatar: 'M', likes: 512, views: '17.8k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 58, title: 'Button Animations', author: 'InteractPro', avatar: 'I', likes: 445, views: '15.6k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 59, title: 'Page Transitions', author: 'TransitionLab', avatar: 'T', likes: 589, views: '20.2k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop', type: 'mobile' },
    { id: 60, title: 'Scroll Animations', author: 'ScrollFX', avatar: 'S', likes: 478, views: '16.8k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 61, title: 'Menu Animations', author: 'MenuMotion', avatar: 'M', likes: 367, views: '12.9k', isPro: false, category: 'Animation', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop&q=80', type: 'mobile' },
    { id: 62, title: 'Card Animations', author: 'CardFX', avatar: 'C', likes: 423, views: '14.7k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&h=600&fit=crop&q=80', type: 'dashboard' },
    
    // Typography - 8 posts
    { id: 63, title: 'Mertana Typography', author: 'Type Studio', avatar: 'T', likes: 423, views: '14.9k', isPro: false, category: 'Typography', image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800&h=600&fit=crop', type: 'typography' },
    { id: 64, title: 'Modern Font Design', author: 'Font Lab', avatar: 'F', likes: 567, views: '19.6k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1509315811345-672d83ef2fbc?w=800&h=600&fit=crop', type: 'typography' },
    { id: 65, title: 'Vintage Typography', author: 'Retro Type', avatar: 'R', likes: 389, views: '13.4k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=600&fit=crop', type: 'typography' },
    { id: 66, title: 'Serif Font Family', author: 'SerifPro', avatar: 'S', likes: 478, views: '16.7k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&h=600&fit=crop', type: 'typography' },
    { id: 67, title: 'Display Typography', author: 'DisplayType', avatar: 'D', likes: 334, views: '11.8k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80', type: 'typography' },
    { id: 68, title: 'Script Font Design', author: 'ScriptLab', avatar: 'S', likes: 445, views: '15.3k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?w=800&h=600&fit=crop', type: 'typography' },
    { id: 69, title: 'Geometric Typography', author: 'GeoType', avatar: 'G', likes: 298, views: '10.5k', isPro: false, category: 'Typography', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop', type: 'typography' },
    { id: 70, title: 'Handwritten Font', author: 'HandType', avatar: 'H', likes: 367, views: '12.8k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop', type: 'typography' },
    
    // Print - 8 posts
    { id: 71, title: 'Magazine Layout', author: 'Print Studio', avatar: 'P', likes: 345, views: '12.1k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 72, title: 'Poster Design', author: 'Poster Co', avatar: 'P', likes: 478, views: '16.7k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1499892477393-f675706cbe6e?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 73, title: 'Business Card Design', author: 'Card Design', avatar: 'C', likes: 267, views: '9.3k', isPro: false, category: 'Print', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 74, title: 'Brochure Design', author: 'BrochurePro', avatar: 'B', likes: 389, views: '13.6k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 75, title: 'Packaging Design', author: 'PackDesign', avatar: 'P', likes: 523, views: '18.2k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1612033448550-9d6f9c17f07d?w=800&h=600&fit=crop', images: ['shirt', 'bag', 'mockup'] },
    { id: 76, title: 'Book Cover Design', author: 'CoverArt', avatar: 'C', likes: 445, views: '15.5k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=600&fit=crop', type: 'dashboard' },
    { id: 77, title: 'Flyer Design', author: 'FlyerPro', avatar: 'F', likes: 298, views: '10.4k', isPro: false, category: 'Print', image: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?w=800&h=600&fit=crop', type: 'design-system' },
    { id: 78, title: 'Annual Report Design', author: 'ReportDesign', avatar: 'R', likes: 367, views: '12.7k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=600&fit=crop', type: 'dashboard' },
    
    // Additional Product Design posts
    { id: 79, title: 'Inventory Management', author: 'StockUI', avatar: 'S', likes: 278, views: '9.8k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&brightness=1.1', type: 'dashboard' },
    { id: 80, title: 'Booking Platform', author: 'ReserveIt', avatar: 'R', likes: 345, views: '11.9k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&brightness=0.9', type: 'mobile' },
    { id: 81, title: 'Fitness Tracker Dashboard', author: 'HealthMetrics', avatar: 'H', likes: 412, views: '14.2k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&hue=120', type: 'dashboard' },
    { id: 82, title: 'Recipe App Interface', author: 'CookBook', avatar: 'C', likes: 289, views: '10.1k', isPro: false, category: 'Product Design', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop&hue=30', type: 'mobile' },
    { id: 83, title: 'Smart Home Dashboard', author: 'HomeAuto', avatar: 'H', likes: 523, views: '17.6k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&hue=200', type: 'dashboard' },
    { id: 84, title: 'Expense Tracker', author: 'MoneyWise', avatar: 'M', likes: 367, views: '12.4k', isPro: true, category: 'Product Design', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop&hue=90', type: 'mobile' },
    
    // Additional Web Design posts
    { id: 85, title: 'Startup Landing Page', author: 'LaunchPad', avatar: 'L', likes: 456, views: '15.7k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&h=600&fit=crop&brightness=1.1', type: 'dashboard' },
    { id: 86, title: 'Podcast Website', author: 'AudioWeb', avatar: 'A', likes: 312, views: '11.3k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop&hue=270', type: 'ecommerce' },
    { id: 87, title: 'Architecture Firm Site', author: 'BuildWeb', avatar: 'B', likes: 389, views: '13.8k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&brightness=0.9', type: 'design-system' },
    { id: 88, title: 'Yoga Studio Website', author: 'ZenWeb', avatar: 'Z', likes: 267, views: '9.5k', isPro: false, category: 'Web Design', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop&hue=150', type: 'design-system' },
    { id: 89, title: 'Gaming Community Site', author: 'GamersHub', avatar: 'G', likes: 534, views: '18.9k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800&h=600&fit=crop&hue=280', type: 'dashboard' },
    { id: 90, title: 'Charity Organization Site', author: 'GiveWeb', avatar: 'G', likes: 298, views: '10.7k', isPro: true, category: 'Web Design', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop&hue=200', type: 'ecommerce' },
    
    // Additional Branding posts
    { id: 91, title: 'Eco Brand Identity', author: 'GreenDesign', avatar: 'G', likes: 445, views: '15.2k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop&brightness=1.1', images: ['shirt', 'bag', 'mockup'] },
    { id: 92, title: 'Music Label Branding', author: 'SoundBrand', avatar: 'S', likes: 378, views: '13.1k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop&hue=280', images: ['shirt', 'bag', 'mockup'] },
    { id: 93, title: 'Bakery Brand Design', author: 'BakeBrand', avatar: 'B', likes: 312, views: '11.4k', isPro: false, category: 'Branding', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=600&fit=crop&brightness=1.2', images: ['shirt', 'bag', 'mockup'] },
    { id: 94, title: 'Automotive Brand', author: 'MotorBrand', avatar: 'M', likes: 567, views: '19.4k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop&brightness=0.9', images: ['shirt', 'bag', 'mockup'] },
    { id: 95, title: 'Wellness Brand Identity', author: 'WellBrand', avatar: 'W', likes: 423, views: '14.6k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&h=600&fit=crop&hue=180', images: ['shirt', 'bag', 'mockup'] },
    { id: 96, title: 'Streetwear Brand', author: 'UrbanBrand', avatar: 'U', likes: 489, views: '16.8k', isPro: true, category: 'Branding', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=600&fit=crop&brightness=0.8', images: ['shirt', 'bag', 'mockup'] },
    
    // Additional Illustration posts
    { id: 97, title: 'Sci-Fi Illustrations', author: 'FutureArt', avatar: 'F', likes: 512, views: '17.9k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&h=600&fit=crop&hue=240', type: 'illustration' },
    { id: 98, title: 'Food Illustrations', author: 'FoodieArt', avatar: 'F', likes: 367, views: '12.8k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=600&fit=crop&hue=30', type: 'illustration' },
    { id: 99, title: 'Animal Character Design', author: 'CreatureArt', avatar: 'C', likes: 445, views: '15.4k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop&hue=120', type: 'illustration' },
    { id: 100, title: 'Minimalist Illustrations', author: 'MinimalArt', avatar: 'M', likes: 389, views: '13.6k', isPro: false, category: 'Illustration', image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=800&h=600&fit=crop&brightness=1.1', type: 'illustration' },
    { id: 101, title: 'Retro Poster Art', author: 'VintageArt', avatar: 'V', likes: 478, views: '16.5k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&fit=crop&hue=40', type: 'illustration' },
    { id: 102, title: 'Watercolor Illustrations', author: 'AquaArt', avatar: 'A', likes: 334, views: '11.9k', isPro: true, category: 'Illustration', image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&h=600&fit=crop&brightness=1.2', type: 'illustration' },
    
    // Additional Mobile posts
    { id: 103, title: 'Podcast Player App', author: 'AudioMobile', avatar: 'A', likes: 412, views: '14.3k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop&hue=280', type: 'mobile' },
    { id: 104, title: 'Recipe Finder App', author: 'ChefMobile', avatar: 'C', likes: 356, views: '12.5k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&hue=30', type: 'mobile' },
    { id: 105, title: 'Language Learning App', author: 'LinguaMobile', avatar: 'L', likes: 489, views: '16.9k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop&hue=200', type: 'mobile' },
    { id: 106, title: 'Pet Care App', author: 'PetMobile', avatar: 'P', likes: 298, views: '10.6k', isPro: false, category: 'Mobile', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=600&fit=crop&hue=150', type: 'mobile' },
    { id: 107, title: 'Habit Tracker App', author: 'HabitMobile', avatar: 'H', likes: 445, views: '15.3k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop&hue=270', type: 'mobile' },
    { id: 108, title: 'Plant Care App', author: 'GreenMobile', avatar: 'G', likes: 378, views: '13.2k', isPro: true, category: 'Mobile', image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop&hue=120', type: 'mobile' },
    
    // Additional Animation posts
    { id: 109, title: 'Onboarding Animations', author: 'WelcomeMotion', avatar: 'W', likes: 523, views: '18.1k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&h=600&fit=crop&brightness=1.1', type: 'mobile' },
    { id: 110, title: 'Icon Animations', author: 'IconMotion', avatar: 'I', likes: 456, views: '15.8k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&hue=180', type: 'dashboard' },
    { id: 111, title: 'Form Animations', author: 'FormFX', avatar: 'F', likes: 389, views: '13.5k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop&hue=240', type: 'mobile' },
    { id: 112, title: 'Notification Animations', author: 'AlertMotion', avatar: 'A', likes: 312, views: '11.2k', isPro: false, category: 'Animation', image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&h=600&fit=crop&hue=30', type: 'dashboard' },
    { id: 113, title: 'Progress Bar Animations', author: 'ProgressFX', avatar: 'P', likes: 445, views: '15.4k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop&brightness=0.9', type: 'mobile' },
    { id: 114, title: 'Modal Animations', author: 'PopupMotion', avatar: 'P', likes: 378, views: '13.1k', isPro: true, category: 'Animation', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop&hue=300', type: 'dashboard' },
    
    // Additional Typography posts
    { id: 115, title: 'Condensed Font Family', author: 'NarrowType', avatar: 'N', likes: 412, views: '14.3k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800&h=600&fit=crop&brightness=0.9', type: 'typography' },
    { id: 116, title: 'Monospace Typography', author: 'CodeType', avatar: 'C', likes: 356, views: '12.4k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1509315811345-672d83ef2fbc?w=800&h=600&fit=crop&hue=120', type: 'typography' },
    { id: 117, title: 'Decorative Font Design', author: 'FancyType', avatar: 'F', likes: 289, views: '10.3k', isPro: false, category: 'Typography', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=600&fit=crop&brightness=1.1', type: 'typography' },
    { id: 118, title: 'Variable Font System', author: 'FlexType', avatar: 'F', likes: 523, views: '18.2k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&h=600&fit=crop&hue=240', type: 'typography' },
    { id: 119, title: 'Calligraphy Font', author: 'PenType', avatar: 'P', likes: 445, views: '15.5k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?w=800&h=600&fit=crop&brightness=1.2', type: 'typography' },
    { id: 120, title: 'Futuristic Typography', author: 'TechType', avatar: 'T', likes: 489, views: '16.9k', isPro: true, category: 'Typography', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&hue=200', type: 'typography' },
    
    // Additional Print posts
    { id: 121, title: 'Event Poster Design', author: 'EventPrint', avatar: 'E', likes: 412, views: '14.4k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1499892477393-f675706cbe6e?w=800&h=600&fit=crop&hue=30', type: 'dashboard' },
    { id: 122, title: 'Catalog Design', author: 'CatalogPro', avatar: 'C', likes: 356, views: '12.6k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&h=600&fit=crop&brightness=1.1', type: 'design-system' },
    { id: 123, title: 'Menu Design', author: 'MenuPrint', avatar: 'M', likes: 289, views: '10.2k', isPro: false, category: 'Print', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop&hue=40', type: 'design-system' },
    { id: 124, title: 'Invitation Card Design', author: 'InvitePrint', avatar: 'I', likes: 445, views: '15.4k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&h=600&fit=crop&brightness=1.2', images: ['shirt', 'bag', 'mockup'] },
    { id: 125, title: 'Label Design', author: 'LabelPro', avatar: 'L', likes: 378, views: '13.3k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1612033448550-9d6f9c17f07d?w=800&h=600&fit=crop&brightness=0.9', images: ['shirt', 'bag', 'mockup'] },
    { id: 126, title: 'Stationery Design', author: 'OfficePrint', avatar: 'O', likes: 312, views: '11.1k', isPro: true, category: 'Print', image: 'https://images.unsplash.com/photo-1561070791-36c11767b26a?w=800&h=600&fit=crop&hue=200', type: 'design-system' }
  ];

  const categories = [
    'Animation', 'Branding', 'Illustration', 'Mobile', 
    'Print', 'Product Design', 'Typography', 'Web Design'
  ];

  // Get shots based on filter
  const getFilteredShots = () => {
    if (filter === 'All') {
      return allShots;
    } else if (filter === 'Popular') {
      // Show only posts with high likes (trending/popular)
      return allShots.filter(shot => shot.likes >= 500).sort((a, b) => b.likes - a.likes);
    } else if (filter === 'New') {
      // Show newest posts (reverse order to simulate new posts)
      return [...allShots].reverse().slice(0, 20);
    } else {
      // Filter by category
      return allShots.filter(shot => shot.category === filter);
    }
  };

  const shots = getFilteredShots();

  return (
    <div className="shots-page">
      <Navbar showSearch={true} />

      <div className="shots-container">
        <div className="filters-bar">
          <div className="filter-tabs">
            <button 
              className={filter === 'All' ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setFilter('All')}
            >
              All
            </button>
            <button 
              className={filter === 'New' ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setFilter('New')}
            >
              New
            </button>
            {categories.map(cat => (
              <button 
                key={cat}
                className={filter === cat ? 'filter-tab active' : 'filter-tab'}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
            <button 
              className={filter === 'Popular' ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setFilter('Popular')}
            >
              Popular
            </button>
          </div>
          <button className="filters-btn" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal size={18} />
            Filters
          </button>
        </div>

        {showFilters && (
          <motion.div 
            className="filters-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="filter-section">
              <label className="filter-label">Tags</label>
              <div className="filter-input-wrapper">
                <input
                  type="text"
                  placeholder="Enter tag"
                  value={searchTag}
                  onChange={(e) => setSearchTag(e.target.value)}
                  className="filter-input"
                />
              </div>
            </div>

            <div className="filter-section">
              <label className="filter-label">Color</label>
              <div className="color-picker">
                <div className="color-wheel"></div>
                <input
                  type="text"
                  placeholder="Enter hex or select"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="filter-input"
                />
              </div>
            </div>

            <div className="filter-section">
              <label className="filter-label">Timeframe</label>
              <select 
                value={selectedTimeframe} 
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="filter-select"
              >
                <option>This Past Week</option>
                <option>This Past Month</option>
                <option>This Past Year</option>
                <option>All Time</option>
              </select>
            </div>

            <div className="filter-actions">
              <button 
                className="clear-filters-btn"
                onClick={() => {
                  setSearchTag('');
                  setSelectedColor('');
                  setSelectedTimeframe('This Past Week');
                }}
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}

        <motion.div 
          className="shots-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {shots.map((shot, idx) => (
            <motion.div
              key={shot.id}
              className="shot-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="shot-image" style={shot.image ? { backgroundImage: `url(${shot.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: shot.gradient }}>
                {shot.images && (
                  <div className="shot-preview brand-preview">
                    <div className="brand-grid">
                      <div className="brand-item shirt">
                        <div className="shirt-design"></div>
                      </div>
                      <div className="brand-item bag">
                        <div className="bag-design"></div>
                      </div>
                      <div className="brand-item mockup">
                        <div className="mockup-design"></div>
                      </div>
                      <div className="brand-item logo">
                        <div className="logo-design"></div>
                      </div>
                    </div>
                  </div>
                )}
                <motion.div 
                  className="shot-overlay"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="overlay-content">
                    <h3 className="shot-title">{shot.title}</h3>
                    <div className="shot-stats">
                      <motion.button 
                        className="stat-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(shot.id);
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Heart 
                          size={16} 
                          fill={likedShots.includes(shot.id) ? '#ea4c89' : 'none'}
                          color={likedShots.includes(shot.id) ? '#ea4c89' : '#fff'}
                        />
                        {shot.likes + (likedShots.includes(shot.id) ? 1 : 0)}
                      </motion.button>
                      <motion.button 
                        className="stat-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleView(shot.id);
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Eye size={16} />
                        {shot.views}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </div>
              <div className="shot-footer">
                <div className="shot-author">
                  <div className="author-avatar">{shot.avatar}</div>
                  <span className="author-name">{shot.author}</span>
                  {shot.isPro && <span className="pro-badge">PRO</span>}
                </div>
                <div className="shot-actions">
                  <motion.button 
                    className={`action-btn like-btn ${likedShots.includes(shot.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(shot.id);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart 
                      size={16} 
                      fill={likedShots.includes(shot.id) ? '#ea4c89' : 'none'}
                    />
                  </motion.button>
                  <motion.button 
                    className={`action-btn save-btn ${savedShots.includes(shot.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSave(shot.id);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Bookmark 
                      size={16} 
                      fill={savedShots.includes(shot.id) ? '#0d0c22' : 'none'}
                    />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Login Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLoginModal(false)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Login Required</h2>
              <p>You need to be logged in to perform this action.</p>
              <div className="modal-actions">
                <motion.button
                  className="modal-btn primary"
                  onClick={() => navigate('/login')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Log In
                </motion.button>
                <motion.button
                  className="modal-btn secondary"
                  onClick={() => navigate('/signup')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign Up
                </motion.button>
              </div>
              <button className="modal-close" onClick={() => setShowLoginModal(false)}>
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShotsPage;
