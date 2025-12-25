
import React from 'react';
import { Post, AdSenseConfig } from '../../types';
import AdPlaceholder from '../../components/AdPlaceholder';

interface HomeProps {
  posts: Post[];
  adsense: AdSenseConfig;
}

const Home: React.FC<HomeProps> = ({ posts, adsense }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Main Content */}
      <div className="flex-grow">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white border-r-4 border-blue-600 pr-4">آخر المقالات</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, index) => (
            <React.Fragment key={post.id}>
              <article className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group border border-transparent dark:border-slate-800">
                <a href={`#/post/${post.id}`} className="block relative overflow-hidden h-48">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </a>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="text-xs text-gray-400 dark:text-slate-500 mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {new Date(post.date).toLocaleDateString('ar-EG')}
                  </div>
                  <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <a href={`#/post/${post.id}`}>{post.title}</a>
                  </h2>
                  <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                    {post.excerpt}
                  </p>
                  <a 
                    href={`#/post/${post.id}`} 
                    className="text-blue-600 dark:text-blue-400 font-semibold text-sm inline-flex items-center gap-1 group"
                  >
                    اقرأ المزيد
                    <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </a>
                </div>
              </article>
              {index === 1 && adsense.contentAdSlot && (
                <div className="md:col-span-2">
                  <AdPlaceholder clientId={adsense.clientId} slot={adsense.contentAdSlot} type="banner" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <aside className="lg:w-80 space-y-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-transparent dark:border-slate-800">
          <h3 className="text-lg font-bold mb-4 border-b dark:border-slate-800 pb-2 text-gray-900 dark:text-white">التصنيفات</h3>
          <ul className="space-y-3">
            {['تقنية', 'صحة', 'نمط حياة', 'أعمال'].map(cat => (
              <li key={cat}>
                <a href="#" className="flex items-center justify-between text-gray-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  <span>{cat}</span>
                  <span className="bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 text-xs px-2 py-1 rounded">12</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {adsense.sidebarAdSlot && (
          <AdPlaceholder clientId={adsense.clientId} slot={adsense.sidebarAdSlot} type="sidebar" />
        )}

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-2xl shadow-sm text-white">
          <h3 className="text-lg font-bold mb-2">اشترك الآن</h3>
          <p className="text-blue-100 text-sm mb-4 leading-relaxed">كن أول من يحصل على أحدث المقالات والنصائح الحصرية في بريدك.</p>
          <input 
            type="email" 
            placeholder="بريدك الإلكتروني" 
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 mb-3 placeholder:text-blue-200 outline-none focus:bg-white/20 transition-all"
          />
          <button className="w-full bg-white text-blue-600 font-bold py-2 rounded-lg hover:bg-blue-50 transition-colors">انضمام</button>
        </div>
      </aside>
    </div>
  );
};

export default Home;
