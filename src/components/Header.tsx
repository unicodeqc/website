import React, { useState } from 'react';
import { Phone, Calendar, Sparkles, Utensils, MapPin, ShoppingBag, Menu as MenuIcon, X, Award, ChevronRight } from 'lucide-react';

interface HeaderProps {
  onOpenReservation: () => void;
  onOpenAiSommelier: () => void;
  onOpenPlannedMenu: () => void;
  plannedCount: number;
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenReservation,
  onOpenAiSommelier,
  onOpenPlannedMenu,
  plannedCount,
  activeSection,
  setActiveSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Trang Chủ' },
    { id: 'specialties', label: 'Tam Đại Đặc Sản' },
    { id: 'menu', label: 'Thực Đơn Fine Dining' },
    { id: 'vip-spaces', label: 'Phòng VIP & Không Gian' },
    { id: 'seafood-tank', label: 'Bể Hải Sản Sống' },
    { id: 'reviews', label: 'Đánh Giá' },
    { id: 'branches', label: 'Chi Nhánh' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className="bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 text-amber-200 text-xs py-2 px-4 border-b border-amber-800/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-center md:text-left font-medium">
          <div className="flex items-center justify-center gap-2">
            <span className="bg-amber-500/20 text-amber-300 text-[10px] uppercase font-bold px-2 py-0.5 rounded border border-amber-500/30">
              Chất Lượng Thượng Hạng
            </span>
            <span>Tặng ngay 01 chai Rượu Nếp Ủ Chum 3 năm khi đặt Phòng VIP từ 8 khách</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>TP. Vinh • Cửa Lò • Diễn Châu (Nghệ An)</span>
            </span>
            <a
              href="tel:0886186777"
              className="inline-flex items-center gap-1.5 text-amber-300 font-bold hover:text-amber-100 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              Hotline VIP: 0886.186.777
            </a>
          </div>
        </div>
      </div>

      {/* Main Luxury Header */}
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-amber-500/20 text-zinc-100 shadow-2xl transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 via-amber-600 to-amber-800 p-0.5 shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-zinc-950 rounded-full flex items-center justify-center border border-amber-400/40">
                <Utensils className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 uppercase">
                  Dê Vườn Xoài
                </span>
                <span className="text-[10px] bg-amber-500 text-zinc-950 font-extrabold px-1.5 py-0.2 rounded uppercase">
                  VIP
                </span>
              </div>
              <p className="text-[11px] text-amber-400/80 tracking-widest uppercase font-mono font-medium">
                Dê Núi • Gà Đồi • Hải Sản Nghệ An
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-amber-300 bg-amber-950/60 border border-amber-500/30 shadow-inner'
                    : 'text-zinc-300 hover:text-amber-200 hover:bg-zinc-900/80'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {/* AI Sommelier Button */}
            <button
              id="ai-sommelier-trigger-btn"
              onClick={onOpenAiSommelier}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-950/80 via-amber-950/80 to-zinc-900 border border-amber-500/40 text-amber-200 text-xs font-semibold hover:border-amber-400 hover:text-amber-100 shadow-md hover:shadow-purple-900/30 transition-all group"
            >
              <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
              <span>Trợ Lý AI Gọi Món</span>
            </button>

            {/* Planned Menu / Cart Drawer Trigger */}
            <button
              id="cart-drawer-trigger-btn"
              onClick={onOpenPlannedMenu}
              className="relative p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-amber-300 hover:border-amber-500/40 transition-colors"
              title="Thực đơn đã chọn"
            >
              <ShoppingBag className="w-5 h-5" />
              {plannedCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-zinc-950 text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {plannedCount}
                </span>
              )}
            </button>

            {/* Table Booking Button */}
            <button
              id="header-booking-btn"
              onClick={onOpenReservation}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-600/25 hover:brightness-110 active:scale-95 transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Đặt Bàn Ngay</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              id="mobile-cart-btn"
              onClick={onOpenPlannedMenu}
              className="relative p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-400"
            >
              <ShoppingBag className="w-5 h-5" />
              {plannedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {plannedCount}
                </span>
              )}
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-amber-400"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-950 border-b border-amber-900/40 px-4 py-6 space-y-4 shadow-2xl animate-fadeIn">
            <div className="grid grid-cols-2 gap-2 pb-4 border-b border-zinc-800">
              <button
                id="mobile-ai-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiSommelier();
                }}
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-200 font-semibold text-xs"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Trợ Lý AI Gọi Món</span>
              </button>

              <button
                id="mobile-booking-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Đặt Bàn VIP</span>
              </button>
            </div>

            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-amber-950/80 text-amber-300 border border-amber-500/30'
                      : 'text-zinc-300 hover:bg-zinc-900'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-zinc-500" />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
              <span>Hotline hỗ trợ 24/7:</span>
              <a href="tel:0886186777" className="text-amber-400 font-bold text-sm">
                0886.186.777
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
