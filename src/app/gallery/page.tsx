"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const CATEGORY_ORDER = ["Kegiatan", "Lomba", "Event"] as const;
type GalleryCategory = (typeof CATEGORY_ORDER)[number];

const DEFAULT_CATEGORY: GalleryCategory = "Kegiatan";

interface GalleryItem {
  _id: string;
  title: string;
  imageUrl: string;
  category?: string;
  description?: string;
}

const normalizeCategory = (category?: string): GalleryCategory => {
  if (category && CATEGORY_ORDER.includes(category as GalleryCategory)) {
    return category as GalleryCategory;
  }
  return DEFAULT_CATEGORY;
};

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data for preview, in real app fetch from /api/gallery
  useEffect(() => {
    // fetch("/api/gallery")
    //   .then(res => res.json())
    //   .then(data => setItems(data))
    //   .finally(() => setLoading(false));
    
    setTimeout(() => {
      setItems([
        { _id: "1", title: "Study Tour", category: "Kegiatan", imageUrl: "https://images.unsplash.com/photo-1523580494112-7476579cdb8d?q=80&w=600&auto=format&fit=crop", description: "Kegiatan study tour kelas." },
        { _id: "2", title: "Coding Bootcamp", category: "Kegiatan", imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop", description: "Sesi coding bersama." },
        { _id: "3", title: "Lomba 17 Agustus", category: "Lomba", imageUrl: "https://images.unsplash.com/photo-1511649475669-e288648b2339?q=80&w=600&auto=format&fit=crop", description: "Juara 1 tarik tambang!" },
        { _id: "4", title: "Praktek Server", category: "Kegiatan", imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop", description: "Setup jaringan komputer." },
        { _id: "5", title: "Bukber", category: "Event", imageUrl: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600&auto=format&fit=crop", description: "Buka bersama bulan Ramadhan." },
        { _id: "6", title: "Presentasi Proyek", category: "Kegiatan", imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop", description: "Presentasi hasil projek tim." },
        { _id: "7", title: "Turnamen E-Sport", category: "Lomba", imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop", description: "Kompetisi antar kelas." },
        { _id: "8", title: "Class Meeting", category: "Event", imageUrl: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=600&auto=format&fit=crop", description: "Acara kebersamaan akhir semester." },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const groupedItems = useMemo(() => {
    const groups: Record<GalleryCategory, GalleryItem[]> = {
      Kegiatan: [],
      Lomba: [],
      Event: [],
    };

    items.forEach((item) => {
      const category = normalizeCategory(item.category);
      groups[category].push({ ...item, category });
    });

    return groups;
  }, [items]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white neon-text mb-4">Gallery Kelas</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Dokumentasi kegiatan dan momen kebersamaan Vanguard Class.</p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-10">
          {CATEGORY_ORDER.map((category, sectionIndex) => {
            const categoryItems = groupedItems[category];

            return (
              <motion.section
                key={category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl md:text-2xl font-bold text-white">
                    {category}
                  </h2>
                  <span className="text-xs sm:text-sm text-gray-400">
                    {categoryItems.length} foto
                  </span>
                </div>

                {categoryItems.length === 0 ? (
                  <div className="glass-panel rounded-2xl border border-white/10 px-5 py-6 text-sm text-gray-400">
                    Belum ada foto di kategori ini.
                  </div>
                ) : (
                  <div className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 pr-2 [scrollbar-width:thin] [scrollbar-color:var(--primary)_transparent]">
                    {categoryItems.map((item, index) => (
                      <motion.article
                        key={item._id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: sectionIndex * 0.08 + index * 0.03 }}
                        className="glass-panel group relative shrink-0 snap-start rounded-xl overflow-hidden border border-white/10 hover:border-primary/60 transition-colors w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-2.5 py-2">
                          <h3 className="text-[11px] sm:text-xs md:text-sm font-semibold text-white leading-snug line-clamp-2">
                            {item.title}
                          </h3>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                )}
              </motion.section>
            );
          })}
        </div>
      )}
    </div>
  );
}
