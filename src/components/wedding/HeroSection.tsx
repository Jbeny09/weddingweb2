import { motion } from "framer-motion";
import CountdownTimer from "./CountdownTimer";
import couplePhoto from "@/assets/couple-photo.jpg";

const HeroSection = () => {
  const weddingDate = new Date("2026-02-07T08:00:00");

  return (
    <section className="min-h-screen flex flex-col items-center justify-center py-20 px-6 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-full animate-pulse-soft" />
      <div className="absolute bottom-40 right-10 w-24 h-24 border border-primary/20 rounded-full animate-pulse-soft" style={{ animationDelay: "1s" }} />

      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <p className="section-subtitle mb-4">Dengan memohon rahmat dan ridho Allah SWT</p>
          <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-2">
            Kami mengundang Bapak/Ibu/Saudara/i
          </h2>
          <p className="font-heading text-xl text-muted-foreground">
            untuk menghadiri pernikahan kami
          </p>
        </motion.div>

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            {/* Laras */}
            <div className="text-center">
              <h3 className="font-display text-5xl md:text-6xl text-primary mb-2">Laras</h3>
              <p className="font-heading text-lg text-muted-foreground">Laras Setiawati</p>
              <p className="font-body text-sm text-muted-foreground mt-1">
                Putri dari Bpk. Beni Setia Budi & Ibu Harfidanellyta
              </p>
            </div>

            {/* Ampersand */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="font-display text-6xl md:text-7xl text-primary/60"
            >
              &
            </motion.div>

            {/* Lutfi */}
            <div className="text-center">
              <h3 className="font-display text-5xl md:text-6xl text-primary mb-2">Lutfi</h3>
              <p className="font-heading text-lg text-muted-foreground">Lutfi Firmansyah</p>
              <p className="font-body text-sm text-muted-foreground mt-1">
                Putra dari Bpk. Alm. Syainul Irwan & Ibu Yusnizar Heniwati, S.St., M.Hum., Ph.D
              </p>
            </div>
          </div>
        </motion.div>

        {/* Couple Photo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16"
        >
          <div className="relative inline-block">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-gold-light/30 via-transparent to-gold/30 blur-xl" />
            <img
              src={couplePhoto}
              alt="Laras & Lutfi"
              className="relative w-56 h-72 md:w-64 md:h-80 object-cover rounded-2xl shadow-elegant mx-auto"
            />
          </div>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="section-subtitle mb-6">Menghitung Hari</p>
          <CountdownTimer targetDate={weddingDate} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
