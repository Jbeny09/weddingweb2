import { motion } from "framer-motion";
import { useState } from "react";
import couplePhoto from "@/assets/couple-photo.jpg";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Using the same photo for demo, in real app you'd have multiple photos
  const photos = [
    { id: 1, src: couplePhoto, alt: "Laras & Lutfi 1" },
    { id: 2, src: couplePhoto, alt: "Laras & Lutfi 2" },
    { id: 3, src: couplePhoto, alt: "Laras & Lutfi 3" },
    { id: 4, src: couplePhoto, alt: "Laras & Lutfi 4" },
    { id: 5, src: couplePhoto, alt: "Laras & Lutfi 5" },
    { id: 6, src: couplePhoto, alt: "Laras & Lutfi 6" },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Our Moments</p>
          <h2 className="section-title">Galeri Foto</h2>
          <div className="divider-ornament">
            <span className="text-primary text-2xl">❦</span>
          </div>
        </motion.div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              onClick={() => setSelectedImage(photo.src)}
              className="relative cursor-pointer overflow-hidden rounded-lg aspect-[3/4] group"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-6 cursor-pointer"
          >
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={selectedImage}
              alt="Gallery"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;
