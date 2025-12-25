
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-right">
          <div>
            <h3 className="text-lg font-bold mb-4 dark:text-white">عن مدونتي</h3>
            <p className="text-gray-500 dark:text-slate-400 leading-relaxed">
              منصة عربية رائدة تقدم أحدث المقالات في مجالات التقنية، الأعمال، ونمط الحياة بأسلوب مهني ومبسط.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 dark:text-white">روابط سريعة</h3>
            <ul className="space-y-2 text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">شروط الاستخدام</a></li>
              <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">اتصل بنا</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 dark:text-white">اشترك في النشرة</h3>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="flex-grow border dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button className="bg-blue-600 dark:bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600">اشتراك</button>
            </div>
          </div>
        </div>
        <div className="border-t dark:border-slate-800 pt-8 text-center text-gray-400 dark:text-slate-500 text-sm">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} مدونتي الاحترافية
        </div>
      </div>
    </footer>
  );
};

export default Footer;
