import React, { useState, useMemo } from 'react';
import { Search, Flame, Sparkles, Filter, Plus, Check, Info, Wine, Eye, Utensils, Award, X, AlertCircle } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuCategory, MenuItem } from '../types';

interface MenuSectionProps {
  selectedCategory: MenuCategory;
  setSelectedCategory: (cat: MenuCategory) => void;
  plannedDishes: { dishId: string; name: string; qty: number; price: number }[];
  onToggleDishInPlan: (item: MenuItem) => void;
  onOpenAiSommelier: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  selectedCategory,
  setSelectedCategory,
  plannedDishes,
  onToggleDishInPlan,
  onOpenAiSommelier,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState<'all' | 'bestseller' | 'livetank' | 'chef'>('all');
  const [activeModalDish, setActiveModalDish] = useState<MenuItem | null>(null);

  const categories: { id: MenuCategory; label: string; icon?: string }[] = [
    { id: 'all', label: 'Tất Cả Món' },
    { id: 'goat', label: 'Dê Núi Đá' },
    { id: 'chicken', label: 'Gà Đồi Chạy Bộ' },
    { id: 'seafood', label: 'Hải Sản Bể Kính' },
    { id: 'set', label: 'Set Tiệc Hoàng Gia' },
    { id: 'hotpot', label: 'Món Lẩu Thảo Mộc' },
    { id: 'drink', label: 'Rượu Vang & Đồ Uống' },
  ];

  // Filter logic
  const filteredDishes = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Tag match
      if (filterTag === 'bestseller' && !item.isBestSeller) return false;
      if (filterTag === 'livetank' && !item.isLiveTank) return false;
      if (filterTag === 'chef' && !item.isChefRecommendation) return false;

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const nameMatch = item.name.toLowerCase().includes(q);
        const descMatch = item.description.toLowerCase().includes(q);
        const tagMatch = item.tags.some((t) => t.toLowerCase().includes(q));
        return nameMatch || descMatch || tagMatch;
      }

      return true;
    });
  }, [selectedCategory, filterTag, searchQuery]);

  const formatCurrency = (val: number) => {
    return val.toLocaleString('vi-VN') + ' VNĐ';
  };

  return (
    <section id="menu" className="py-20 bg-zinc-900 border-t border-zinc-800 text-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Utensils className="w-3.5 h-3.5" />
              <span>Thực Đơn Fine Dining</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-zinc-100">
              Thực Đơn Sơn Hải Thượng Hạng
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-xl">
              Danh mục món ăn đa dạng chế biến kỳ công. Bạn có thể chọn món vào "Thực đơn dự kiến" để ước tính chi phí hoặc đính kèm khi Đặt Bàn.
            </p>
          </div>

          <button
            id="menu-ai-assistant-btn"
            onClick={onOpenAiSommelier}
            className="self-start md:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-900 via-amber-950 to-zinc-950 border border-amber-500/40 text-amber-200 font-bold text-xs hover:border-amber-400 shadow-lg transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Chưa biết gọi món? Nhờ AI thiết kế menu</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none border-b border-zinc-800">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`cat-btn-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20 font-bold'
                  : 'bg-zinc-950/80 text-zinc-300 hover:text-amber-300 border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Filter Controls Bar */}
        <div className="my-6 flex flex-col md:flex-row items-center justify-between gap-4 bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm tên món, nguyên liệu, lẩu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-zinc-200 focus:outline-none focus:border-amber-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Filter Tags */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
            <button
              onClick={() => setFilterTag('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border ${
                filterTag === 'all'
                  ? 'bg-zinc-800 text-amber-300 border-amber-500/40'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800'
              }`}
            >
              Tất cả ({filteredDishes.length})
            </button>
            <button
              onClick={() => setFilterTag('bestseller')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border flex items-center gap-1 ${
                filterTag === 'bestseller'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800'
              }`}
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              Món Best-Seller
            </button>
            <button
              onClick={() => setFilterTag('livetank')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border flex items-center gap-1 ${
                filterTag === 'livetank'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800'
              }`}
            >
              <Utensils className="w-3 h-3 text-cyan-400" />
              Bơi Bể Kính Sống
            </button>
            <button
              onClick={() => setFilterTag('chef')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border flex items-center gap-1 ${
                filterTag === 'chef'
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800'
              }`}
            >
              <Award className="w-3 h-3 text-purple-400" />
              Bếp Trưởng Đề Xuất
            </button>
          </div>
        </div>

        {/* Dishes Grid */}
        {filteredDishes.length === 0 ? (
          <div className="text-center py-16 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-500/50 mx-auto" />
            <p className="text-zinc-300 font-semibold text-sm">Không tìm thấy món ăn phù hợp với từ khóa của bạn.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterTag('all');
                setSelectedCategory('all');
              }}
              className="text-xs text-amber-400 font-bold underline"
            >
              Xóa bộ lọc & xem tất cả món
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDishes.map((dish) => {
              const inPlan = plannedDishes.some((p) => p.dishId === dish.id);
              return (
                <div
                  key={dish.id}
                  className="bg-zinc-950 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group transition-all duration-300"
                >
                  <div>
                    {/* Dish Image */}
                    <div className="relative h-48 overflow-hidden bg-zinc-900">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {dish.isBestSeller && (
                          <span className="bg-amber-500 text-zinc-950 text-[10px] font-extrabold px-2 py-0.5 rounded shadow-md uppercase">
                            Best-Seller
                          </span>
                        )}
                        {dish.isLiveTank && (
                          <span className="bg-cyan-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md uppercase">
                            Bơi Bể Sống
                          </span>
                        )}
                      </div>

                      {/* Quick Inspect */}
                      <button
                        id={`inspect-dish-${dish.id}`}
                        onClick={() => setActiveModalDish(dish)}
                        className="absolute bottom-3 right-3 p-2 bg-zinc-900/80 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 rounded-xl border border-zinc-700/80 backdrop-blur-md transition-colors"
                        title="Xem chi tiết món"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Dish Info */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          onClick={() => setActiveModalDish(dish)}
                          className="font-serif font-bold text-base text-zinc-100 hover:text-amber-300 cursor-pointer line-clamp-1"
                        >
                          {dish.name}
                        </h3>
                      </div>

                      {dish.subtitle && (
                        <p className="text-[11px] text-amber-400/90 font-medium line-clamp-1">
                          {dish.subtitle}
                        </p>
                      )}

                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed font-light">
                        {dish.description}
                      </p>

                      {/* Details Meta */}
                      <div className="pt-2 flex items-center gap-3 text-[11px] text-zinc-400">
                        <span className="bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                          Khẩu phần: {dish.portion}
                        </span>
                        {dish.origin && (
                          <span className="text-zinc-400 truncate">
                            {dish.origin}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Price & Add to Draft Action */}
                  <div className="p-4 pt-0 space-y-3">
                    <div className="flex items-baseline justify-between border-t border-zinc-800/80 pt-3">
                      <div>
                        <span className="text-base font-extrabold text-amber-400">
                          {formatCurrency(dish.price)}
                        </span>
                        {dish.priceUnit && (
                          <span className="text-[11px] text-zinc-400 ml-1 font-normal">
                            / {dish.priceUnit}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      id={`toggle-plan-${dish.id}`}
                      onClick={() => onToggleDishInPlan(dish)}
                      className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                        inPlan
                          ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/50'
                          : 'bg-zinc-900 hover:bg-amber-500 hover:text-zinc-950 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {inPlan ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Đã Thêm Vào Thực Đơn</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Thêm Vào Thực Đơn Dự Kiến</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Dish Detailed Modal */}
      {activeModalDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-zinc-900 border border-amber-500/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setActiveModalDish(null)}
              className="absolute top-4 right-4 p-2 bg-zinc-950/80 text-zinc-400 hover:text-zinc-100 rounded-full border border-zinc-800 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src={activeModalDish.image}
                alt={activeModalDish.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
            </div>

            <div className="p-6 space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs bg-amber-500/20 text-amber-300 font-bold px-2.5 py-0.5 rounded border border-amber-500/30 uppercase">
                    {activeModalDish.category === 'goat' ? 'Đặc Sản Dê Núi' : activeModalDish.category === 'chicken' ? 'Gà Đồi Chạy Bộ' : activeModalDish.category === 'seafood' ? 'Hải Sản Tươi Bể' : 'Set Tiệc Fine Dining'}
                  </span>
                  {activeModalDish.origin && (
                    <span className="text-xs text-zinc-400">Xuất xứ: {activeModalDish.origin}</span>
                  )}
                </div>
                <h3 className="font-serif text-2xl font-bold text-zinc-100">
                  {activeModalDish.name}
                </h3>
                {activeModalDish.subtitle && (
                  <p className="text-sm text-amber-400 font-medium">{activeModalDish.subtitle}</p>
                )}
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed font-light">
                {activeModalDish.description}
              </p>

              <div className="grid grid-cols-2 gap-4 bg-zinc-950 p-4 rounded-xl border border-zinc-800 text-xs">
                <div>
                  <span className="text-zinc-400 block mb-1 font-medium">Khẩu phần gợi ý:</span>
                  <span className="text-zinc-200 font-bold">{activeModalDish.portion}</span>
                </div>
                <div>
                  <span className="text-zinc-400 block mb-1 font-medium">Thời gian chuẩn bị:</span>
                  <span className="text-zinc-200 font-bold">{activeModalDish.prepTimeMinutes || 15} phút</span>
                </div>
                {activeModalDish.pairingWine && (
                  <div className="col-span-2 flex items-center gap-2 pt-2 border-t border-zinc-800 text-amber-300">
                    <Wine className="w-4 h-4 shrink-0 text-amber-400" />
                    <span>Gợi ý đồ uống đi kèm: <strong>{activeModalDish.pairingWine}</strong></span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                <div>
                  <span className="text-xs text-zinc-400 block">Đơn giá:</span>
                  <span className="text-2xl font-serif font-bold text-amber-400">
                    {formatCurrency(activeModalDish.price)}
                  </span>
                </div>

                <button
                  onClick={() => {
                    onToggleDishInPlan(activeModalDish);
                    setActiveModalDish(null);
                  }}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-colors"
                >
                  {plannedDishes.some((p) => p.dishId === activeModalDish.id)
                    ? 'Bỏ khỏi thực đơn'
                    : 'Thêm vào thực đơn dự kiến'}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
