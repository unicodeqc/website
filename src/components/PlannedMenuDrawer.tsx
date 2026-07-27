import React from 'react';
import { X, Trash2, Plus, Minus, Calendar, ShoppingBag, ArrowRight, Printer } from 'lucide-react';
import { MenuItem } from '../types';

interface PlannedMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  plannedDishes: { dishId: string; name: string; qty: number; price: number }[];
  onUpdateQty: (dishId: string, delta: number) => void;
  onRemoveDish: (dishId: string) => void;
  onClearAll: () => void;
  onProceedToReservation: () => void;
}

export const PlannedMenuDrawer: React.FC<PlannedMenuDrawerProps> = ({
  isOpen,
  onClose,
  plannedDishes,
  onUpdateQty,
  onRemoveDish,
  onClearAll,
  onProceedToReservation,
}) => {
  if (!isOpen) return null;

  const totalPrice = plannedDishes.reduce((acc, item) => acc + item.price * item.qty, 0);

  const formatCurrency = (val: number) => {
    return val.toLocaleString('vi-VN') + ' VNĐ';
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0d0d0d]/90 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md bg-[#151515] border-l border-[#D4AF37]/40 h-full flex flex-col justify-between shadow-2xl relative">
        
        {/* Header */}
        <div className="p-6 bg-[#0d0d0d] border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif text-lg font-bold text-[#f5f2ed]">
              Thực Đơn Dự Kiến ({plannedDishes.length})
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#f5f2ed]/60 hover:text-[#f5f2ed] bg-[#151515] border border-[#D4AF37]/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Content */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {plannedDishes.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-12 h-12 text-zinc-700 mx-auto" />
              <p className="text-sm text-zinc-400">Chưa có món ăn nào trong thực đơn dự kiến.</p>
              <p className="text-xs text-zinc-400">
                Hãy bấm nút "Thêm vào thực đơn dự kiến" tại các món ăn trong phần Thực Đơn để tính thử chi phí.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800 pb-2">
                <span>Món đã chọn:</span>
                <button
                  onClick={onClearAll}
                  className="text-red-400 hover:underline font-semibold"
                >
                  Xóa tất cả
                </button>
              </div>

              {plannedDishes.map((item) => (
                <div
                  key={item.dishId}
                  className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex-1">
                    <h4 className="font-bold text-zinc-200 line-clamp-1">{item.name}</h4>
                    <span className="text-amber-400 font-extrabold block mt-0.5">
                      {formatCurrency(item.price)}
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 p-1 rounded-lg">
                    <button
                      onClick={() => onUpdateQty(item.dishId, -1)}
                      className="p-1 hover:text-amber-400 text-zinc-400"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-zinc-100 w-4 text-center">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.dishId, 1)}
                      className="p-1 hover:text-amber-400 text-zinc-400"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveDish(item.dishId)}
                    className="p-1.5 text-zinc-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer & Total */}
        {plannedDishes.length > 0 && (
          <div className="p-6 bg-zinc-950 border-t border-zinc-800 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-zinc-400">Tổng Chi Phí Ước Tính:</span>
              <span className="text-xl font-serif font-bold text-amber-400">
                {formatCurrency(totalPrice)}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToReservation();
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-zinc-950 font-bold text-sm shadow-xl shadow-amber-600/30 hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Đính Kèm Thực Đơn & Đặt Bàn Ngay</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
