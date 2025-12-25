
import React, { useState } from 'react';
import { Post, AdSenseConfig, Category } from '../../types';
import { CATEGORIES } from '../../constants';
import { generateBlogContent } from '../../services/geminiService';

interface AdminDashboardProps {
  posts: Post[];
  setPosts: (posts: Post[]) => void;
  adsense: AdSenseConfig;
  setAdsense: (config: AdSenseConfig) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ posts, setPosts, adsense, setAdsense, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'adsense' | 'new-post'>('posts');
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [newPost, setNewPost] = useState<Partial<Post>>({
    title: '',
    content: '',
    category: 'تقنية',
    published: true,
  });

  const handleDeletePost = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المقال؟')) {
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPost) {
      setPosts(posts.map(p => p.id === editingPost.id ? { ...editingPost } as Post : p));
      setEditingPost(null);
    } else {
      const postToAdd: Post = {
        id: Date.now().toString(),
        title: newPost.title || 'بدون عنوان',
        content: newPost.content || '',
        excerpt: newPost.content?.slice(0, 100) + '...' || '',
        category: (newPost.category as Category) || 'تقنية',
        date: new Date().toISOString().split('T')[0],
        image: `https://picsum.photos/seed/${Date.now()}/800/400`,
        published: newPost.published ?? true,
      };
      setPosts([postToAdd, ...posts]);
      setNewPost({ title: '', content: '', category: 'تقنية', published: true });
    }
    setActiveTab('posts');
  };

  const handleAiGenerate = async () => {
    if (!newPost.title) return alert('يرجى كتابة عنوان أو موضوع للمقال أولاً');
    setIsGenerating(true);
    try {
      const generated = await generateBlogContent(newPost.title);
      setNewPost({
        ...newPost,
        title: generated.title,
        content: generated.content,
      });
    } catch (err) {
      alert('حدث خطأ أثناء توليد المحتوى');
    } finally {
      setIsGenerating(false);
    }
  };

  const sidebarItems = [
    { id: 'posts', label: 'المقالات', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z' },
    { id: 'new-post', label: 'مقال جديد', icon: 'M12 4v16m8-8H4' },
    { id: 'adsense', label: 'إعدادات أدسنس', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8 bg-gray-50 dark:bg-slate-950 -m-8 min-h-screen transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-l dark:border-slate-800 shadow-sm flex flex-col">
        <div className="p-6 border-b dark:border-slate-800">
          <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            لوحة الإدارة
          </h2>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id as any); setEditingPost(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                activeTab === item.id ? 'bg-blue-600 dark:bg-blue-700 text-white shadow-lg' : 'text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t dark:border-slate-800">
          <button onClick={onLogout} className="w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 py-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors">
            تسجيل خروج
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <div className="flex-grow p-8">
        {activeTab === 'posts' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-2xl font-bold dark:text-white">إدارة المقالات</h1>
              <button 
                onClick={() => setActiveTab('new-post')}
                className="bg-blue-600 dark:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 dark:hover:bg-blue-600"
              >
                إضافة مقال
              </button>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border dark:border-slate-800 overflow-hidden">
              <table className="w-full text-right">
                <thead className="bg-gray-50 dark:bg-slate-800 border-b dark:border-slate-700">
                  <tr>
                    <th className="px-6 py-4 font-bold text-gray-700 dark:text-slate-300">العنوان</th>
                    <th className="px-6 py-4 font-bold text-gray-700 dark:text-slate-300">التصنيف</th>
                    <th className="px-6 py-4 font-bold text-gray-700 dark:text-slate-300">التاريخ</th>
                    <th className="px-6 py-4 font-bold text-gray-700 dark:text-slate-300">الحالة</th>
                    <th className="px-6 py-4 font-bold text-gray-700 dark:text-slate-300">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-slate-800">
                  {posts.map(post => (
                    <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-slate-200">{post.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">{post.category}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">{post.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          post.published ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                        }`}>
                          {post.published ? 'منشور' : 'مسودة'}
                        </span>
                      </td>
                      <td className="px-6 py-4 flex gap-2">
                        <button 
                          onClick={() => { setEditingPost(post); setActiveTab('new-post'); }}
                          className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2 rounded-lg"
                        >
                          تعديل
                        </button>
                        <button 
                          onClick={() => handleDeletePost(post.id)}
                          className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-lg"
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(activeTab === 'new-post' || editingPost) && (
          <div className="max-w-4xl">
            <h1 className="text-2xl font-bold mb-8 dark:text-white">
              {editingPost ? 'تعديل مقال' : 'إنشاء مقال جديد'}
            </h1>
            <form onSubmit={handleSavePost} className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border dark:border-slate-800 space-y-6">
              <div className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-grow w-full">
                  <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">عنوان المقال أو الموضوع</label>
                  <input 
                    type="text" 
                    value={editingPost ? editingPost.title : newPost.title}
                    onChange={(e) => editingPost ? setEditingPost({...editingPost, title: e.target.value}) : setNewPost({...newPost, title: e.target.value})}
                    className="w-full border dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                    placeholder="مثال: كيف تتعلم البرمجة..."
                  />
                </div>
                {!editingPost && (
                  <button 
                    type="button"
                    onClick={handleAiGenerate}
                    disabled={isGenerating}
                    className="w-full md:w-auto bg-purple-600 dark:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-purple-700 dark:hover:bg-purple-600 disabled:bg-purple-300 dark:disabled:bg-purple-900/50 flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    {isGenerating ? 'جاري التوليد...' : 'توليد بالذكاء الاصطناعي'}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">التصنيف</label>
                  <select 
                    value={editingPost ? editingPost.category : newPost.category}
                    onChange={(e) => editingPost ? setEditingPost({...editingPost, category: e.target.value as Category}) : setNewPost({...newPost, category: e.target.value as Category})}
                    className="w-full border dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white rounded-xl px-4 py-2 outline-none"
                  >
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-4 md:mt-8">
                   <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={editingPost ? editingPost.published : newPost.published}
                        onChange={(e) => editingPost ? setEditingPost({...editingPost, published: e.target.checked}) : setNewPost({...newPost, published: e.target.checked})}
                        className="w-5 h-5 accent-blue-600"
                      />
                      <span className="font-bold text-gray-700 dark:text-slate-300">نشر المقال</span>
                   </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">محتوى المقال</label>
                <textarea 
                  rows={15}
                  value={editingPost ? editingPost.content : newPost.content}
                  onChange={(e) => editingPost ? setEditingPost({...editingPost, content: e.target.value}) : setNewPost({...newPost, content: e.target.value})}
                  className="w-full border dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600 leading-relaxed transition-all"
                  placeholder="اكتب محتوى المقال هنا..."
                />
              </div>

              <div className="flex justify-end gap-4">
                <button 
                  type="button" 
                  onClick={() => { setActiveTab('posts'); setEditingPost(null); }}
                  className="px-8 py-3 rounded-xl font-bold text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800"
                >
                  إلغاء
                </button>
                <button 
                  type="submit"
                  className="bg-blue-600 dark:bg-blue-700 text-white px-12 py-3 rounded-xl font-bold hover:bg-blue-700 dark:hover:bg-blue-600 shadow-lg"
                >
                  {editingPost ? 'تحديث المقال' : 'حفظ المقال'}
                </button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'adsense' && (
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold mb-8 dark:text-white">إعدادات جوجل أدسنس</h1>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border dark:border-slate-800 space-y-8">
              <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/50">
                <div className="p-3 bg-blue-600 text-white rounded-xl">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
                  أدخل معرفات الإعلانات الخاصة بك هنا ليتم عرضها تلقائياً في أماكن مخصصة داخل المدونة.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">معرف الناشر (Publisher ID)</label>
                  <input 
                    type="text" 
                    value={adsense.clientId}
                    onChange={(e) => setAdsense({...adsense, clientId: e.target.value})}
                    placeholder="pub-xxxxxxxxxxxxxxxx"
                    className="w-full border dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">معرف إعلان الشريط الجانبي</label>
                    <input 
                      type="text" 
                      value={adsense.sidebarAdSlot}
                      onChange={(e) => setAdsense({...adsense, sidebarAdSlot: e.target.value})}
                      placeholder="1234567890"
                      className="w-full border dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-slate-300 mb-2">معرف إعلان داخل المقال</label>
                    <input 
                      type="text" 
                      value={adsense.contentAdSlot}
                      onChange={(e) => setAdsense({...adsense, contentAdSlot: e.target.value})}
                      placeholder="0987654321"
                      className="w-full border dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => alert('تم حفظ إعدادات أدسنس بنجاح')}
                    className="w-full bg-blue-600 dark:bg-blue-700 text-white font-bold py-4 rounded-xl hover:bg-blue-700 dark:hover:bg-blue-600 shadow-lg"
                  >
                    حفظ الإعدادات
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
