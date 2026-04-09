import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import './BlogPage.css';

const BlogPage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Design Tips', 'Inspiration', 'Tutorials', 'Industry News', 'Career'];

  const blogPosts = [
    {
      id: 1,
      title: '10 UI Design Trends to Watch in 2024',
      excerpt: 'Discover the latest design trends that are shaping the future of user interfaces and digital experiences.',
      author: 'Sarah Chen',
      date: 'Mar 15, 2024',
      category: 'Design Tips',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'The Art of Minimalist Design',
      excerpt: 'Learn how to create stunning designs with less. Explore the principles of minimalism in modern design.',
      author: 'Marcus Johnson',
      date: 'Mar 12, 2024',
      category: 'Inspiration',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Mastering Color Theory for Designers',
      excerpt: 'A comprehensive guide to understanding and applying color theory in your design projects.',
      author: 'Emily Rodriguez',
      date: 'Mar 10, 2024',
      category: 'Tutorials',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=500&fit=crop',
      readTime: '10 min read'
    },
    {
      id: 4,
      title: 'How to Build a Winning Design Portfolio',
      excerpt: 'Essential tips and strategies for creating a portfolio that gets you hired by top companies.',
      author: 'David Kim',
      date: 'Mar 8, 2024',
      category: 'Career',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop',
      readTime: '8 min read'
    },
    {
      id: 5,
      title: 'The Future of AI in Design',
      excerpt: 'Exploring how artificial intelligence is transforming the design industry and what it means for designers.',
      author: 'Alex Turner',
      date: 'Mar 5, 2024',
      category: 'Industry News',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
      readTime: '6 min read'
    },
    {
      id: 6,
      title: 'Typography Best Practices for Web Design',
      excerpt: 'Master the art of typography with these essential tips for creating readable and beautiful web designs.',
      author: 'Lisa Wang',
      date: 'Mar 3, 2024',
      category: 'Design Tips',
      image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800&h=500&fit=crop',
      readTime: '9 min read'
    },
    {
      id: 7,
      title: 'Creating Stunning Motion Graphics',
      excerpt: 'Learn the fundamentals of motion design and how to bring your static designs to life with animation.',
      author: 'Chris Martinez',
      date: 'Mar 1, 2024',
      category: 'Tutorials',
      image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&h=500&fit=crop',
      readTime: '12 min read'
    },
    {
      id: 8,
      title: 'Design Systems: A Complete Guide',
      excerpt: 'Everything you need to know about building and maintaining scalable design systems for your team.',
      author: 'Rachel Green',
      date: 'Feb 28, 2024',
      category: 'Tutorials',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=500&fit=crop',
      readTime: '15 min read'
    }
  ];

  const filteredPosts = filter === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === filter);

  return (
    <div className="blog-page">
      <Navbar />
      
      <div className="blog-container">
        <div className="blog-header">
          <h1 className="blog-title">Blog</h1>
          <p className="blog-subtitle">Design inspiration, stories and tips from the community</p>
        </div>

        <div className="blog-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`blog-filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filteredPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              className="blog-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="blog-image" style={{ backgroundImage: `url(${post.image})` }}>
                <div className="blog-category-badge">{post.category}</div>
              </div>
              <div className="blog-content">
                <h3 className="blog-post-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <div className="blog-meta">
                  <div className="blog-author">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                  <div className="blog-date">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                </div>
                <div className="blog-footer">
                  <span className="read-time">{post.readTime}</span>
                  <motion.button
                    className="read-more-btn"
                    whileHover={{ gap: '12px' }}
                  >
                    Read More <ArrowRight size={16} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
