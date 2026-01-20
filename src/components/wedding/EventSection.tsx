import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

const EventSection = () => {
  const events = [
    {
      title: "Akad Nikah",
      date: "Sabtu, 07 Februari 2026",
      time: "08.00 s.d. 10.00 WIB",
      venue: "Waroeng Satria",
      address: "Jl. Ksatria No.52, Satria, Kec. Binjai Kota, Kota Binjai, Sumatera Utara",
      mapUrl: "https://maps.google.com/maps?q=Waroeng+Satria+Binjai",
    },
    {
      title: "Resepsi",
      date: "Sabtu, 07 Februari 2026",
      time: "10.00 s.d. 17.00 WIB",
      venue: "Waroeng Satria",
      address: "Jl. Ksatria No.52, Satria, Kec. Binjai Kota, Kota Binjai, Sumatera Utara",
      mapUrl: "https://maps.google.com/maps?q=Waroeng+Satria+Binjai",
    },
  ];

  return (
    <section className="py-20 px-6 bg-secondary/50">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Save The Date</p>
          <h2 className="section-title">Waktu & Tempat</h2>
          <div className="divider-ornament">
            <span className="text-primary text-2xl">❦</span>
          </div>
        </motion.div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="card-wedding text-center"
            >
              <h3 className="font-display text-4xl text-primary mb-6">{event.title}</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-center gap-3 text-foreground">
                  <Calendar size={20} className="text-primary" />
                  <span className="font-heading text-lg">{event.date}</span>
                </div>
                
                <div className="flex items-center justify-center gap-3 text-foreground">
                  <Clock size={20} className="text-primary" />
                  <span className="font-heading text-lg">{event.time}</span>
                </div>
                
                <div className="flex items-start justify-center gap-3 text-foreground">
                  <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-heading text-lg">{event.venue}</p>
                    <p className="font-body text-sm text-muted-foreground">{event.address}</p>
                  </div>
                </div>
              </div>

              <motion.a
                href={event.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-2 border-2 border-primary text-primary rounded-full font-heading tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
              >
                <MapPin size={16} />
                Lihat Lokasi
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventSection;
