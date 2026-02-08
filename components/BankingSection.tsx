import React from 'react';
import { Banknote, ImagePlus } from 'lucide-react';
import { POPULAR_BANKS } from '../constants';
import { CardData } from '../types';

interface BankingSectionProps {
  cardData: CardData;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const BankingSection: React.FC<BankingSectionProps> = ({
  cardData,
  onInputChange,
  onFileUpload
}) => {
  return (
    <div className="p-6 md:p-8 border-b border-stone-100 bg-stone-50/30">
      <div className="flex items-center gap-3 mb-4 text-rose-900">
        <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
          <Banknote className="w-5 h-5" />
        </div>
        <h3 className="font-serif font-bold text-lg">Thông tin 'Ting Ting'</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 ml-1">
            Ngân hàng
          </label>
          <select 
            name="bankId"
            value={cardData.bankId}
            onChange={onInputChange}
            className="w-full rounded-xl border-stone-200 bg-white py-2.5 focus:border-rose-500 focus:ring-rose-500 shadow-sm text-sm"
          >
            {POPULAR_BANKS.map(bank => (
              <option key={bank.id} value={bank.id}>{bank.shortName} - {bank.name}</option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 ml-1">
            Số tài khoản
          </label>
          <input 
            name="accountNumber"
            value={cardData.accountNumber}
            onChange={onInputChange}
            placeholder="0000 0000 0000"
            className="w-full rounded-xl border-stone-200 bg-white py-2.5 focus:border-rose-500 focus:ring-rose-500 shadow-sm text-sm font-mono"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 ml-1">
          Tên chủ tài khoản
        </label>
        <input 
          name="accountName"
          value={cardData.accountName}
          onChange={onInputChange}
          placeholder="NGUYEN VAN A"
          className="w-full rounded-xl border-stone-200 bg-white py-2.5 focus:border-rose-500 focus:ring-rose-500 shadow-sm text-sm uppercase tracking-wide"
        />
      </div>

      <div className="flex items-center gap-4 mt-4">
        <span className="h-px flex-1 bg-stone-200"></span>
        <span className="text-xs text-stone-400 font-medium">HOẶC UPLOAD ẢNH QR</span>
        <span className="h-px flex-1 bg-stone-200"></span>
      </div>
      
      <div className="mt-4 flex justify-center">
        <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white border border-stone-300 rounded-full text-sm font-medium text-stone-600 hover:bg-stone-50 hover:border-stone-400 transition">
          <ImagePlus className="w-4 h-4" />
          Chọn ảnh QR từ máy
          <input type="file" accept="image/*" onChange={onFileUpload} className="hidden" />
        </label>
      </div>
    </div>
  );
};

export default BankingSection;
