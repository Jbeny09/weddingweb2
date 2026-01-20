import { motion } from "framer-motion";
import { Copy, Gift, Check } from "lucide-react";
import { useState } from "react";

const GiftSection = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const accounts = [
    {
      bank: "Bank Central Asia (BCA)",
      accountNumber: "1234567890",
      accountName: "Laras Setiawati",
    },
    {
      bank: "Bank Mandiri",
      accountNumber: "0987654321",
      accountName: "Lutfi Firmansyah",
    },
  ];

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="py-20 px-6 bg-secondary/50">
      <div className="max-w-3xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-subtitle">Wedding Gift</p>
          <h2 className="section-title">Kado Pernikahan</h2>
          <div className="divider-ornament">
            <span className="text-primary text-2xl">❦</span>
          </div>
          <p className="font-body text-muted-foreground mt-4 max-w-md mx-auto">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberikan tanda kasih, kami menyediakan informasi berikut.
          </p>
        </motion.div>

        {/* Gift Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring" }}
          className="flex justify-center mb-10"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-float">
            <Gift size={40} className="text-primary" />
          </div>
        </motion.div>

        {/* Bank Accounts */}
        <div className="space-y-4">
          {accounts.map((account, index) => (
            <motion.div
              key={account.bank}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-wedding"
            >
              <div className="text-center">
                <p className="font-heading text-lg font-semibold text-foreground mb-1">
                  {account.bank}
                </p>
                <p className="font-body text-sm text-muted-foreground mb-3">
                  a.n. {account.accountName}
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="font-heading text-2xl tracking-wider text-primary">
                    {account.accountNumber}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => copyToClipboard(account.accountNumber, index)}
                    className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {copiedIndex === index ? (
                      <Check size={18} />
                    ) : (
                      <Copy size={18} />
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GiftSection;
