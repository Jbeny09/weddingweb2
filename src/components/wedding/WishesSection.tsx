import { motion } from "framer-motion";
import { useState } from "react";
import { Send, User } from "lucide-react";

interface Wish {
  id: number;
  name: string;
  message: string;
  timestamp: Date;
}

const WishesSection = () => {
  const [wishes, setWishes] = useState<Wish[]>([
    {
      id: 1,
      name: "Budi Santoso",
      message: "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, wa rahmah. Bahagia selalu ya! 💕",
      timestamp: new Date("2026-01-15"),
    },
    {
      id: 2,
      name: "Ani Wijaya",
      message: "Happy wedding Laras & Lutfi! Semoga pernikahan kalian penuh berkah dan kebahagiaan hingga akhir hayat.",
      timestamp: new Date("2026-01-16"),
    },
    {
      id: 3,
      name: "Dewi Lestari",
      message: "Congratulations! Wishing you both a lifetime of love and happiness. Langgeng terus ya! 🎉",
      timestamp: new Date("2026-01-17"),
    },
  ]);

  const [formData, setFormData] = useState({ name: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.message.trim()) {
      const newWish: Wish = {
        id: wishes.length + 1,
        name: formData.name,
        message: formData.message,
        timestamp: new Date(),
      };
      setWishes([newWish, ...wishes]);
      setFormData({ name: "", message: "" });
    }
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Send Your Wishes</p>
          <h2 className="section-title">Ucapan & Doa</h2>
          <div className="divider-ornament">
            <span className="text-primary text-2xl">❦</span>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="card-wedding mb-10"
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block font-heading text-sm text-foreground mb-2">
                Nama Anda
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Masukkan nama Anda"
                className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div>
              <label htmlFor="message" className="block font-heading text-sm text-foreground mb-2">
                Ucapan & Doa
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tulis ucapan dan doa untuk kedua mempelai..."
                rows={4}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gold w-full flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Kirim Ucapan
            </motion.button>
          </div>
        </motion.form>

        {/* Wishes List */}
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
          {wishes.map((wish, index) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="card-wedding"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-heading text-lg font-semibold text-foreground">
                      {wish.name}
                    </h4>
                    <span className="font-body text-xs text-muted-foreground">
                      {wish.timestamp.toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {wish.message}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WishesSection;
