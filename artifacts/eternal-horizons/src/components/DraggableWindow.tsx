import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  defaultX: number;
  defaultY: number;
  width?: number;
  height?: number;
  children: ReactNode;
  icon?: string;
}

export default function DraggableWindow({
  title,
  isOpen,
  onClose,
  defaultX,
  defaultY,
  width,
  height,
  children,
  icon
}: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          drag
          dragMomentum={false}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="panel absolute flex flex-col shadow-2xl z-50 pointer-events-auto"
          style={{ 
            left: defaultX, 
            top: defaultY, 
            width: width || 220, 
            height: height,
            boxShadow: '0 10px 40px rgba(0,0,0,0.8)'
          }}
          dragConstraints={{ left: 0, top: 0, right: window.innerWidth - (width || 220), bottom: window.innerHeight - 100 }}
          // @ts-expect-error dragHandle is supported in framer-motion despite types
          dragHandle=".window-drag-handle"
        >
          <div className="panel-header window-drag-handle cursor-move flex justify-between items-center bg-black/60" style={{ padding: '4px 6px' }}>
            <div className="flex items-center gap-1">
              {icon && <span>{icon}</span>}
              <span>{title}</span>
            </div>
            <button 
              onClick={onClose} 
              onPointerDownCapture={e => e.stopPropagation()}
              className="text-[hsl(0,70%,60%)] hover:text-[hsl(0,80%,70%)] font-bold px-1"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 bg-black/40" onPointerDownCapture={e => e.stopPropagation()}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
