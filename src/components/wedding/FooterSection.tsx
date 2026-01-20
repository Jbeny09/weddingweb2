import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        {/* Quote */}
        <p className="font-heading text-lg md:text-xl italic text-muted-foreground mb-8 leading-relaxed">
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang."
        </p>
        <p className="font-heading text-sm text-primary mb-12">— QS. Ar-Rum: 21</p>

        {/* Names */}
        <h2 className="font-display text-4xl md:text-5xl text-shimmer mb-6">
          Laras & Lutfi
        </h2>

        {/* Thank You */}
        <p className="font-heading text-lg text-foreground mb-2">
          Terima Kasih
        </p>
        <p className="font-body text-sm text-muted-foreground mb-8">
          Atas kehadiran dan doa restu Anda, kami mengucapkan terima kasih yang sebesar-besarnya.
        </p>

        {/* Heart Icon */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10"
        >
          <Heart className="text-primary" fill="currentColor" />
        </motion.div>

        {/* Copyright */}
        <p className="font-body text-xs text-muted-foreground mt-12">
          Made with ❤️ by Lovable
        </p>
      </motion.div>
    </footer>
  );
};

export default FooterSection;
