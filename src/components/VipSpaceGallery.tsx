import React, { useState } from 'react';
import { Sparkles, Users, Mic, Tv, Award, ChevronRight, Eye } from 'lucide-react';
import { VIP_ROOMS } from '../data/restaurantData';

interface VipSpaceGalleryProps {
  onOpenReservation: () => void;
}

export const VipSpaceGallery: React.FC<VipSpaceGalleryProps> = ({ onOpenReservation }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'vip' | 'garden' | 'hall'>('all');
  const [activePhotoModal, setActivePhotoModal] = useState<string | null>(null);

  const spaces = [
    {
      id: 'space-01',
      category: 'vip',
      name: 'Phòng VIP Hoàng Gia 01',
      capacity: '10 - 20 Khách',
      image: VIP_ROOMS[0].image,
      features: ['Dàn âm thanh Karaoke JBL chuyên nghiệp', 'Phục vụ riêng 1-on-1', 'Nhà vệ sinh riêng'],
    },
    {
      id: 'space-02',
      category: 'vip',
      name: 'Phòng VIP Sơn Thủy 02',
      capacity: '6 - 12 Khách',
      image: VIP_ROOMS[1].image,
      features: ['Bàn tròn xoay thông minh', 'Lọc không khí khử mùi cao cấp', 'Trang trí tiệc miễn phí'],
    },
    {
      id: 'space-03',
      category: 'garden',
      name: 'Sân Vườn Sương Mù Bể Cá KOI',
      capacity: 'Chứa tới 120 Khách',
      image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1000',
      features: ['Không gian thoáng đãng ngoài trời', 'Hồ cá KOI Nhật Bản 100m3', 'Âm nhạc acoustic êm dịu'],
    },
    {
      id: 'space-04',
      category: 'hall',
      name: 'Đại Yến Sảnh (Sự Kiện & Sinh Nhật)',
      capacity: 'Chứa tới 200 Khách',
      image: VIP_ROOMS[2].image,
      features: ['Màn hình LED 150 inch', 'Sân khấu trang trí tiệc trọn gói', 'Bàn tiệc tròn Fine Dining'],
    },
  ];

  const filteredSpaces = spaces.filter((s) => {
    if (selectedCategory === 'all') return true;
    return s.category === selectedCategory;
  });

  return (
    <section id="vip-spaces" className="py-20 bg-zinc-950 border-t border-zinc-800 text-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Không Gian Đội Ngũ Fine Dining</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-zinc-100">
            Phòng VIP & Không Gian Đắng Cấp
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
            Thiết kế kiến trúc hiện đại kết hợp đường nét thuần Việt sang trọng, mang lại sự riêng tư tối đa cho các buổi tiếp khách, tiệc gia đình hay sự kiện công ty.
          </p>
        </div>

        {/* Space Category Filter Tabs */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-zinc-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            Tất Cả Không Gian
          </button>
          <button
            onClick={() => setSelectedCategory('vip')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              selectedCategory === 'vip'
                ? 'bg-amber-500 text-zinc-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            Phòng VIP Riêng Tư (Karaoke)
          </button>
          <button
            onClick={() => setSelectedCategory('garden')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              selectedCategory === 'garden'
                ? 'bg-amber-500 text-zinc-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            Sân Vườn Cá KOI
          </button>
          <button
            onClick={() => setSelectedCategory('hall')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              selectedCategory === 'hall'
                ? 'bg-amber-500 text-zinc-950'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            Sảnh Tiệc Lớn
          </button>
        </div>

        {/* Space Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredSpaces.map((space) => (
            <div
              key={space.id}
              className="bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group transition-all"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={space.image}
                  alt={space.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

                <span className="absolute top-4 left-4 bg-zinc-950/90 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
                  {space.capacity}
                </span>

                <button
                  onClick={() => setActivePhotoModal(space.image)}
                  className="absolute bottom-4 right-4 p-2.5 bg-zinc-950/80 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 rounded-xl border border-zinc-700 backdrop-blur-md transition-colors"
                  title="Phóng to ảnh"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                    {space.name}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-zinc-800 text-xs text-zinc-300">
                  {space.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 bg-zinc-950 p-2 rounded-lg border border-zinc-800">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="line-clamp-1">{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onOpenReservation}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-zinc-950 font-bold text-xs hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <span>Đặt Giữ Không Gian Này</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Photo Lightbox Modal */}
      {activePhotoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md animate-fadeIn" onClick={() => setActivePhotoModal(null)}>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhotoModal}
              alt="Space detail"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl border border-amber-500/40 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
};
