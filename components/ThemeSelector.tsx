import React from 'react';
import { Palette } from 'lucide-react';
import { CardData } from '../types';

interface ThemeSelectorProps {
  themeColor: CardData['themeColor'];
  onThemeChange: (theme: CardData['themeColor']) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  themeColor,
  onThemeChange
}) => {
  const themes = [
    { id: 'red' as const, bg: '#D90429', ring: 'ring-rose-200' },
    { id: 'gold' as const, bg: '#F59E0B', ring: 'ring-amber-200' },
    { id: 'cyan' as const, bg: '#0891B2', ring: 'ring-cyan-200' }
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-4 text-rose-900">
        <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
          <Palette className="w-5 h-5" />
        </div>
        <h3 className="font-serif font-bold text-lg">Màu Chủ Đạo</h3>
      </div>

      <div className="flex gap-4 items-center h-full pb-8">
        {themes.map(theme => (
          <button 
            key={theme.id}
            onClick={() => onThemeChange(theme.id)}
            className={`w-14 h-14 rounded-full shadow-sm transition-all duration-300 ${
              themeColor === theme.id 
                ? `scale-110 ring-4 ${theme.ring}` 
                : 'hover:scale-105 opacity-80 hover:opacity-100'
            }`}
            style={{ backgroundColor: theme.bg }}
          />
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;
