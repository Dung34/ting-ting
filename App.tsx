import React, { useState, useRef, useCallback } from 'react';
import { toPng } from 'html-to-image';
import { CardData, GeminiEditState } from './types';
import { POPULAR_BANKS, RELATIONSHIPS } from './constants';
import { generateWittyWish, editCardImage, generateMascotImage } from './services/geminiService';
import CardPreview from './components/CardPreview';
import { 
  Wand2, 
  Download, 
  Share2, 
  RefreshCw, 
  Banknote, 
  User, 
  Image as ImageIcon,
  Loader2,
  Sparkles,
  Palette,
  ImagePlus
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
  const [mascotPrompt, setMascotPrompt] = useState("Cute Binh Ngo Horse wearing traditional Ao Dai holding Lucky Money envelope, Tet 2025 theme, Dong Ho painting style, vector art, white background");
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
      alert("Vui lòng nhập tên người nhận!");
      return;
    }
    setLoadingWish(true);
    try {
      const wish = await generateWittyWish(cardData.recipientName, cardData.relationship);
      setCardData(prev => ({ ...prev, wishText: wish }));
    } catch (e) {
      alert("AI đang nghẽn mạng, thử lại sau nhé!");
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
      alert("Không tạo được ảnh lúc này (Có thể do lỗi mạng hoặc quota). Vui lòng thử lại!");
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
    // If we have an edited image, download that
    if (editState.editedImage) {
      const link = document.createElement('a');
      link.download = `tet-ting-ting-${Date.now()}.png`;
      link.href = editState.editedImage;
      link.click();
      return;
    }

    // Otherwise capture the DOM
    if (cardRef.current === null) {
      return;
    }

    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `tet-ting-ting-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(err);
      alert('Lỗi khi tải ảnh. Vui lòng thử lại!');
    }
  }, [cardRef, editState.editedImage]);

  const handleStartMagicEdit = async () => {
    if (cardRef.current === null) return;
    
    // Convert current card to image to prep for editing
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 1.5 });
      setEditState(prev => ({ ...prev, isEditing: true, originalImage: dataUrl, editedImage: null }));
    } catch (err) {
      console.error(err);
      alert('Không thể chuẩn bị ảnh để chỉnh sửa.');
    }
  };

  const handleApplyMagicEdit = async () => {
    if (!editState.originalImage || !editState.prompt) return;
    setLoadingEdit(true);
    try {
      const newImage = await editCardImage(editState.originalImage, editState.prompt);
      setEditState(prev => ({ ...prev, editedImage: newImage }));
    } catch (e) {
      alert("Gemini không thể chỉnh sửa lúc này. Thử lại sau nhé!");
    } finally {
      setLoadingEdit(false);
    }
  };

  const resetEdit = () => {
    setEditState({ isEditing: false, prompt: '', originalImage: null, editedImage: null });
  };

  return (
    <div className="min-h-screen pb-12 text-[#333]">
      
      {/* Navbar */}
      <nav className="bg-[#D90429] text-[#FFD700] p-4 shadow-lg sticky top-0 z-50 border-b-4 border-[#FFD700]">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
             <div className="bg-[#FFD700] text-[#D90429] p-1 rounded font-bold text-xl">TẾT</div>
             <span className="font-serif font-bold text-xl hidden sm:inline">Ting Ting Generator</span>
          </div>
          <a href="#" className="text-sm font-bold underline decoration-2 underline-offset-4 hover:text-white transition">
            Made with Gemini
          </a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        
        {/* Left Column: Controls */}
        <div className="space-y-8 animate-fade-in-up">
          
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-100 rounded-bl-full -mr-10 -mt-10 opacity-50 pointer-events-none"></div>
             
             <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#D90429]">
               <User className="w-6 h-6" />
               1. Người Nhận
             </h2>
             
             <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-1 text-gray-700">Gửi cho ai? (Recipient)</label>
                  <input 
                    name="recipientName"
                    value={cardData.recipientName}
                    onChange={handleInputChange}
                    placeholder="VD: Chú Hùng, Sếp tổng, Ex..."
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-[#D90429] focus:ring-0 outline-none transition font-serif"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-1 text-gray-700">Mối quan hệ</label>
                  <select 
                    name="relationship"
                    value={cardData.relationship}
                    onChange={handleInputChange}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-[#D90429] outline-none font-serif bg-white"
                  >
                    {RELATIONSHIPS.map(rel => <option key={rel} value={rel}>{rel}</option>)}
                  </select>
                </div>

                <div className="pt-2">
                   <button 
                     onClick={handleGenerateWish}
                     disabled={loadingWish || !cardData.recipientName}
                     className="w-full bg-[#D90429] hover:bg-[#b00320] text-white font-bold py-3 px-6 rounded-xl shadow-lg transform active:scale-95 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                   >
                     {loadingWish ? <Loader2 className="animate-spin" /> : <Sparkles />}
                     Generate Sassy Wish (AI)
                   </button>
                   {cardData.wishText && (
                      <textarea
                        name="wishText"
                        value={cardData.wishText}
                        onChange={handleInputChange}
                        className="mt-4 w-full p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-gray-800 font-serif italic focus:outline-none"
                        rows={3}
                      />
                   )}
                </div>
             </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
             <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#D90429]">
               <Banknote className="w-6 h-6" />
               2. Thông Tin "Ting Ting"
             </h2>

             <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1 text-gray-700">Ngân hàng</label>
                    <select 
                      name="bankId"
                      value={cardData.bankId}
                      onChange={handleInputChange}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl"
                    >
                      {POPULAR_BANKS.map(bank => (
                        <option key={bank.id} value={bank.id}>{bank.shortName} - {bank.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1 text-gray-700">Số tài khoản</label>
                    <input 
                      name="accountNumber"
                      value={cardData.accountNumber}
                      onChange={handleInputChange}
                      placeholder="VD: 1903..."
                      className="w-full p-3 border-2 border-gray-200 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-bold mb-1 text-gray-700">Tên chủ TK</label>
                    <input 
                      name="accountName"
                      value={cardData.accountName}
                      onChange={handleInputChange}
                      placeholder="NGUYEN VAN A"
                      className="w-full p-3 border-2 border-gray-200 rounded-xl uppercase"
                    />
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                  <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">Hoặc tải ảnh QR có sẵn</span></div>
                </div>

                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-50 file:text-yellow-700 hover:file:bg-yellow-100"
                />
             </div>
          </div>

          {/* New Section for Mascot Generation */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
             <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#D90429]">
               <ImagePlus className="w-6 h-6" />
               3. Hình Minh Họa (Imagen)
             </h2>
             <div className="space-y-4">
                <textarea 
                   className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-[#D90429] outline-none text-sm min-h-[80px]"
                   value={mascotPrompt}
                   onChange={(e) => setMascotPrompt(e.target.value)}
                   placeholder="Mô tả hình ảnh linh vật bạn muốn..."
                />
                <button 
                  onClick={handleGenerateMascot}
                  disabled={loadingMascot || !mascotPrompt}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform active:scale-95 transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loadingMascot ? <Loader2 className="animate-spin" /> : <Wand2 />}
                  Tạo Ảnh Linh Vật Mới
                </button>
             </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
             <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-[#D90429]">
               <Palette className="w-6 h-6" />
               4. Màu Chủ Đạo
             </h2>
             <div className="flex gap-4">
                {(['red', 'gold', 'cyan'] as const).map(color => (
                  <button 
                    key={color}
                    onClick={() => setCardData(prev => ({ ...prev, themeColor: color }))}
                    className={`w-12 h-12 rounded-full border-4 ${cardData.themeColor === color ? 'border-gray-800 scale-110' : 'border-transparent'} transition shadow-sm`}
                    style={{ backgroundColor: color === 'red' ? '#D90429' : color === 'gold' ? '#FFD700' : '#06B6D4'}}
                  />
                ))}
             </div>
          </div>

        </div>

        {/* Right Column: Preview & Actions */}
        <div className="lg:sticky lg:top-24 h-fit space-y-6 flex flex-col items-center">
           
           <h2 className="text-xl font-bold text-gray-400 uppercase tracking-widest text-center w-full">Preview</h2>

           {/* Magic Edit Mode UI */}
           {editState.isEditing ? (
             <div className="w-full max-w-md bg-white p-4 rounded-xl shadow-2xl border-4 border-[#FFD700]">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg flex gap-2 items-center"><Wand2 className="w-5 h-5 text-purple-600"/> Magic Edit (Gemini Image)</h3>
                  <button onClick={resetEdit} className="text-xs underline text-gray-500">Cancel</button>
                </div>
                
                <div className="mb-4 aspect-[3/4] bg-gray-100 rounded overflow-hidden relative">
                   {loadingEdit ? (
                     <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-20">
                       <Loader2 className="w-10 h-10 animate-spin text-purple-600 mb-2"/>
                       <p className="text-sm font-bold text-purple-800 animate-pulse">Gemini is painting...</p>
                     </div>
                   ) : null}
                   
                   <img 
                      src={editState.editedImage || editState.originalImage!} 
                      className="w-full h-full object-contain" 
                      alt="Card to edit" 
                   />
                </div>

                <div className="space-y-2">
                   <input 
                      className="w-full p-2 border border-purple-200 rounded focus:border-purple-500 outline-none text-sm"
                      placeholder="Ex: Add fireworks, Make it vintage, Add a cat..."
                      value={editState.prompt}
                      onChange={(e) => setEditState(prev => ({...prev, prompt: e.target.value}))}
                   />
                   <button 
                      onClick={handleApplyMagicEdit}
                      disabled={!editState.prompt || loadingEdit}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded shadow transition disabled:opacity-50"
                   >
                     Apply Magic
                   </button>
                </div>
             </div>
           ) : (
             // Normal DOM Preview
             <CardPreview ref={cardRef} data={cardData} />
           )}

           {/* Action Buttons */}
           <div className="flex flex-col w-full max-w-md gap-3">
              <button 
                onClick={handleDownload}
                className="w-full bg-[#333] hover:bg-black text-white font-bold py-4 px-6 rounded-xl shadow-xl transform active:scale-95 transition flex items-center justify-center gap-3 text-lg"
              >
                <Download className="w-6 h-6" />
                Tải Ảnh Về (Download PNG)
              </button>
              
              {!editState.isEditing && (
                <button 
                  onClick={handleStartMagicEdit}
                  className="w-full bg-white border-2 border-purple-200 text-purple-700 hover:bg-purple-50 font-bold py-3 px-6 rounded-xl shadow-md transform active:scale-95 transition flex items-center justify-center gap-2"
                >
                  <ImageIcon className="w-5 h-5" />
                  Sửa ảnh bằng AI (Magic Edit)
                </button>
              )}
           </div>

        </div>

      </main>

      <footer className="text-center py-8 text-gray-400 text-sm">
        <p>© 2025 Tet Ting Ting. Vui là chính.</p>
        <p className="mt-1 opacity-50">Gemini 2.5 Flash & Imagen 3 Powered</p>
      </footer>
    </div>
  );
};

export default App;
