
import React from 'react';
import { Post, AdSenseConfig } from '../../types';
import AdPlaceholder from '../../components/AdPlaceholder';

interface PostDetailProps {
  post: Post;
  adsense: AdSenseConfig;
}

const PostDetail: React.FC<PostDetailProps> = ({ post, adsense }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <nav className="text-sm mb-6 flex items-center gap-2 text-gray-400 dark:text-slate-500">
        <a href="#/" className="hover:text-blue-600 dark:hover:text-blue-400">الرئيسية</a>
        <span>/</span>
        <span className="text-gray-600 dark:text-slate-400">{post.category}</span>
      </nav>

      <article className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm overflow-hidden p-6 md:p-12 border border-transparent dark:border-slate-800">
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black mb-4 leading-tight text-gray-900 dark:text-white">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-500 dark:text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                ع
              </div>
              <span className="font-semibold text-gray-700 dark:text-slate-300">المدون المحترف</span>
            </div>
            <span>•</span>
            <time>{new Date(post.date).toLocaleDateString('ar-EG')}</time>
          </div>
        </header>

        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-96 object-cover rounded-2xl mb-8 shadow-sm"
        />

        {adsense.contentAdSlot && (
          <AdPlaceholder clientId={adsense.clientId} slot={adsense.contentAdSlot} type="banner" />
        )}

        <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-slate-300 leading-loose space-y-6 text-lg">
          {post.content.split('\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-gray-400 dark:text-slate-500">شارك المقال:</span>
            <div className="flex gap-2">
              {['Facebook', 'Twitter', 'LinkedIn'].map(social => (
                <button 
                  key={social}
                  className="w-10 h-10 rounded-full bg-gray-50 dark:bg-slate-800 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-gray-200 dark:bg-slate-700 rounded"></div>
                </button>
              ))}
            </div>
          </div>
          <a href="#/" className="bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 px-6 py-2 rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors border border-transparent dark:border-slate-700">
            العودة للرئيسية
          </a>
        </div>
      </article>

      {adsense.contentAdSlot && (
        <AdPlaceholder clientId={adsense.clientId} slot={adsense.contentAdSlot} type="banner" />
      )}
    </div>
  );
};

export default PostDetail;
