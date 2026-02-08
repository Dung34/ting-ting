import React from 'react';
import { ImageIcon, Loader2, Wand2 } from 'lucide-react';

interface MascotSectionProps {
  mascotPrompt: string;
  loadingMascot: boolean;
  onPromptChange: (value: string) => void;
  onGenerateMascot: () => void;
}

const MascotSection: React.FC<MascotSectionProps> = ({
  mascotPrompt,
  loadingMascot,
  onPromptChange,
  onGenerateMascot
}) => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4 text-rose-900">
        <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
          <ImageIcon className="w-5 h-5" />
        </div>
        <h3 className="font-serif font-bold text-lg">Linh Vật AI</h3>
      </div>

      <div className="relative">
        <textarea 
          className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:border-indigo-400 focus:ring-0 outline-none min-h-[100px]"
          value={mascotPrompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder="Mô tả con giáp..."
        />
        <button 
          onClick={onGenerateMascot}
          disabled={loadingMascot || !mascotPrompt}
          className="mt-2 w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold py-2 rounded-lg text-sm transition flex items-center justify-center gap-2"
        >
          {loadingMascot ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
          Vẽ lại linh vật
        </button>
      </div>
    </div>
  );
};

export default MascotSection;
