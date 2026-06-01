"use client";

import { motion } from "framer-motion";
import { Camera, MessageCircle, MapPin, Mail, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white neon-text mb-4">Hubungi Kami</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Tetap terhubung dengan Vanguard Class melalui sosial media atau form kontak di bawah ini.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Informasi Kontak</h2>
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Camera className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Instagram</p>
                  <p className="font-medium">@vanguard.x.rpl2</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-green-400 transition-colors group">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-green-400/20 transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">WhatsApp (Ketua Kelas)</p>
                  <p className="font-medium">+62 812-3456-7890</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-blue-400 transition-colors group">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-blue-400/20 transition-colors">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a5.63 5.63 0 0 1-1.04-.1z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">TikTok</p>
                  <p className="font-medium">@vanguard_class</p>
                </div>
              </a>
              <div className="flex items-center gap-4 text-gray-300 group">
                <div className="p-3 bg-white/5 rounded-full">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Lokasi</p>
                  <p className="font-medium">SMKN 1 PACITAN, Jawa Timur</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-6 rounded-2xl neon-border"
        >
          <h2 className="text-xl font-bold text-white mb-6">Kirim Pesan</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Nama</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Nama Anda" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Pesan</label>
              <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Pesan Anda..." />
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 px-4 rounded-xl transition-all hover:scale-[1.02]">
              <Send className="w-4 h-4" />
              Kirim Pesan
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
