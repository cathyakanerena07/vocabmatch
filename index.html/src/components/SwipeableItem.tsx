import { useRef, useState, ReactNode } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Trash2 } from 'lucide-react';

interface SwipeableItemProps {
  children: ReactNode;
  onDelete: () => void;
  onClick?: () => void;
  confirmMessage?: string;
}

export function SwipeableItem({ 
  children, 
  onDelete, 
  onClick, 
  confirmMessage = "削除しますか？" 
}: SwipeableItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const x = useMotionValue(0);
  const deleteOpacity = useTransform(x, [-100, -50, 0], [1, 0.5, 0]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x < -50) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(confirmMessage)) {
      onDelete();
      setIsOpen(false);
    }
  };

  const handleClick = () => {
    if (isOpen) {
      setIsOpen(false);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <div className="relative overflow-hidden mb-3 rounded-2xl touch-pan-y">
      {/* Delete button background */}
      <motion.div 
        className="absolute inset-y-0 right-0 w-24 bg-destructive flex items-center justify-center rounded-r-2xl cursor-pointer"
        style={{ opacity: deleteOpacity }}
        onClick={handleDelete}
      >
        <Trash2 className="text-destructive-foreground w-6 h-6" />
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative bg-card rounded-2xl"
        drag="x"
        dragConstraints={{ left: -80, right: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        animate={{ x: isOpen ? -80 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 40 }}
        onClick={handleClick}
        style={{ x }}
      >
        {children}
      </motion.div>
    </div>
  );
}
