
import React, { useState, useEffect } from 'react';
import { Post, AdSenseConfig } from './types';
import { INITIAL_POSTS } from './constants';
import Home from './pages/Public/Home';
import PostDetail from './pages/Public/PostDetail';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('blog_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [adsense, setAdsense] = useState<AdSenseConfig>(() => {
    const saved = localStorage.getItem('adsense_config');
    return saved ? JSON.parse(saved) : {
      clientId: '',
      autoAdsEnabled: false,
      sidebarAdSlot: '',
      contentAdSlot: '',
    };
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // التحقق من التفضيل المحفوظ أو تفضيل النظام
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('blog_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('adsense_config', JSON.stringify(adsense));
  }, [adsense]);

  // تحديث فئة الـ dark في عنصر html الرئيسي
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      setCurrentPath(hash);
      
      if (hash.startsWith('#/post/')) {
        setSelectedPostId(hash.replace('#/post/', ''));
      } else {
        setSelectedPostId(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleUpdatePosts = (newPosts: Post[]) => setPosts(newPosts);
  const handleUpdateAdsense = (newConfig: AdSenseConfig) => setAdsense(newConfig);

  const renderContent = () => {
    if (currentPath === '#/admin') {
      return isAdmin ? (
        <AdminDashboard 
          posts={posts} 
          setPosts={handleUpdatePosts} 
          adsense={adsense} 
          setAdsense={handleUpdateAdsense}
          onLogout={() => setIsAdmin(false)}
        />
      ) : (
        <AdminLogin onLogin={() => setIsAdmin(true)} />
      );
    }

    if (selectedPostId) {
      const post = posts.find(p => p.id === selectedPostId);
      if (post) return <PostDetail post={post} adsense={adsense} />;
    }

    return <Home posts={posts.filter(p => p.published)} adsense={adsense} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {!currentPath.startsWith('#/admin') && <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />}
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      {!currentPath.startsWith('#/admin') && <Footer />}
    </div>
  );
};

export default App;
