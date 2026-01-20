import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const LoveStorySection = () => {
  const stories = [
    {
      year: "2020",
      title: "Pertama Bertemu",
      description: "Kami pertama kali bertemu di sebuah acara kampus. Saat itu, satu senyuman mengubah segalanya.",
    },
    {
      year: "2021",
      title: "Mulai Dekat",
      description: "Dari pertemanan biasa, kami mulai sering menghabiskan waktu bersama dan menemukan banyak kesamaan.",
    },
    {
      year: "2022",
      title: "Resmi Berpacaran",
      description: "Di bawah langit malam berbintang, kami memutuskan untuk memulai perjalanan cinta bersama.",
    },
    {
      year: "2025",
      title: "Lamaran",
      description: "Dengan penuh cinta dan harapan, kami memutuskan untuk melangkah ke jenjang yang lebih serius.",
    },
    {
      year: "2026",
      title: "Hari Bahagia",
      description: "Inilah hari yang kami nantikan, hari di mana kami menjadi satu dalam ikatan suci pernikahan.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Our Journey</p>
          <h2 className="section-title">Kisah Cinta Kami</h2>
          <div className="divider-ornament">
            <span className="text-primary text-2xl">❦</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary/30" />

          {stories.map((story, index) => (
            <motion.div
              key={story.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }`}
            >
              {/* Content */}
              <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                <span className="font-display text-3xl text-primary">{story.year}</span>
                <h3 className="font-heading text-xl font-semibold text-foreground mt-2 mb-2">
                  {story.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {story.description}
                </p>
              </div>

              {/* Center Icon */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-card rounded-full border-4 border-primary flex items-center justify-center z-10">
                <Heart size={16} className="text-primary" fill="currentColor" />
              </div>

              {/* Empty Space */}
              <div className="w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveStorySection;
