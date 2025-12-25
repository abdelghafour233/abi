
import React from 'react';

interface AdPlaceholderProps {
  slot: string;
  type: 'banner' | 'sidebar' | 'content';
  clientId: string;
}

const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ slot, type, clientId }) => {
  if (!clientId) return null;

  const heights = {
    banner: 'h-24',
    sidebar: 'h-64',
    content: 'h-48'
  };

  return (
    <div className={`w-full ${heights[type]} bg-gray-50 dark:bg-slate-800/50 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-lg flex flex-col items-center justify-center my-6 overflow-hidden relative group`}>
      <div className="text-gray-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">إعلان جوجل أدسنس</div>
      <div className="text-gray-300 dark:text-slate-600 text-[10px] break-all px-4 text-center">
        ID: {clientId} <br/> Slot: {slot}
      </div>
      <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400 opacity-20 dark:opacity-40"></div>
    </div>
  );
};

export default AdPlaceholder;
