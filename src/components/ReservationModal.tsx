import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Users, MapPin, Sparkles, Phone, Mail, User, ShieldCheck, CheckCircle2, QrCode, Printer, Download, Utensils } from 'lucide-react';
import { BRANCHES, VIP_ROOMS } from '../data/restaurantData';
import { DiningZone, ReservationRequest } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: { branchId?: string; date?: string; guests?: number; initialMenuTitle?: string };
  plannedDishes: { dishId: string; name: string; qty: number; price: number }[];
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  initialData,
  plannedDishes,
}) => {
  const [branchId, setBranchId] = useState(initialData?.branchId || BRANCHES[0].id);
  const [date, setDate] = useState(() => {
    return initialData?.date || new Date().toISOString().split('T')[0];
  });
  const [time, setTime] = useState('18:30');
  const [guests, setGuests] = useState(initialData?.guests || 4);
  const [zone, setZone] = useState<DiningZone>('vip_room');
  const [vipRoomId, setVipRoomId] = useState(VIP_ROOMS[0].id);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('Gặp mặt / Tiệc ăn uống');
  const [specialRequests, setSpecialRequests] = useState('');

  const [confirmedBooking, setConfirmedBooking] = useState<ReservationRequest | null>(null);

  useEffect(() => {
    if (initialData?.branchId) setBranchId(initialData.branchId);
    if (initialData?.date) setDate(initialData.date);
    if (initialData?.guests) setGuests(initialData.guests);
  }, [initialData]);

  if (!isOpen) return null;

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert('Vui lòng điền Họ tên và Số điện thoại nhận xác nhận đặt bàn!');
      return;
    }

    const bookingId = 'SHV-' + Math.floor(100000 + Math.random() * 900000);

    const booking: ReservationRequest = {
      bookingId,
      branchId,
      date,
      time,
      guests,
      zone,
      vipRoomId: zone === 'vip_room' ? vipRoomId : undefined,
      fullName,
      phone,
      email,
      occasion,
      specialRequests,
      selectedDishes: plannedDishes,
      status: 'confirmed',
      createdAt: new Date().toLocaleString('vi-VN'),
    };

    setConfirmedBooking(booking);
  };

  const selectedBranchObj = BRANCHES.find((b) => b.id === branchId) || BRANCHES[0];
  const selectedVipRoomObj = VIP_ROOMS.find((v) => v.id === vipRoomId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0d0d0d]/90 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#151515] border border-[#D4AF37]/40 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        
        {/* Header */}
        <div className="sticky top-0 bg-[#151515]/95 backdrop-blur-md p-6 border-b border-[#D4AF37]/20 flex items-center justify-between z-10">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#f5f2ed] flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#D4AF37]" />
              {confirmedBooking ? 'Thẻ Đặt Bàn Đã Xác Nhận' : 'Đặt Bàn Sơn Hải Vương'}
            </h3>
            <p className="text-xs text-[#D4AF37] tracking-wider uppercase font-medium mt-0.5">Giữ chỗ miễn phí 100% • Xác nhận tức thì</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#f5f2ed]/60 hover:text-[#f5f2ed] bg-[#0d0d0d] border border-[#D4AF37]/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!confirmedBooking ? (
            /* Booking Form */
            <form onSubmit={handleConfirmReservation} className="space-y-6">
              
              {/* Step 1: Branch & Time */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                  <span>1. Thông Tin Chi Nhánh & Thời Gian</span>
                </h4>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Chi Nhánh Nhà Hàng
                    </label>
                    <select
                      value={branchId}
                      onChange={(e) => setBranchId(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    >
                      {BRANCHES.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Ngày Đến
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Giờ Đặt Bàn
                    </label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    >
                      {['10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 2: Guest Count & Dining Zone */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                  <span>2. Số Lượng Khách & Không Gian Trải Nghiệm</span>
                </h4>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Số Khách
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    >
                      {[2, 3, 4, 6, 8, 10, 12, 15, 20, 30, 50, 80].map((num) => (
                        <option key={num} value={num}>
                          {num} Người {num >= 8 ? '(Khuyên chọn Phòng VIP)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Khu Vực Bàn
                    </label>
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value as DiningZone)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="vip_room">Phòng VIP Riêng Tư (Karaoke / View Đẹp)</option>
                      <option value="garden">Sân Vườn Sương Mù Bể Cá KOI</option>
                      <option value="main_hall">Bàn Sảnh Sang Trọng</option>
                      <option value="banquet_hall">Đại Yến Sảnh (Sự Kiện & Sinh Nhật)</option>
                    </select>
                  </div>
                </div>

                {zone === 'vip_room' && (
                  <div className="p-3.5 bg-amber-950/40 border border-amber-500/30 rounded-xl space-y-2">
                    <label className="block text-xs font-bold text-amber-300">
                      Chọn Phòng VIP Cụ Thể:
                    </label>
                    <div className="grid sm:grid-cols-3 gap-2">
                      {VIP_ROOMS.map((vip) => (
                        <button
                          type="button"
                          key={vip.id}
                          onClick={() => setVipRoomId(vip.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            vipRoomId === vip.id
                              ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          <div className="font-bold text-xs">{vip.name}</div>
                          <div className="text-[10px] opacity-80">{vip.capacity}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Step 3: Contact Info */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                  <span>3. Thông Tin Liên Hệ Nhận Vé Xác Nhận</span>
                </h4>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Họ và Tên Khách Hàng *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="VD: Nguyễn Văn A"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Số Điện Thoại (SMS xác nhận) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="VD: 0988 123 456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Ghi Chú Đặc Biệt & Trang Trí Tiệc
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="VD: Cần trang trí sinh nhật, ghế em bé, yêu cầu sơ chế hải sản trước..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Planned Dishes Preview */}
              {plannedDishes.length > 0 && (
                <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-800 space-y-2">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-amber-400" />
                    Thực Đơn Đã Chọn Kèm Theo ({plannedDishes.length} món)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {plannedDishes.map((item, idx) => (
                      <span key={idx} className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] px-2.5 py-1 rounded-lg">
                        {item.name} x{item.qty}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                id="submit-reservation-btn"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-zinc-950 font-bold text-base shadow-xl shadow-amber-600/30 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 text-zinc-950" />
                <span>Hoàn Tất Đặt Bàn VIP</span>
              </button>

            </form>
          ) : (
            /* Digital Booking Ticket Confirmation */
            <div className="space-y-6 animate-fadeIn">
              
              <div className="bg-gradient-to-br from-amber-950 via-zinc-950 to-zinc-950 border-2 border-amber-500/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

                {/* Ticket Header */}
                <div className="flex items-center justify-between border-b border-amber-500/30 pb-4 mb-4">
                  <div>
                    <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-500/30 uppercase">
                      Đã Xác Nhận Thành Công
                    </span>
                    <h4 className="font-serif text-2xl font-bold text-amber-200 mt-1">
                      Sơn Hải Vương Confirmation
                    </h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-400 uppercase block">Mã Đặt Bàn VIP</span>
                    <span className="text-lg font-mono font-extrabold text-amber-400">{confirmedBooking.bookingId}</span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 text-xs mb-6">
                  <div>
                    <span className="text-zinc-400 block mb-0.5">Khách Hàng:</span>
                    <span className="font-bold text-zinc-100 text-sm">{confirmedBooking.fullName}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block mb-0.5">Số Điện Thoại:</span>
                    <span className="font-bold text-zinc-100 text-sm">{confirmedBooking.phone}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block mb-0.5">Thời Gian Đến:</span>
                    <span className="font-bold text-amber-300 text-sm">{confirmedBooking.time} - Ngày {confirmedBooking.date}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block mb-0.5">Số Khách & Khu Vực:</span>
                    <span className="font-bold text-amber-300 text-sm">{confirmedBooking.guests} Khách ({confirmedBooking.zone === 'vip_room' ? 'Phòng VIP' : 'Sảnh Nhà Hàng'})</span>
                  </div>
                  <div className="col-span-2 bg-zinc-950/80 p-3 rounded-xl border border-zinc-800">
                    <span className="text-zinc-400 block mb-0.5">Chi Nhánh Nhà Hàng:</span>
                    <span className="font-bold text-zinc-200">{selectedBranchObj.name}</span>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{selectedBranchObj.address}</p>
                  </div>
                </div>

                {/* QR Code Visual */}
                <div className="flex items-center justify-between bg-zinc-950 p-4 rounded-xl border border-amber-500/20">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-amber-300 block">Hướng Dẫn Khi Đến Nhà Hàng:</span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      Đưa mã này cho Lễ Tân để nhận bàn VIP & áp dụng các ưu đãi đi kèm. Hotline hỗ trợ: {selectedBranchObj.hotline}
                    </p>
                  </div>
                  <div className="bg-white p-2 rounded-lg shrink-0 ml-4">
                    <QrCode className="w-12 h-12 text-zinc-950" />
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  onClick={() => {
                    alert('Đã gửi thông tin vé đặt bàn tới số điện thoại: ' + confirmedBooking.phone);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải Vé Về Máy (SMS/Zalo)</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20"
                >
                  Hoàn Tất
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
