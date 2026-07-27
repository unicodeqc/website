import React, { useState } from 'react';
import { Sparkles, X, Users, DollarSign, Heart, MapPin, Wine, Utensils, CheckCircle, RefreshCw, AlertCircle } from 'lucide-react';
import { AiSommelierResponse } from '../types';
import { BRANCHES } from '../data/restaurantData';

interface AiSommelierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRecommendationToReservation: (rec: AiSommelierResponse) => void;
}

export const AiSommelierModal: React.FC<AiSommelierModalProps> = ({
  isOpen,
  onClose,
  onApplyRecommendationToReservation,
}) => {
  const [guests, setGuests] = useState(6);
  const [budgetPerGuest, setBudgetPerGuest] = useState('600.000');
  const [occasion, setOccasion] = useState('Tiếp khách đối tác quan trọng');
  const [preferences, setPreferences] = useState('Thích cả 3 đặc sản Dê, Gà và Hải Sản bơi bể. Có dùng được vang đỏ.');
  const [branch, setBranch] = useState(BRANCHES[0].name);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiSommelierResponse | null>(null);

  if (!isOpen) return null;

  const handleSubmitAi = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guests,
          budgetPerGuest,
          occasion,
          preferences,
          branch,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Có lỗi khi gọi Trợ Lý AI');
      }

      setResult(data.recommendation);
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Không thể kết nối đến Trợ lý AI lúc này.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d0d0d]/90 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#151515] border border-[#D4AF37]/40 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        
        {/* Top Header */}
        <div className="sticky top-0 bg-[#151515]/95 backdrop-blur-md p-6 border-b border-[#D4AF37]/20 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-[#D4AF37] rotate-45 flex items-center justify-center">
              <Sparkles className="w-5 h-5 -rotate-45 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#f5f2ed] flex items-center gap-2">
                Trợ Lý AI Gọi Món Dê Vườn Xoài
              </h3>
              <p className="text-xs text-[#D4AF37] uppercase tracking-wider font-medium">Chuyên gia thiết kế menu & Sommelier rượu vang</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-100 bg-zinc-950 rounded-xl border border-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!result ? (
            /* Input Form */
            <form onSubmit={handleSubmitAi} className="space-y-5">
              <p className="text-xs text-zinc-300 font-light leading-relaxed">
                Nhập thông tin nhu cầu tiệc của bạn, AI Bếp Trưởng sẽ phân tích và lập Thực Đơn Fine Dining cá nhân hóa với sự kết hợp hương vị Dê - Gà - Hải Sản đỉnh cao nhất!
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Guests */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    Số Lượng Khách
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={100}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                    Ngân Sách Dự Kiến (/khách)
                  </label>
                  <select
                    value={budgetPerGuest}
                    onChange={(e) => setBudgetPerGuest(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="400.000">400.000 VNĐ / người (Tiết kiệm)</option>
                    <option value="600.000">600.000 VNĐ / người (Tiêu chuẩn Fine Dining)</option>
                    <option value="900.000">900.000 VNĐ / người (Tiệc Thượng Hạng)</option>
                    <option value="1.500.000">1.500.000+ VNĐ / người (Tiệc VIP Tôm Hùm & Vang)</option>
                  </select>
                </div>

                {/* Occasion */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-amber-400" />
                    Dịp Tiệc
                  </label>
                  <input
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="VD: Tiếp khách đối tác, Sinh nhật, Gia đình..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Branch */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    Chi Nhánh Dự Định
                  </label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferences */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Khẩu Vị & Gợi Ý Đặc Biệt
                </label>
                <textarea
                  rows={3}
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="VD: Muốn ăn món Dê ủ trấu, Hải sản tươi bơi bể, có trẻ em, thích uống vang đỏ..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              {error && (
                <div className="p-3 bg-red-950/60 border border-red-800 rounded-xl text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-zinc-950 font-bold text-sm shadow-xl shadow-amber-600/25 hover:brightness-110 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-zinc-950" />
                    <span>AI Bếp Trưởng đang lên thực đơn...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-zinc-950" />
                    <span>Tạo Thực Đơn VIP Ngay</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Result View */
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-amber-950/60 via-zinc-950 to-zinc-950 p-6 rounded-2xl border border-amber-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-500/20 pb-4">
                  <div>
                    <span className="text-[10px] text-amber-400 uppercase font-extrabold tracking-widest block">
                      Thực Đơn Được Lập Riêng Dành Cho Bạn
                    </span>
                    <h4 className="font-serif text-2xl font-bold text-amber-200">
                      {result.menuTitle}
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-zinc-400 block">Tổng chi phí ước tính:</span>
                    <span className="text-lg font-serif font-extrabold text-amber-400">{result.totalEstimatedPrice}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-300 italic bg-zinc-900/80 p-3.5 rounded-xl border border-zinc-800">
                  " {result.chefNote} "
                </p>

                {/* Wine pairing */}
                <div className="flex items-center gap-3 bg-purple-950/40 p-3 rounded-xl border border-purple-500/30 text-purple-200 text-xs">
                  <Wine className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="font-bold text-amber-300 block">Gợi ý Rượu & Đồ Uống Đi Kèm:</span>
                    <span>{result.winePairing}</span>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h5 className="font-serif text-base font-bold text-zinc-100 flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-amber-400" />
                  Danh Sách Món Ăn Trong Thực Đơn ({result.dishes?.length || 0} món)
                </h5>

                <div className="space-y-2.5">
                  {result.dishes?.map((dish, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-800 flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-500/30">
                            {dish.category}
                          </span>
                          <span className="font-bold text-zinc-100">{dish.name}</span>
                        </div>
                        <p className="text-zinc-400 font-light">{dish.description}</p>
                      </div>
                      <span className="text-zinc-400 font-medium shrink-0 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                        {dish.portion}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* VIP Tip */}
              {result.vipTip && (
                <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Lời khuyên VIP:</strong> {result.vipTip}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-zinc-800">
                <button
                  onClick={() => setResult(null)}
                  className="py-3 px-4 rounded-xl bg-zinc-800 text-zinc-300 font-semibold text-xs hover:bg-zinc-700"
                >
                  Tạo Lại Thực Đơn Khác
                </button>

                <button
                  onClick={() => {
                    onApplyRecommendationToReservation(result);
                    onClose();
                  }}
                  className="py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Áp Dụng Cho Đặt Bàn Ngay</span>
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
