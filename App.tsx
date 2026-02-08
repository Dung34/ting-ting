import React, { useState, useRef, useCallback } from 'react';
import { toPng } from 'html-to-image';
import { CardData, GeminiEditState } from './types';
import { POPULAR_BANKS, RELATIONSHIPS } from './constants';
import { generateWittyWish, editCardImage, generateMascotImage } from './services/geminiService';
import CardPreview from './components/CardPreview';
import RecipientSection from './components/RecipientSection';
import BankingSection from './components/BankingSection';
import MascotSection from './components/MascotSection';
import ThemeSelector from './components/ThemeSelector';
import MagicEditPanel from './components/MagicEditPanel';
import { 
  Wand2, 
  Download, 
  Sparkles,
  Heart
} from 'lucide-react';

const App: React.FC = () => {
  const [cardData, setCardData] = useState<CardData>({
    recipientName: '',
    relationship: RELATIONSHIPS[0],
    wishText: '',
    bankId: POPULAR_BANKS[0].id,
    accountNumber: '',
    accountName: '',
    customQrUrl: null,
    themeColor: 'red',
    mascotImageUrl: null
  });

  const [loadingWish, setLoadingWish] = useState(false);
  const [mascotPrompt, setMascotPrompt] = useState("Cute Binh Ngo Horse wearing traditional Ao Dai holding Lucky Money envelope, Tet 2026 theme, Dong Ho painting style, vector art, white background");
  const [loadingMascot, setLoadingMascot] = useState(false);
  
  const [editState, setEditState] = useState<GeminiEditState>({
    isEditing: false,
    prompt: '',
    originalImage: null,
    editedImage: null
  });
  const [loadingEdit, setLoadingEdit] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // --- Handlers ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateWish = async () => {
    if (!cardData.recipientName) {
      alert("Bạn chưa nhập tên người nhận kìa!");
      return;
    }
    setLoadingWish(true);
    try {
      const wish = await generateWittyWish(cardData.recipientName, cardData.relationship);
      setCardData(prev => ({ ...prev, wishText: wish }));
    } catch (e) {
      alert("AI đang bận đi chúc tết, thử lại sau nhé!");
    } finally {
      setLoadingWish(false);
    }
  };

  const handleGenerateMascot = async () => {
    if (!mascotPrompt) return;
    setLoadingMascot(true);
    try {
      const imageUrl = await generateMascotImage(mascotPrompt);
      setCardData(prev => ({ ...prev, mascotImageUrl: imageUrl }));
    } catch (e) {
      alert("Anh nghỉ Tết rồi. Sang tháng anh vẽ cho nhé. Yêu tất cả các em.");
    } finally {
      setLoadingMascot(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCardData(prev => ({ ...prev, customQrUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = useCallback(async () => {
    if (editState.editedImage) {
      const link = document.createElement('a');
      link.download = `tet-2026-li-xi-${Date.now()}.png`;
      link.href = editState.editedImage;
      link.click();
      return;
    }
    if (cardRef.current === null) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `tet-2026-li-xi-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(err);
      alert('Không tải được ảnh. Thử lại xem sao?');
    }
  }, [cardRef, editState.editedImage]);

  const handleStartMagicEdit = async () => {
    if (cardRef.current === null) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 1.5 });
      setEditState(prev => ({ ...prev, isEditing: true, originalImage: dataUrl, editedImage: null }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleApplyMagicEdit = async () => {
    if (!editState.originalImage || !editState.prompt) return;
    setLoadingEdit(true);
    try {
      const newImage = await editCardImage(editState.originalImage, editState.prompt);
      setEditState(prev => ({ ...prev, editedImage: newImage }));
    } catch (e) {
      alert("Gemini đang nghỉ Tết, chưa sửa được ảnh.");
    } finally {
      setLoadingEdit(false);
    }
  };

  const resetEdit = () => {
    setEditState({ isEditing: false, prompt: '', originalImage: null, editedImage: null });
  };

  return (
    // Background thay đổi sang màu giấy ấm áp (Warm Paper)
    <div className="min-h-screen bg-[#FDFBF7] text-slate-800 font-sans selection:bg-rose-200">
      
      {/* Header nhẹ nhàng */}
      <header className="pt-8 pb-12 text-center px-4">
        <div className="inline-flex items-center justify-center gap-2 mb-3 bg-white/80 border border-rose-100 px-4 py-1.5 rounded-full shadow-sm">
           <Sparkles className="w-4 h-4 text-amber-500" />
           <span className="text-xs font-medium text-rose-800 tracking-wide uppercase">Công cụ tạo thiệp Tết AI</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-rose-900 mb-2">
          Lì Xì <span className="text-rose-500 italic">Tinh Tế</span>
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto">Tạo QR Code chuyển khoản phong cách, kèm lời chúc độc bản từ Dũng.</p>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* LEFT COLUMN: Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Control Panel Wrapper */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 overflow-hidden">
              
              {/* 1. Người nhận & Lời chúc */}
              <RecipientSection 
                cardData={cardData}
                loadingWish={loadingWish}
                onInputChange={handleInputChange}
                onGenerateWish={handleGenerateWish}
              />

              {/* 2. Ngân hàng & QR */}
              <BankingSection 
                cardData={cardData}
                onInputChange={handleInputChange}
                onFileUpload={handleFileUpload}
              />

              {/* 3. Mascot & Style */}
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <MascotSection 
                  mascotPrompt={mascotPrompt}
                  loadingMascot={loadingMascot}
                  onPromptChange={setMascotPrompt}
                  onGenerateMascot={handleGenerateMascot}
                />

                <ThemeSelector 
                  themeColor={cardData.themeColor}
                  onThemeChange={(theme) => setCardData(prev => ({ ...prev, themeColor: theme }))}
                />
              </div>
              
            </div>
          </div>

          {/* RIGHT COLUMN: Preview & Actions */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="lg:sticky lg:top-8 w-full max-w-md space-y-6">
                
                {/* Preview Container */}
                <div className="relative">
                  <div className="absolute top-0 -left-4 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                  <div className="absolute top-0 -right-4 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                  
                  {editState.isEditing ? (
                      <MagicEditPanel 
                        editState={editState}
                        loadingEdit={loadingEdit}
                        onPromptChange={(prompt) => setEditState(prev => ({...prev, prompt}))}
                        onApplyEdit={handleApplyMagicEdit}
                        onCancel={resetEdit}
                      />
                  ) : (
                    <div className="relative z-10 transform transition hover:scale-[1.01] duration-500">
                      <CardPreview ref={cardRef} data={cardData} />
                    </div>
                  )}
                </div>

                {/* Main Actions */}
                <div className="grid grid-cols-1 gap-3 relative z-20">
                   <button 
                     onClick={handleDownload}
                     className="group relative w-full overflow-hidden rounded-2xl bg-rose-600 p-4 text-white shadow-xl transition-all hover:bg-rose-700 active:scale-95"
                   >
                     <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                     <div className="flex items-center justify-center gap-3 font-bold text-lg">
                       <Download className="w-5 h-5" />
                       Tải Thiệp Về
                     </div>
                   </button>

                   {!editState.isEditing && (
                     <button 
                       onClick={handleStartMagicEdit}
                       className="w-full bg-white border border-stone-200 text-slate-600 font-semibold py-3.5 rounded-2xl shadow-sm hover:bg-stone-50 hover:border-indigo-200 hover:text-indigo-600 transition flex items-center justify-center gap-2"
                     >
                        <Wand2 className="w-4 h-4" />
                        Sửa ảnh nâng cao (AI)
                     </button>
                   )}
                </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="text-center py-12 text-stone-400 text-sm">
        <p className="flex items-center justify-center gap-1 mb-2">
          Made with <Heart className="w-3 h-3 text-rose-400 fill-rose-400" /> 
          for Tet 2026
        </p>
      </footer>
    </div>
  );
};

export default App;