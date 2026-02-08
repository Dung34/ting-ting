import React from 'react';
import { User, Loader2, Sparkles } from 'lucide-react';
import { RELATIONSHIPS } from '../constants';
import { CardData } from '../types';

interface RecipientSectionProps {
  cardData: CardData;
  loadingWish: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onGenerateWish: () => void;
}

const RecipientSection: React.FC<RecipientSectionProps> = ({
  cardData,
  loadingWish,
  onInputChange,
  onGenerateWish
}) => {
  return (
    <div className="p-6 md:p-8 border-b border-stone-100">
      <div className="flex items-center gap-3 mb-4 text-rose-900">
        <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
          <User className="w-5 h-5" />
        </div>
        <h3 className="font-serif font-bold text-lg">Gửi lời hay ý đẹp</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 ml-1">
            Người nhận
          </label>
          <input 
            name="recipientName"
            value={cardData.recipientName || ''} 
            onChange={onInputChange}
            placeholder="VD: Anh người yêu cũ..."
            aria-label="Tên người nhận"
            className="w-full bg-stone-50 border-0 border-b-2 border-stone-200 focus:border-rose-500 focus:ring-0 px-3 py-2.5 transition-colors placeholder:text-stone-400 text-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 ml-1">
            Mối quan hệ
          </label>
          <select 
            name="relationship"
            value={cardData.relationship}
            onChange={onInputChange}
            className="w-full bg-stone-50 border-0 border-b-2 border-stone-200 focus:border-rose-500 focus:ring-0 px-3 py-2.5 bg-transparent cursor-pointer text-lg"
          >
            {RELATIONSHIPS.map(rel => <option key={rel} value={rel}>{rel}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-2">
        <div className="relative group">
          <textarea 
            name="wishText"
            value={cardData.wishText}
            onChange={onInputChange}
            placeholder="Lời chúc sẽ hiện ở đây..."
            rows={3}
            className="w-full bg-amber-50/50 rounded-xl border border-amber-100 p-4 font-serif text-lg italic text-slate-700 focus:outline-none focus:border-amber-300 resize-y"
          />
          <button 
            onClick={onGenerateWish}
            disabled={loadingWish || !cardData.recipientName}
            className="absolute bottom-3 right-3 bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 p-2 rounded-full shadow-sm transition disabled:opacity-50"
            title="AI viết lại"
          >
            {loadingWish ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipientSection;
