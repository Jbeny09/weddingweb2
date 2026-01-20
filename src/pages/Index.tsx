import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CoverSection from "@/components/wedding/CoverSection";
import HeroSection from "@/components/wedding/HeroSection";
import EventSection from "@/components/wedding/EventSection";
import GallerySection from "@/components/wedding/GallerySection";
import LoveStorySection from "@/components/wedding/LoveStorySection";
import WishesSection from "@/components/wedding/WishesSection";
import GiftSection from "@/components/wedding/GiftSection";
import FooterSection from "@/components/wedding/FooterSection";
import FloatingHearts from "@/components/wedding/FloatingHearts";
import MusicPlayer from "@/components/wedding/MusicPlayer";

const Index = () => {
  const [isOpen, setIsOpen] = useState(false);

  // You can pass guest name via URL params in production
  const guestName = "Monica Putri";

  return (
    <div className="relative min-h-screen bg-background">
      {/* Cover/Invitation Opening */}
      <CoverSection 
        isOpen={isOpen} 
        onOpen={() => setIsOpen(true)} 
        guestName={guestName}
      />

      {/* Main Content - Only visible after opening invitation */}
      <AnimatePresence>
        {isOpen && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {/* Floating Hearts Background */}
            <FloatingHearts />

            {/* Music Player */}
            <MusicPlayer />

            {/* Sections */}
            <HeroSection />
            <EventSection />
            <GallerySection />
            <LoveStorySection />
            <WishesSection />
            <GiftSection />
            <FooterSection />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
