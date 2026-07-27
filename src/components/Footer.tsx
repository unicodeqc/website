import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ChevronDown, Award, Send, Utensils } from 'lucide-react';
import { BRANCHES, FAQS } from '../data/restaurantData';

export const Footer: React.FC = () => {
  const [selectedBranchId, setSelectedBranchId] = useState(BRANCHES[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [memberPhone, setMemberPhone] = useState('');
  const [memberSuccess, setMemberSuccess] = useState(false);

  const activeBranch = BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  const handleMemberSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (memberPhone) {
      setMemberSuccess(true);
      setTimeout(() => setMemberSuccess(false), 5000);
      setMemberPhone('');
    }
  };

  return (
    <footer id="branches" className="bg-[#0b0b0b] text-[#f5f2ed] border-t border-[#D4AF37]/20 relative">
      
      {/* Branch Location & Interactive Map Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#D4AF37]/15">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Branch Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="h-[1px] w-6 bg-[#D4AF37]" />
                <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-medium">LOCATIONS</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#f5f2ed]">
                Ghé Thăm Dê Vườn Xoài
              </h3>
              <p className="text-xs text-[#f5f2ed]/50 mt-1 font-light">
                Hệ thống chi nhánh Dê Vườn Xoài phục vụ thực khách tại Nghệ An (TP. Vinh, Cửa Lò, Diễn Châu).
              </p>
            </div>

            {/* Branch Switcher Tabs */}
            <div className="space-y-2">
              {BRANCHES.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBranchId(b.id)}
                  className={`w-full p-4 border text-left transition-all flex items-center justify-between ${
                    selectedBranchId === b.id
                      ? 'bg-[#151515] border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-[#0d0d0d] border-zinc-800 text-[#f5f2ed]/60 hover:text-[#f5f2ed]'
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-sm text-[#f5f2ed]">{b.name}</h4>
                    <p className="text-xs text-[#f5f2ed]/50 mt-0.5">{b.address}</p>
                  </div>
                  <span className="text-xs font-bold text-[#D4AF37] shrink-0 ml-2">{b.city}</span>
                </button>
              ))}
            </div>

            {/* Contact details for active branch */}
            <div className="bg-[#151515] p-4 border border-[#D4AF37]/20 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#f5f2ed]/80">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Hotline VIP: <strong className="text-[#D4AF37]">{activeBranch.hotline}</strong> ({activeBranch.phone})</span>
              </div>
              <div className="flex items-center gap-2 text-[#f5f2ed]/80">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Giờ mở cửa: {activeBranch.openingHours}</span>
              </div>
            </div>

          </div>

          {/* Interactive Google Map Embed */}
          <div className="lg:col-span-7 h-[360px] overflow-hidden border border-[#D4AF37]/20 shadow-2xl relative">
            <iframe
              src={activeBranch.mapsEmbedUrl}
              className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
              title={activeBranch.name}
            />
          </div>

        </div>
      </div>

      {/* FAQs Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 border-b border-[#D4AF37]/15 space-y-6">
        <h3 className="font-serif text-2xl font-light italic text-center text-[#f5f2ed]">
          Câu Hỏi Thường Gặp (FAQs)
        </h3>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#151515] border border-[#D4AF37]/20 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                className="w-full p-4 text-left font-bold text-xs sm:text-sm text-[#f5f2ed] flex items-center justify-between hover:text-[#D4AF37]"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform ${
                    openFaqIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openFaqIdx === idx && (
                <div className="p-4 pt-0 text-xs text-[#f5f2ed]/60 leading-relaxed border-t border-[#D4AF37]/10">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* VIP Loyalty Signup */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-[#D4AF37]/15">
        <div className="bg-[#151515] border border-[#D4AF37]/30 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-[0.3em] block">
              CHƯƠNG TRÌNH KHÁCH HÀNG THƯỢNG HẠNG
            </span>
            <h4 className="font-serif text-2xl font-bold text-[#f5f2ed]">
              Đăng Ký Thẻ Hội Viên Dê Vườn Xoài VIP
            </h4>
            <p className="text-xs text-[#f5f2ed]/60 max-w-md font-light">
              Nhận voucher 500,000 VNĐ cho lần đặt bàn tiếp theo, ưu tiên đặt phòng VIP và nhận quà tặng Rượu Ủ Chum vào ngày sinh nhật!
            </p>
          </div>

          <form onSubmit={handleMemberSignup} className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
            <input
              type="tel"
              required
              placeholder="Nhập số điện thoại..."
              value={memberPhone}
              onChange={(e) => setMemberPhone(e.target.value)}
              className="bg-[#0d0d0d] border border-[#D4AF37]/30 px-4 py-3 text-xs text-[#f5f2ed] focus:outline-none focus:border-[#D4AF37] min-w-[240px]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#D4AF37] text-[#0d0d0d] font-bold text-xs uppercase tracking-widest whitespace-nowrap flex items-center justify-center gap-1.5 hover:bg-white transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Đăng Ký VIP</span>
            </button>
          </form>

          {memberSuccess && (
            <p className="text-xs text-emerald-400 font-bold animate-fadeIn">
              ✓ Đã đăng ký thành công! Mã ưu đãi sẽ được gửi qua Zalo/SMS trong ít phút.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Footer Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-xs text-[#f5f2ed]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 border border-[#D4AF37] text-[#D4AF37] font-serif font-bold text-xs flex items-center justify-center">
            D
          </div>
          <span className="font-serif font-bold text-[#f5f2ed]/80">Nhà Hàng Dê Vườn Xoài - Nghệ An</span>
          <span>© 2026 All Rights Reserved.</span>
        </div>

        <div className="flex items-center gap-6 text-[11px] text-[#f5f2ed]/60">
          <a href="#hero" className="hover:text-[#D4AF37]">Chính Sách Bán Hàng</a>
          <a href="#hero" className="hover:text-[#D4AF37]">Bảo Mật Thông Tin</a>
          <a href="#hero" className="hover:text-[#D4AF37]">Tuyển Dụng Bếp & Phục Vụ</a>
        </div>
      </div>

    </footer>
  );
};
