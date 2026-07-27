import React from 'react';
import { Waves, Sparkles, ShoppingBag, ArrowRight, CheckCircle } from 'lucide-react';
import seafoodHeroImg from '../assets/images/specialty_seafood_1785141622080.jpg';

interface SeafoodLiveTankProps {
  onOpenReservation: () => void;
  onOpenMenu: () => void;
}

export const SeafoodLiveTank: React.FC<SeafoodLiveTankProps> = ({
  onOpenReservation,
  onOpenMenu,
}) => {
  const liveTankItems = [
    {
      name: 'Tôm Hùm Bông Alaska',
      price: '1.450.000 VNĐ / kg',
      status: 'Bơi sống béo ngậy',
      origin: 'Bể Kính Nhập Khẩu',
      prepOptions: ['Bỏ lò phô mai Mozzarella Ý', 'Hấp bia Heineken', 'Nướng mỡ hành'],
      image: seafoodHeroImg,
    },
    {
      name: 'Cua Gạch Cà Mau VIP',
      price: '750.000 VNĐ / kg',
      status: 'Gạch đầy 100%',
      origin: 'Bể Kính Cà Mau',
      prepOptions: ['Sốt trứng muối Hoàng Gia', 'Rang me Hà Thành', 'Hấp sả ớt'],
      image: 'https://images.unsplash.com/photo-1553659971-f01207815844?auto=format&fit=crop&q=80&w=800',
    },
    {
      name: 'Mực Lá Côn Đảo Tươi Sống',
      price: '380.000 VNĐ / đĩa',
      status: 'Mới về trong ngày',
      origin: 'Côn Đảo',
      prepOptions: ['Nhúng giấm rượu nếp', 'Hấp gừng sả', 'Nướng sa tế cay'],
      image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&q=80&w=800',
    },
    {
      name: 'Hàu Sữa Phú Quốc Bơi Bể',
      price: '240.000 VNĐ / đĩa 6 con',
      status: 'Béo tròn bùi ngậy',
      origin: 'Phú Quốc',
      prepOptions: ['Ăn sống mù tạt', 'Nướng mỡ hành phô mai', 'Hấp thái'],
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <section id="seafood-tank" className="py-20 bg-gradient-to-b from-zinc-950 via-cyan-950/20 to-zinc-950 border-t border-cyan-900/30 text-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Waves className="w-4 h-4 animate-pulse" />
            <span>Đại Dương Tại Bàn</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-zinc-100">
            Hệ Thống Bể Hải Sản Tươi Sống Sức Sống 100%
          </h2>
          <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">
            Mọi hải sản được nuôi dưỡng trong môi trường nước biển sinh thái tiêu chuẩn quốc tế. Thực khách tự do tự tay vớt tôm cua cá trực tiếp tại bể trước khi bếp trưởng thực hiện chế biến.
          </p>
        </div>

        {/* Live Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {liveTankItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-zinc-900/90 border border-cyan-900/50 hover:border-cyan-400/60 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group transition-all"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-cyan-950/90 text-cyan-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-cyan-500/30 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    {item.status}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-serif font-bold text-base text-zinc-100 group-hover:text-cyan-300 transition-colors">
                    {item.name}
                  </h3>
                  <div className="text-xs text-amber-400 font-extrabold">{item.price}</div>
                  <div className="text-[11px] text-zinc-400">Nguồn gốc: {item.origin}</div>

                  <div className="pt-2 border-t border-zinc-800 space-y-1">
                    <span className="text-[10px] text-zinc-400 font-bold uppercase block">Tùy chọn chế biến:</span>
                    {item.prepOptions.map((opt, oIdx) => (
                      <div key={oIdx} className="text-[11px] text-zinc-300 flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  onClick={onOpenReservation}
                  className="w-full py-2.5 rounded-xl bg-cyan-950 hover:bg-cyan-500 hover:text-zinc-950 text-cyan-300 font-bold text-xs border border-cyan-500/40 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Đặt Bàn Vớt Hải Sản Sống</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Live Tank Guarantee banner */}
        <div className="bg-gradient-to-r from-cyan-950/80 via-zinc-950 to-zinc-950 border border-cyan-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0 border border-cyan-500/40">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-zinc-100">Cam Kết Chất Lượng Tươi Sống 1 Đổi 1</h4>
              <p className="text-xs text-zinc-400">Nếu hải sản phục vụ không đạt độ bơi sống tươi rói, Sơn Hải Vương sẵn sàng chế biến lại con khác hoàn toàn miễn phí.</p>
            </div>
          </div>

          <button
            onClick={onOpenMenu}
            className="shrink-0 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs shadow-lg shadow-cyan-500/20"
          >
            Xem Bảng Giá Hải Sản
          </button>
        </div>

      </div>
    </section>
  );
};
