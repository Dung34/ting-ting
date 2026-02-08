import React, { forwardRef } from 'react';
import { CardData, Bank } from '../types';
import { POPULAR_BANKS } from '../constants';
import { QrCode, Sparkles } from 'lucide-react';

interface CardPreviewProps {
  data: CardData;
}

const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(({ data }, ref) => {
  const selectedBank = POPULAR_BANKS.find(b => b.id === data.bankId) || POPULAR_BANKS[0];

  // Construct VietQR Link
  // Format: https://img.vietqr.io/image/<BANK_ID>-<ACCOUNT_NO>-<TEMPLATE>.png
  const qrUrl = data.customQrUrl 
    ? data.customQrUrl 
    : `https://img.vietqr.io/image/${selectedBank.shortName}-${data.accountNumber}-compact.png?amount=0&addInfo=Li%20Xi%20Tet`;

  const getThemeClasses = () => {
    switch(data.themeColor) {
      case 'gold': return 'bg-amber-50 border-amber-600 text-amber-900';
      case 'cyan': return 'bg-cyan-50 border-cyan-700 text-cyan-900';
      default: return 'bg-[#FEF9E7] border-[#D90429] text-[#D90429]'; // Red default
    }
  };

  const getBorderColor = () => {
     switch(data.themeColor) {
      case 'gold': return 'border-amber-600';
      case 'cyan': return 'border-cyan-700';
      default: return 'border-[#D90429]';
    }
  };

  return (
    <div 
      ref={ref}
      id="card-canvas"
      className={`w-full max-w-md aspect-[3/4] mx-auto relative overflow-hidden shadow-2xl flex flex-col ${getThemeClasses()}`}
      style={{ minHeight: '600px' }}
    >
      {/* Vintage Texture Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none vintage-pattern mix-blend-multiply"></div>
      
      {/* Decorative Corners */}
      <div className={`absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 ${getBorderColor()}`}></div>
      <div className={`absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 ${getBorderColor()}`}></div>
      <div className={`absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 ${getBorderColor()}`}></div>
      <div className={`absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 ${getBorderColor()}`}></div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col h-full p-8 text-center">
        
        {/* Header */}
        <div className="mt-4 mb-2">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="uppercase tracking-[0.2em] text-xs font-bold">Tết Ất Tỵ 2025</span>
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold uppercase mb-2 leading-tight">
            Lì Xì <br/> Đi Mà
          </h1>
          <div className={`w-24 h-1 mx-auto ${data.themeColor === 'red' ? 'bg-[#D90429]' : 'bg-current'} mb-4`}></div>
        </div>

        {/* Mascot / Illustration Area */}
        <div className="mb-4 flex justify-center items-center" style={{ minHeight: '120px' }}>
           {data.mascotImageUrl ? (
             <img 
               src={data.mascotImageUrl} 
               alt="Mascot" 
               className="w-40 h-40 object-contain drop-shadow-md rounded-full border-4 border-white/40"
             />
           ) : (
             <div className="text-6xl animate-bounce">🐴🧧🌸</div>
           )}
        </div>

        {/* The Wish */}
        <div className="flex-grow flex items-center justify-center py-4">
          <div className="space-y-2">
             <p className="font-serif italic text-lg opacity-80">Kính gửi: {data.recipientName || "..."}</p>
             <p className="font-serif text-xl md:text-2xl font-bold leading-snug px-2">
               "{data.wishText || "Tiền vào như nước, tình vào đầy tim..."}"
             </p>
          </div>
        </div>

        {/* QR Section */}
        <div className="mt-auto bg-white/90 p-4 rounded-lg shadow-inner border-2 border-dashed border-current mx-4">
          <div className="flex flex-col items-center gap-3">
             <p className="text-xs font-bold uppercase tracking-widest">Quét Để Lì Xì (Ting Ting)</p>
             
             {/* QR Display */}
             <div className="bg-white p-2 rounded shadow-sm">
                {/* We use an img tag for the VietQR or uploaded image */}
                {data.accountNumber || data.customQrUrl ? (
                   <img 
                    src={qrUrl} 
                    alt="Banking QR" 
                    className="w-32 h-32 object-contain"
                    crossOrigin="anonymous" 
                   />
                ) : (
                  <div className="w-32 h-32 bg-gray-200 flex items-center justify-center">
                    <QrCode className="w-12 h-12 opacity-30" />
                  </div>
                )}
             </div>

             <div className="text-xs font-mono font-bold">
               {data.accountNumber ? (
                 <>
                   <span className="block">{selectedBank.shortName}</span>
                   <span className="block tracking-wider">{data.accountNumber}</span>
                   <span className="block uppercase text-[10px] mt-1 opacity-75">{data.accountName}</span>
                 </>
               ) : (
                 <span className="opacity-50">Chưa nhập tài khoản</span>
               )}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
});

CardPreview.displayName = "CardPreview";

export default CardPreview;
