import React, { useState } from 'react';
import { Calendar, Users, MapPin, Sparkles, UtensilsCrossed, ShieldCheck, Star, Award, ChevronRight, Waves } from 'lucide-react';
import heroBg from '../assets/images/hero_banquet_luxury_1785141582141.jpg';
import { BRANCHES } from '../data/restaurantData';

interface HeroProps {
  onOpenReservationWithData: (initialData: { branchId: string; date: string; guests: number }) => void;
  onOpenAiSommelier: () => void;
  onOpenMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenReservationWithData,
  onOpenAiSommelier,
  onOpenMenu,
}) => {
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0].id);
  const [guestCount, setGuestCount] = useState(4);
  const [bookingDate, setBookingDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenReservationWithData({
      branchId: selectedBranch,
      date: bookingDate,
      guests: guestCount,
    });
  };

  return (
    <section id="hero" className="relative min-h-[85vh] flex flex-col justify-center bg-zinc-950 overflow-hidden pt-6 pb-16">
      {/* Background Image Layer with Luxury Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Dê Vườn Xoài Luxury Banquet"
          className="w-full h-full object-cover object-center opacity-40 scale-105 transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(9,9,11,0.8)_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Story & Headline */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top VIP Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-900/30 to-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Hệ Thống Nhà Hàng Fine Dining Cao Cấp</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-100 tracking-tight leading-[1.15]">
              Hương Vị Tam Đại <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
                Dê Núi • Gà Đồi • Hải Sản
              </span>
            </h1>

            {/* Sub-description */}
            <p className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Trải nghiệm ẩm thực thượng hạng với nguyên liệu chuẩn nguồn gốc: Dê núi đá Ninh Bình ủ trấu, Gà ri thả đồi nướng lu đất sét và Hải sản tươi sống bắt trực tiếp tại bể kính đại dương.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-ai-btn"
                onClick={onOpenAiSommelier}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-900 via-amber-950 to-zinc-900 border border-amber-500/50 text-amber-200 font-semibold text-sm hover:border-amber-400 hover:scale-105 shadow-xl transition-all"
              >
                <Sparkles className="w-5 h-5 text-amber-400 animate-spin-slow" />
                <span>Nhờ AI Tư Vấn Thực Đơn Tiệc</span>
              </button>

              <button
                id="hero-menu-btn"
                onClick={onOpenMenu}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900/90 border border-zinc-700 text-zinc-200 font-semibold text-sm hover:text-amber-300 hover:border-amber-500/50 hover:bg-zinc-800 transition-all"
              >
                <UtensilsCrossed className="w-4 h-4 text-amber-400" />
                <span>Xem Thực Đơn Fine Dining</span>
              </button>
            </div>

            {/* Highlights Bar */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-zinc-800/80">
              <div className="space-y-1 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-bold font-serif text-amber-400">03+</div>
                <div className="text-xs text-zinc-400 font-medium">Chi nhánh VIP tại Nghệ An</div>
              </div>
              <div className="space-y-1 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-bold font-serif text-amber-400">100%</div>
                <div className="text-xs text-zinc-400 font-medium">Hải sản sống bơi bể</div>
              </div>
              <div className="space-y-1 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-bold font-serif text-amber-400">36+</div>
                <div className="text-xs text-zinc-400 font-medium">Phòng VIP Karaoke đẳng cấp</div>
              </div>
              <div className="space-y-1 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="font-bold text-lg">4.9/5</span>
                </div>
                <div className="text-xs text-zinc-400 font-medium">10,000+ Lượt đánh giá</div>
              </div>
            </div>

          </div>

          {/* Right Column: Quick Interactive Booking Widget */}
          <div className="lg:col-span-5">
            <div className="bg-zinc-900/90 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div>
                  <h3 className="font-serif text-xl font-bold text-zinc-100 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-amber-400" />
                    Đặt Bàn Giữ Chỗ Fast-Pass
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Xác nhận giữ bàn VIP & ưu đãi chỉ trong 30 giây</p>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/30 uppercase animate-pulse">
                  Đang mở cửa
                </span>
              </div>

              <form onSubmit={handleQuickSubmit} className="space-y-4">
                {/* Branch Selection */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    Chọn Chi Nhánh
                  </label>
                  <select
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-amber-500 transition-colors"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({b.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Date Input */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      Ngày Đặt Bàn
                    </label>
                    <input
                      type="date"
                      value={bookingDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  {/* Guests Input */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      Số Lượng Khách
                    </label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-amber-500 transition-colors"
                    >
                      {[2, 3, 4, 6, 8, 10, 12, 15, 20, 30, 50].map((num) => (
                        <option key={num} value={num}>
                          {num} Người {num >= 8 ? '(Phòng VIP)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Quick Booking */}
                <button
                  type="submit"
                  id="hero-quick-submit-btn"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-zinc-950 font-bold text-sm shadow-xl shadow-amber-600/30 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Tiếp Tục Chọn Phòng & Món Ăn</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              <div className="pt-2 text-center border-t border-zinc-800">
                <p className="text-[11px] text-zinc-400 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Giữ bàn miễn phí 100% • Không mất phí hủy • Phản hồi trong 5 phút
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
