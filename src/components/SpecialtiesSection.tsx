import React from 'react';
import { Flame, Sparkles, Shield, ArrowRight, Waves, Compass, Award } from 'lucide-react';
import goatImg from '../assets/images/specialty_goat_1785141594629.jpg';
import chickenImg from '../assets/images/specialty_chicken_1785141610147.jpg';
import seafoodImg from '../assets/images/specialty_seafood_1785141622080.jpg';

interface SpecialtiesSectionProps {
  onSelectCategoryFilter: (category: 'goat' | 'chicken' | 'seafood') => void;
}

export const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({ onSelectCategoryFilter }) => {
  const pillars = [
    {
      id: 'goat' as const,
      title: 'Đặc Sản Dê Núi Đá Ninh Bình',
      badge: 'Nguồn Dê Núi Ninh Bình',
      subtitle: 'Thịt thơm mọng, da giòn bùi, công thức bí truyền',
      image: goatImg,
      description: 'Dê núi đá Ninh Bình được chăn thả tự nhiên trên các triền núi đá vôi, ăn thảo mộc dại nên thịt săn chắc, hoàn toàn không hôi. Đội ngũ Bếp trưởng chế biến 12 món dê độc đáo như Dê ủ trấu, Dê tái chanh, Dê nướng tảng rựa mận và Lẩu dê Tứ Xuyên.',
      features: ['Dê núi chăn thả tự nhiên 100%', 'Kỹ thuật ủ trấu giữ độ hồng mọng', 'Chấm mắm tôm gia truyền riềng sả'],
      signatureDish: 'Dê Núi Ủ Trấu Thượng Hạng',
      price: '380.000 VNĐ / đĩa'
    },
    {
      id: 'chicken' as const,
      title: 'Gà Đồi Chạy Bộ & Gà Đông Tảo VIP',
      badge: 'Gà Ri Thả Đồi Phú Thọ',
      subtitle: 'Da giòn da kim tốn, thịt dai ngọt đượm vị núi rừng',
      image: chickenImg,
      description: 'Tuyển chọn những con gà ri thả đồi khỏe mạnh, chạy bộ trên nương nương. Thịt gà dai thơm tự nhiên được nướng lu đất sét than củi, hấp lá chanh rừng hoặc ủ muối hoa tiêu, ăn kèm xôi nếp nương bọc mật ngon quên lối về.',
      features: ['Thả đồi tự nhiên > 180 ngày', 'Nướng lu đất sét đất nung cổ truyền', 'Gà Đông Tảo thuần chủng chân to'],
      signatureDish: 'Gà Nướng Lu Đất Sét & Xôi Bó Mật',
      price: '450.000 VNĐ / con'
    },
    {
      id: 'seafood' as const,
      title: 'Hải Sản Tươi Sống Bơi Bể Kính',
      badge: 'Đại Dương Thu Nhỏ',
      subtitle: 'Bắt trực tiếp tại bể, cân tươi sống & chế biến tại chỗ',
      image: seafoodImg,
      description: 'Hệ thống bể kính sinh thái duy trì nhiệt độ và độ mặn đại dương chuẩn 100%. Tôm hùm Alaska, Cua gạch Cà Mau, Hàu sữa Phú Quốc, Mực lá Côn Đảo... luôn bơi lội khỏe mạnh. Thực khách tự do bắt hải sản và yêu cầu đầu bếp chế biến.',
      features: ['Hệ thống bể kính sinh thái khép kín', 'Chế biến phô mai Ý / sốt trứng muối / nhúng giấm', 'Cam kết 1 đổi 1 nếu không đạt tươi sống'],
      signatureDish: 'Tôm Hùm Alaska Bỏ Lò Phô Mai',
      price: '1.250.000 VNĐ / con'
    }
  ];

  return (
    <section id="specialties" className="py-20 bg-zinc-950 border-t border-amber-900/30 relative overflow-hidden">
      {/* Decorative ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Tinh Hoa Ẩm Thực Việt</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-100 tracking-tight">
            Tam Đại Đặc Sản <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
              Làm Nên Thương Hiệu Sơn Hải Vương
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            Sự hòa quyện tuyệt vời giữa nguyên liệu tươi ngon chọn lọc từ Núi Đá (Sơn) và Hải Sản Tươi Sống Đại Dương (Hải), qua bàn tay nghệ nhân của Bếp Trưởng 20 năm kinh nghiệm.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {pillars.map((item) => (
            <div
              key={item.id}
              className="group bg-zinc-900/80 border border-zinc-800 hover:border-amber-500/50 rounded-2xl overflow-hidden shadow-2xl hover:shadow-amber-900/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image & Badge Header */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  <span className="absolute top-4 left-4 bg-zinc-950/90 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30 backdrop-blur-md">
                    {item.badge}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-amber-400/90 font-medium mt-1">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-light">
                    {item.description}
                  </p>

                  {/* Bullet points */}
                  <ul className="space-y-2 pt-2 border-t border-zinc-800">
                    {item.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Action Area */}
              <div className="p-6 pt-0 space-y-3">
                <div className="bg-zinc-950/80 p-3 rounded-xl border border-zinc-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-400 uppercase font-semibold block">Món Best-Seller:</span>
                    <span className="text-xs font-bold text-amber-200">{item.signatureDish}</span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-400">{item.price}</span>
                </div>

                <button
                  id={`select-pillar-${item.id}`}
                  onClick={() => {
                    onSelectCategoryFilter(item.id);
                    const el = document.getElementById('menu');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-amber-300 font-bold text-xs transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>Khám Phá Menu {item.id === 'goat' ? 'Dê Núi' : item.id === 'chicken' ? 'Gà Đồi' : 'Hải Sản'}</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
