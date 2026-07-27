import { Branch, CustomerReview, VipRoom } from '../types';

export const BRANCHES: Branch[] = [
  {
    id: 'branch-tayho',
    name: 'Sơn Hải Vương - Chi Nhánh Hồ Tây (Hà Nội)',
    city: 'Hà Nội',
    address: 'Số 88 Nguyễn Đình Thi, Phường Thụy Khuê, Q. Tây Hồ, Hà Nội',
    phone: '024.3888.9999',
    hotline: '0988.333.888',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    openingHours: '10:00 - 23:00 (Tất cả các ngày trong tuần)',
    totalVipRooms: 12,
    capacity: 350,
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.863981044326!2d105.8163!3d21.0382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDAyJzE3LjUiTiAxMDXCsDQ4JzU4LjciRQ!5e0!3m2!1svi!2svn!4v1620000000000!5m2!1svi!2svn'
  },
  {
    id: 'branch-q1',
    name: 'Sơn Hải Vương - Chi Nhánh Bến Thành (TP. HCM)',
    city: 'TP. Hồ Chí Minh',
    address: 'Số 120 Nguyễn Du, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
    phone: '028.3999.7777',
    hotline: '0977.888.999',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1000',
    openingHours: '10:00 - 23:30 (Tất cả các ngày trong tuần)',
    totalVipRooms: 16,
    capacity: 450,
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.49466813241!2d106.6952!3d10.7721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ2JzE5LjYiTiAxMDbCsDQxJzQyLjciRQ!5e0!3m2!1svi!2svn!4v1620000000000!5m2!1svi!2svn'
  },
  {
    id: 'branch-danang',
    name: 'Sơn Hải Vương - Chi Nhánh Bạch Đằng (Đà Nẵng)',
    city: 'Đà Nẵng',
    address: 'Số 230 Bạch Đằng, Phường Phước Ninh, Q. Hải Châu, Đà Nẵng',
    phone: '0236.3666.888',
    hotline: '0966.555.666',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000',
    openingHours: '10:00 - 23:00 (Tất cả các ngày trong tuần)',
    totalVipRooms: 8,
    capacity: 280,
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.110292023!2d108.222!3d16.061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDAzJzM5LjYiTiAxMDjCsDEzJzE5LjIiRQ!5e0!3m2!1svi!2svn!4v1620000000000!5m2!1svi!2svn'
  }
];

export const VIP_ROOMS: VipRoom[] = [
  {
    id: 'vip-hoanggia',
    name: 'Phòng VIP Hoàng Gia 01',
    subtitle: 'Đỉnh cao riêng tư cho tiệc tiếp khách thượng lưu',
    capacity: '10 - 20 khách',
    minGuests: 8,
    maxGuests: 20,
    image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&q=80&w=1000',
    features: ['Hệ thống Karaoke âm thanh JBL đỉnh cao', 'Phục vụ riêng 1-on-1 tại bàn', 'View trực diện Hồ Tây / Phố đi bộ', 'Nhà vệ sinh riêng cao cấp'],
    minimumSpendVnd: 5000000
  },
  {
    id: 'vip-sonthuy',
    name: 'Phòng VIP Sơn Thủy 02',
    subtitle: 'Không gian ấm cúng sang trọng cho tiệc gia đình',
    capacity: '6 - 12 khách',
    minGuests: 6,
    maxGuests: 12,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    features: ['Bàn tròn xoay thông minh', 'Hệ thống lọc không khí khử mùi cao cấp', 'Trang trí hoa tươi & nến thơm', 'Màn hình LED chiếu tiệc/sinh nhật'],
    minimumSpendVnd: 3000000
  },
  {
    id: 'vip-daiyencuong',
    name: 'Đại Yến Tảnh (Phòng Hội Nghị & Sinh Nhật VIP)',
    subtitle: 'Dành cho các sự kiện công ty, họp mặt & sinh nhật quy mô lớn',
    capacity: '30 - 80 khách',
    minGuests: 25,
    maxGuests: 80,
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=1000',
    features: ['Sân khấu trang trí trọn gói miễn phí', 'Sân khấu & Màn chiếu projector 150 inch', 'Dàn âm thanh ánh sáng sự kiện chuyên nghiệp', 'Thực đơn buffet/tiệc bàn tròn linh hoạt'],
    minimumSpendVnd: 15000000
  }
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-01',
    author: 'Doanh Nhân Nguyễn Thành Nam',
    role: 'Chủ Tịch HĐQT Nam Long Group',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '15/07/2026',
    dishOrdered: 'Set Tiệc "Sơn Hải Vương Giả" & Tôm Hùm Bỏ Lò',
    branchName: 'Sơn Hải Vương Hồ Tây',
    content: 'Tôi thường xuyên tiếp đối tác quan trọng tại phòng VIP Hoàng Gia. Dê ủ trấu ngọt mềm không bị hôi, tôm hùm bơi tại bể rất tươi. Nhân viên phục vụ rất tinh tế, chuyên nghiệp và lịch sự.',
    verified: true
  },
  {
    id: 'rev-02',
    author: 'Chị Đặng Thu Hà',
    role: 'Khách Hàng Thân Thiết',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '02/07/2026',
    dishOrdered: 'Gà Đồi Nướng Lu & Lẩu Hải Sản',
    branchName: 'Sơn Hải Vương Quận 1',
    content: 'Tổ chức sinh nhật cho ông xã ở đây cực kỳ ưng ý. Nhà hàng hỗ trợ trang trí bóng bong bóng và hoa tươi miễn phí. Gà nướng lu da giòn rụm, lẩu hải sản đồ nhúng tươi bơi lội.',
    verified: true
  },
  {
    id: 'rev-03',
    author: 'Anh Lê Hoàng Minh',
    role: 'Food Reviewer / Gourmet Expert',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '20/06/2026',
    dishOrdered: 'Dê Tái Chanh & Cua Cà Mau Sốt Trứng Muối',
    branchName: 'Sơn Hải Vương Đà Nẵng',
    content: 'Hương vị món ăn ở Sơn Hải Vương xử lý mắm tôm và riềng mẻ rất chuẩn vị Bắc nhưng vẫn vừa miệng với du khách phương Nam. Trợ lý AI gợi ý thực đơn trên website chính xác tới 95%!',
    verified: true
  }
];

export const FAQS = [
  {
    q: 'Nhà hàng có dịch vụ bắt hải sản trực tiếp tại bể không?',
    a: 'Có. Tất cả 3 chi nhánh đều sở hữu hệ thống bể kính đại dương tiêu chuẩn. Quý khách có thể tự tay lựa chọn Tôm hùm, Cua Cà Mau, Cá Bớp, Hàu Sữa và cân tươi tại chỗ trước khi bếp trưởng chế biến.'
  },
  {
    q: 'Đặt phòng VIP có tính phí phụ thu hay đặt cọc không?',
    a: 'Nhà hàng miễn phí phí phòng VIP cho các hóa đơn đạt mức tiêu chuẩn tối thiểu. Quý khách vui lòng đặt trước 2 - 4 tiếng qua website hoặc Hotline để được hỗ trợ giữ phòng và trang trí tiệc theo yêu cầu.'
  },
  {
    q: 'Nhà hàng có thực đơn chế biến sẵn cho người ăn kiêng / không ăn cay không?',
    a: 'Tất cả các món ăn tại Sơn Hải Vương đều có thể điều chỉnh độ cay, ngọt hoặc gia vị theo yêu cầu riêng của quý khách. Bạn cũng có thể dùng công cụ Trợ Lý AI Gọi Món để nhận thực đơn tùy chỉnh phù hợp!'
  },
  {
    q: 'Có chỗ đỗ ô tô và dịch vụ giữ xe miễn phí không?',
    a: 'Tất cả các chi nhánh đều có bãi đỗ xe ô tô 4 - 45 chỗ rộng rãi, bảo vệ trông giữ xe 24/7 hoàn toàn miễn phí cho thực khách.'
  }
];
