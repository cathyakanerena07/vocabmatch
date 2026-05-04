import { useState } from 'react';
import { ArrowLeft, Upload, Download, ChevronDown, Trash2 } from 'lucide-react';
import { Deck } from '@/data/initialDecks';

interface SettingsScreenProps {
  decks: Deck[];
  onImport: (jsonString: string, targetDeckId: string) => void;
  onReset: () => void;
  onBack: () => void;
}

export function SettingsScreen({ decks, onImport, onReset, onBack }: SettingsScreenProps) {
  const [importText, setImportText] = useState('');
  const [targetDeckId, setTargetDeckId] = useState('new');

  const copyToClipboard = () => {
    const data = JSON.stringify(decks, null, 2);
    navigator.clipboard.writeText(data);
    alert("クリップボードにコピーしました");
  };

  const handleImport = () => {
    onImport(importText, targetDeckId);
    setImportText('');
  };

  return (
    <div className="w-full h-full bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card p-4 pt-12 border-b border-border flex items-center gap-4 sticky top-0 z-10 deck-shadow">
        <button onClick={onBack}>
          <ArrowLeft size={24} className="text-foreground"/>
        </button>
        <h1 className="font-bold text-xl text-foreground">設定</h1>
      </div>
      
      {/* Content */}
      <div className="p-6 space-y-8 overflow-y-auto pb-20">
        
        {/* Import Section */}
        <div className="bg-card p-4 rounded-xl border border-border deck-shadow">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-bold text-foreground flex items-center gap-2">
              <Upload size={18}/> インポート
            </span>
          </div>
           
          <div className="mb-3">
            <label className="text-xs font-bold text-muted-foreground mb-1 block">
              追加先のデッキを選択
            </label>
            <div className="relative">
              <select 
                className="w-full p-3 bg-muted rounded-xl border border-border text-sm font-bold appearance-none outline-none focus:ring-2 ring-primary/20 text-foreground"
                value={targetDeckId}
                onChange={(e) => setTargetDeckId(e.target.value)}
              >
                <option value="new">🆕 新しいデッキを作成</option>
                <option disabled>──────────</option>
                {decks.map(d => (
                  <option key={d.id} value={d.id}>📂 {d.title}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={16} />
            </div>
          </div>

          <textarea 
            className="w-full h-24 p-3 bg-muted rounded-xl border border-border text-xs font-mono mb-3 outline-none resize-none text-foreground placeholder:text-muted-foreground"
            placeholder='[{"word": "Apple", "meaning": "りんご", "pronunciation": "/ˈæpəl/", "example": "An apple a day."}]'
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
          />
          <button 
            onClick={handleImport} 
            disabled={!importText}
            className="w-full py-3 bg-foreground text-background rounded-xl text-xs font-bold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            インポートを実行
          </button>
        </div>

        {/* Export Section */}
        <div className="bg-card p-4 rounded-xl border border-border deck-shadow">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-bold text-foreground flex items-center gap-2">
              <Download size={18}/> バックアップ
            </span>
          </div>
          <button 
            onClick={copyToClipboard} 
            className="w-full py-3 border border-border rounded-xl text-xs font-bold text-foreground hover:bg-muted transition-colors"
          >
            全データをコピー
          </button>
        </div>

        {/* Reset Section */}
        <div className="pt-4">
          <button 
            onClick={onReset} 
            className="w-full py-3 text-xs font-bold bg-destructive/10 text-destructive rounded-xl hover:bg-destructive/20 transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 size={14} />
            全てのデータを削除してリセット
          </button>
        </div>

        {/* Info */}
        <div className="text-center text-xs text-muted-foreground pt-4">
          <p>VocabMatch v1.0</p>
          <p className="mt-1">データはローカルに保存されます</p>
        </div>
      </div>
    </div>
  );
}
