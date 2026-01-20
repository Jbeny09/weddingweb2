import { motion, AnimatePresence } from "framer-motion";
import { Mail } from "lucide-react";
import couplePhoto from "@/assets/couple-photo.jpg";
import weddingBg from "@/assets/wedding-bg.jpg";

interface CoverSectionProps {
  isOpen: boolean;
  onOpen: () => void;
  guestName?: string;
}

const CoverSection = ({ isOpen, onOpen, guestName = "Tamu Undangan" }: CoverSectionProps) => {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="fixed inset-0 z-50 overflow-y-auto"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.1,
            transition: { duration: 0.8, ease: "easeInOut" }
          }}
        >
          {/* Background */}
          <div 
            className="fixed inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${weddingBg})` }}
          >
            <div className="absolute inset-0 overlay-light" />
          </div>

          {/* Content */}
          <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-6">
            {/* Couple Photo */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-4"
            >
              <div className="relative inline-block">
                <div className="absolute -inset-2 rounded-lg bg-gradient-to-br from-gold-light via-gold to-gold-dark opacity-30 blur-sm" />
                <img
                  src={couplePhoto}
                  alt="Laras & Lutfi"
                  className="relative w-32 h-44 md:w-40 md:h-52 object-cover rounded-lg shadow-elegant"
                />
              </div>
            </motion.div>

            {/* Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-heading text-base md:text-lg text-muted-foreground tracking-widest mb-1"
            >
              The Wedding of
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-display text-4xl md:text-6xl text-shimmer mb-2"
            >
              Laras & Lutfi
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="font-heading text-base md:text-lg text-foreground tracking-wider mb-5"
            >
              Sabtu, 07 Februari 2026
            </motion.p>

            {/* Guest Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mb-5"
            >
              <p className="font-body text-xs text-muted-foreground mb-0.5">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="font-heading text-xl md:text-2xl italic text-foreground">
                {guestName}
              </p>
              <p className="font-body text-xs text-muted-foreground mt-0.5">
                Di Tempat
              </p>
            </motion.div>

            {/* Open Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              onClick={onOpen}
              className="btn-gold pulse-ring inline-flex items-center gap-2 text-sm px-6 py-2.5"
            >
              <Mail size={20} />
              <span>Buka Undangan</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CoverSection;
