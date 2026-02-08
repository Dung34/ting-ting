import React from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { GeminiEditState } from '../types';

interface MagicEditPanelProps {
  editState: GeminiEditState;
  loadingEdit: boolean;
  onPromptChange: (prompt: string) => void;
  onApplyEdit: () => void;
  onCancel: () => void;
}

const MagicEditPanel: React.FC<MagicEditPanelProps> = ({
  editState,
  loadingEdit,
  onPromptChange,
  onApplyEdit,
  onCancel
}) => {
  return (
    <div className="bg-white p-4 rounded-3xl shadow-2xl border border-indigo-100 relative z-10">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-indigo-900 flex gap-2 items-center">
          <Wand2 className="w-4 h-4"/> AI Magic Edit
        </h3>
        <button 
          onClick={onCancel} 
          className="text-xs font-medium text-slate-400 hover:text-slate-600"
        >
          Hủy bỏ
        </button>
      </div>

      <div className="aspect-[3/4] bg-stone-100 rounded-xl overflow-hidden relative mb-4">
        {loadingEdit && (
          <div className="absolute inset-0 bg-white/80 z-20 flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-2"/>
            <span className="text-xs font-semibold text-indigo-900">Đang phù phép...</span>
          </div>
        )}
        <img 
          src={editState.editedImage || editState.originalImage!} 
          className="w-full h-full object-contain" 
          alt="Edit preview" 
        />
      </div>

      <div className="flex gap-2">
        <input 
          className="flex-1 bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-400"
          placeholder="VD: Thêm pháo hoa, đổi background..."
          value={editState.prompt}
          onChange={(e) => onPromptChange(e.target.value)}
        />
        <button 
          onClick={onApplyEdit}
          disabled={!editState.prompt || loadingEdit}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-lg text-sm font-medium transition disabled:opacity-50"
        >
          Sửa
        </button>
      </div>
    </div>
  );
};

export default MagicEditPanel;
