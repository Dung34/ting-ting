import React, { forwardRef } from 'react';
import { CardData } from '../types';
import { POPULAR_BANKS } from '../constants';
import { QrCode, Sparkles } from 'lucide-react';

interface CardPreviewProps {
  data: CardData;
}

const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(({ data }, ref) => {
  const selectedBank = POPULAR_BANKS.find(b => b.id === data.bankId) || POPULAR_BANKS[0];

  const qrUrl = data.customQrUrl 
    ? data.customQrUrl 
    : `https://img.vietqr.io/image/${selectedBank.shortName}-${data.accountNumber}-compact.png?amount=0&addInfo=Li%20Xi%20Tet`;

  const getThemeClasses = () => {
    switch(data.themeColor) {
      case 'gold': return 'bg-amber-50 border-amber-600 text-amber-900';
      case 'cyan': return 'bg-cyan-50 border-cyan-700 text-cyan-900';
      default: return 'bg-[#FEF9E7] border-[#D90429] text-[#D90429]';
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
      // THAY ĐỔI QUAN TRỌNG Ở DÒNG DƯỚI:
      // 1. Bỏ 'aspect-[3/4]'
      // 2. Thêm 'min-h-[600px]' (để mặc định vẫn dài đẹp)
      // 3. Thêm 'h-auto' (để tự động dài ra nếu nội dung nhiều)
      className={`w-full max-w-md mx-auto relative shadow-2xl flex flex-col rounded-2xl overflow-hidden ${getThemeClasses()} min-h-[600px] h-auto`}
    >
      {/* Vintage Texture Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none vintage-pattern mix-blend-multiply"></div>
      
      {/* Decorative Corners - Giữ nguyên, chúng sẽ tự bám theo góc trên/dưới dù thẻ dài bao nhiêu */}
      <div className={`absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 ${getBorderColor()}`}></div>
      <div className={`absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 ${getBorderColor()}`}></div>
      <div className={`absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 ${getBorderColor()}`}></div>
      <div className={`absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 ${getBorderColor()}`}></div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col h-full p-6 text-center">
        
        {/* Header */}
        <div className="mt-4 mb-2 flex-shrink-0">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="uppercase tracking-[0.2em] text-xs font-bold">Tết Bính Ngọ 2026</span>
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold uppercase mb-2 leading-tight">
            Lì Xì <br/> Đi Mà
          </h1>
          <div className={`w-24 h-1 mx-auto ${data.themeColor === 'red' ? 'bg-[#D90429]' : 'bg-current'} mb-4`}></div>
        </div>

        {/* Mascot */}
        <div className="mb-4 flex justify-center items-center flex-shrink-0">
           {data.mascotImageUrl ? (
             <img 
               src={data.mascotImageUrl} 
               alt="Mascot" 
               className="w-40 h-40 object-contain drop-shadow-md rounded-full border-4 border-white/40"
             />
           ) : (
             <img 
               src="/image/chibi2D.png"
               alt="Default Mascot" 
               className="w-48 h-48 object-contain"
               style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))' }}
             />
           )}
        </div>

        {/* The Wish */}
        {/* THAY ĐỔI: Bỏ overflow-y-auto, để nó tự đẩy chiều cao thẻ */}
        <div className="flex-grow flex items-center justify-center py-4">
          <div className="space-y-3 max-w-full px-2">
             <p className="italic text-base opacity-80">Kính gửi: {data.recipientName || "..."}</p>
             <p className="text-xl font-bold leading-relaxed break-words whitespace-pre-wrap">
               "{data.wishText || "Tiền vào như nước, tình vào đầy tim..."}"
             </p>
          </div>
        </div>

        {/* QR Section */}
        {/* Vẫn giữ mt-auto để nếu nội dung ngắn, QR vẫn nằm dưới đáy.
            Nếu nội dung dài, QR sẽ được đẩy xuống tiếp. */}
        <div className="mt-auto flex-shrink-0 bg-white/90 p-4 rounded-lg shadow-inner border-2 border-dashed border-current mx-2 mb-2">
          <div className="flex flex-col items-center gap-2">
             <p className="text-[10px] font-bold uppercase tracking-wider">Quét Để Lì Xì (Ting Ting)</p>
             
             <div className="bg-white p-2 rounded shadow-sm">
                {data.accountNumber || data.customQrUrl ? (
                   <img 
                    src={qrUrl} 
                    alt="Banking QR" 
                    className="w-28 h-28 object-contain"
                    crossOrigin="anonymous" 
                   />
                ) : (
                  <div className="w-28 h-28 bg-gray-200 flex items-center justify-center">
                    <QrCode className="w-10 h-10 opacity-30" />
                  </div>
                )}
             </div>

             <div className="text-[10px] font-mono font-bold">
               {data.accountNumber ? (
                 <>
                   <span className="block">{selectedBank.shortName}</span>
                   <span className="block tracking-wider text-base">{data.accountNumber}</span>
                   <span className="block uppercase mt-1 opacity-75">{data.accountName}</span>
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