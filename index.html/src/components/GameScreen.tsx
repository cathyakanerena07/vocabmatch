import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, Heart, RotateCcw } from 'lucide-react';
import { Card, Deck } from '@/data/initialDecks';

interface GameScreenProps {
  deck: Deck;
  isSmartMode: boolean;
  onResult: (cardId: number, isCorrect: boolean, sourceDeckId?: string) => void;
  onBack: () => void;
}

export function GameScreen({ deck, isSmartMode, onResult, onBack }: GameScreenProps) {
  const [queue] = useState<Card[]>([...deck.cards]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [resultStats, setResultStats] = useState({ known: 0, unknown: 0 });
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null);

  const currentCard = queue[currentIndex];
  const isFinished = !currentCard;

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-25, 0, 25]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);
  const bgColor = useTransform(
    x, 
    [-200, 0, 200],
    ['rgba(244, 63, 94, 0.15)', 'transparent', 'rgba(16, 185, 129, 0.15)']
  );

  const handleSwipe = (direction: 'left' | 'right') => {
    const isCorrect = direction === 'right';
    onResult(currentCard.id, isCorrect, currentCard.sourceDeckId);
    setResultStats(prev => ({
      ...prev,
      [isCorrect ? 'known' : 'unknown']: prev[isCorrect ? 'known' : 'unknown'] + 1
    }));
    setExitDirection(direction);
    
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
      setExitDirection(null);
      x.set(0);
    }, 300);
  };

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 150) {
      handleSwipe('right');
    } else if (info.offset.x < -150) {
      handleSwipe('left');
    }
  };

  const getNextDays = (level: number) => {
    const days = [1, 3, 7, 14, 30, 60];
    return days[Math.min(level, days.length - 1)];
  };

  return (
    <div className="w-full h-full flex flex-col items-center bg-background relative overflow-hidden touch-none">
      {/* Dynamic background */}
      <motion.div 
        className="absolute inset-0 pointer-events-none" 
        style={{ backgroundColor: bgColor }} 
      />

      {/* Header */}
      <div className="w-full p-4 pt-8 flex justify-between items-center z-20">
        <button 
          onClick={onBack} 
          className="p-2 bg-card/50 backdrop-blur rounded-full hover:bg-card text-foreground"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex flex-col items-end">
          <span className={`text-xs font-bold tracking-wide px-3 py-1 rounded-full mb-1 ${
            isSmartMode 
              ? 'bg-destructive/20 text-destructive' 
              : 'bg-primary/20 text-primary'
          }`}>
            {isSmartMode ? '🔥 復習モード' : deck.title}
          </span>
          <span className="text-xs text-muted-foreground font-bold">
            {currentIndex} / {queue.length}
          </span>
        </div>
      </div>

      {/* Card Area */}
      <div className="flex-1 w-full max-w-sm flex items-center justify-center perspective relative pb-20">
        <AnimatePresence mode="wait">
          {isFinished ? (
            <motion.div 
              key="complete"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-[90%] bg-card rounded-3xl card-shadow p-8 flex flex-col items-center text-center z-10"
            >
              <h2 className="text-2xl font-bold mb-2 text-foreground">セッション完了！</h2>
              <div className="grid grid-cols-2 gap-4 w-full mb-8">
                <div className="bg-success/10 p-4 rounded-xl text-success">
                  <span className="block text-3xl font-black">{resultStats.known}</span>
                  <span className="text-xs font-bold">覚えた</span>
                </div>
                <div className="bg-destructive/10 p-4 rounded-xl text-destructive">
                  <span className="block text-3xl font-black">{resultStats.unknown}</span>
                  <span className="text-xs font-bold">もう一度</span>
                </div>
              </div>
              <button 
                onClick={onBack} 
                className="w-full bg-foreground text-background font-bold py-4 rounded-xl shadow-lg hover:opacity-90 transition-opacity"
              >
                ホームに戻る
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key={currentCard.id}
              className="absolute w-[90%] aspect-[3/4] cursor-grab active:cursor-grabbing z-10"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleDragEnd}
              style={{ x, rotate }}
              animate={exitDirection ? { 
                x: exitDirection === 'right' ? 500 : -500, 
                opacity: 0,
                transition: { duration: 0.3 }
              } : {}}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div className={`w-full h-full relative preserve-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
                {/* Front of card */}
                <div className="absolute inset-0 bg-card rounded-3xl card-shadow border border-border flex flex-col items-center justify-center p-6 backface-hidden select-none">
                  {isSmartMode && (
                    <span className="absolute top-6 left-6 text-[10px] font-bold bg-destructive/10 text-destructive px-2 py-1 rounded">
                      復習
                    </span>
                  )}
                  
                  <div className="text-center">
                    <h1 className="text-4xl sm:text-5xl font-black text-foreground mb-4 leading-tight">
                      {currentCard.word}
                    </h1>
                    <p className="text-xl text-muted-foreground font-serif italic">
                      {currentCard.pronunciation}
                    </p>
                  </div>
                  
                  {/* Level indicators */}
                  <div className="absolute bottom-16 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-2 h-2 rounded-full ${
                          i < (currentCard.level || 0) 
                            ? 'bg-success' 
                            : 'bg-muted'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <div className="absolute bottom-8 animate-pulse-glow text-muted-foreground/50 text-xs tracking-widest">
                    タップして裏返す
                  </div>

                  {/* Stamps */}
                  <motion.div 
                    className="absolute top-8 left-8 border-4 border-success text-success font-black text-2xl px-3 py-1 rounded-lg -rotate-12 stamp-shadow"
                    style={{ opacity: likeOpacity }}
                  >
                    GOT IT
                  </motion.div>
                  <motion.div 
                    className="absolute top-8 right-8 border-4 border-destructive text-destructive font-black text-2xl px-3 py-1 rounded-lg rotate-12 stamp-shadow"
                    style={{ opacity: nopeOpacity }}
                  >
                    FORGOT
                  </motion.div>
                </div>

                {/* Back of card */}
                <div className={`absolute inset-0 ${deck.colorClass} rounded-3xl card-shadow flex flex-col items-center justify-center p-6 backface-hidden rotate-y-180 text-primary-foreground`}>
                  <h2 className="text-3xl font-bold mb-6 text-center">
                    {currentCard.meaning}
                  </h2>
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 w-full border border-white/10">
                    <p className="text-lg italic font-serif opacity-90">
                      "{currentCard.example}"
                    </p>
                  </div>
                  <div className="mt-8 text-white/60 text-xs font-bold">
                    右スワイプ = {getNextDays((currentCard.level || 0) + 1)}日後に復習
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Control buttons */}
      {!isFinished && (
        <div className="flex gap-8 mb-10 z-20">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSwipe('left')} 
            className="w-16 h-16 bg-card rounded-full shadow-lg text-destructive flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
          >
            <X size={32} strokeWidth={3}/>
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsFlipped(!isFlipped)} 
            className="w-12 h-12 bg-card rounded-full shadow text-primary flex items-center justify-center"
          >
            <RotateCcw size={20}/>
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSwipe('right')} 
            className="w-16 h-16 bg-card rounded-full shadow-lg text-success flex items-center justify-center hover:bg-success hover:text-success-foreground transition-colors"
          >
            <Heart size={32} fill="currentColor"/>
          </motion.button>
        </div>
      )}
    </div>
  );
}
