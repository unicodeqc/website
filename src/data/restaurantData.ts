import { Branch, CustomerReview, VipRoom } from '../types';

export const BRANCHES: Branch[] = [
  {
    id: 'branch-vinh',
    name: 'Dê Vườn Xoài - Chi Nhánh TP. Vinh (Nghệ An)',
    city: 'Nghệ An',
    address: 'Đường V.I. Lê Nin, TP. Vinh, Tỉnh Nghệ An',
    phone: '0886.186.777',
    hotline: '0886.186.777',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    openingHours: '09:00 - 23:00 (Tất cả các ngày trong tuần)',
    totalVipRooms: 12,
    capacity: 350,
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59850.51908869151!2d105.6517173!3d18.6734185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3139ce648a048a1b%3A0xb001d261e405a303!2sVinh%2C%20Nghe%20An%2C%20Vietnam!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s'
  },
  {
    id: 'branch-cualo',
    name: 'Dê Vườn Xoài - Chi Nhánh Cửa Lò (Nghệ An)',
    city: 'Nghệ An',
    address: 'Đường Bình Minh, Thị xã Cửa Lò, Tỉnh Nghệ An',
    phone: '0886.186.777',
    hotline: '0886.186.777',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1000',
    openingHours: '09:00 - 23:30 (Tất cả các ngày trong tuần)',
    totalVipRooms: 10,
    capacity: 400,
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59850.51908869151!2d105.6517173!3d18.6734185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3139ce648a048a1b%3A0xb001d261e405a303!2sVinh%2C%20Nghe%20An%2C%20Vietnam!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s'
  },
  {
    id: 'branch-dienchau',
    name: 'Dê Vườn Xoài - Chi Nhánh Diễn Châu (Nghệ An)',
    city: 'Nghệ An',
    address: 'Quốc Lộ 1A, Thị Trấn Diễn Châu, Tỉnh Nghệ An',
    phone: '0886.186.777',
    hotline: '0886.186.777',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000',
    openingHours: '09:00 - 23:00 (Tất cả các ngày trong tuần)',
    totalVipRooms: 8,
    capacity: 280,
    mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59850.51908869151!2d105.6517173!3d18.6734185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3139ce648a048a1b%3A0xb001d261e405a303!2sVinh%2C%20Nghe%20An%2C%20Vietnam!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s'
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
    features: ['Hệ thống Karaoke âm thanh đỉnh cao', 'Phục vụ riêng 1-on-1 tại bàn', 'Không gian thoáng mát mang hơi thở Vườn Xoài', 'Nhà vệ sinh riêng cao cấp'],
    minimumSpendVnd: 5000000
  },
  {
    id: 'vip-sonthuy',
    name: 'Phòng VIP Vườn Xoài 02',
    subtitle: 'Không gian ấm cúng sang trọng cho tiệc gia đình & bạn bè',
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
    dishOrdered: 'Dê Ủ Trấu & Tôm Hùm Bỏ Lò',
    branchName: 'Dê Vườn Xoài TP. Vinh',
    content: 'Tôi thường xuyên tiếp đối tác quan trọng tại Dê Vườn Xoài. Dê ủ trấu ngọt mềm thơm phức, không hôi, tôm hùm bơi tại bể rất tươi. Nhân viên phục vụ rất chu đáo và chuyên nghiệp.',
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
    branchName: 'Dê Vườn Xoài Nghệ An',
    content: 'Tổ chức sinh nhật cho gia đình ở Dê Vườn Xoài cực kỳ ưng ý. Không gian đẹp, rộng rãi. Gà nướng lu da giòn rụm, dê tái chanh tươi ngọt!',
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
    branchName: 'Dê Vườn Xoài Cửa Lò',
    content: 'Hương vị thịt dê tại Dê Vườn Xoài Nghệ An chế biến rất chuẩn vị, chấm tương nếp đậm đà. Đặt bàn qua hotline 0886186777 vô cùng nhanh chóng.',
    verified: true
  }
];

export const FAQS = [
  {
    q: 'Nhà hàng Dê Vườn Xoài có phục vụ hải sản tươi sống bắt tại bể không?',
    a: 'Có. Dê Vườn Xoài sở hữu hệ thống bể kính hải sản tươi sống. Quý khách có thể tự tay lựa chọn Tôm hùm, Cua Cà Mau, Cá Bớp, Hàu Sữa và cân tươi tại chỗ trước khi chế biến.'
  },
  {
    q: 'Đặt phòng VIP tại Dê Vườn Xoài có tính phí phụ thu không?',
    a: 'Nhà hàng miễn phí phí phòng VIP cho các hóa đơn đạt mức tiêu chuẩn tối thiểu. Quý khách vui lòng đặt trước qua Hotline 0886186777 để được giữ phòng và trang trí tiệc theo yêu cầu.'
  },
  {
    q: 'Nhà hàng có điều chỉnh gia vị theo yêu cầu không?',
    a: 'Tất cả các món ăn tại Dê Vườn Xoài đều có thể điều chỉnh độ cay, ngọt hoặc gia vị theo yêu cầu riêng của quý khách. Bạn cũng có thể dùng công cụ Trợ Lý AI Gọi Món để nhận gợi ý thực đơn phù hợp!'
  },
  {
    q: 'Có chỗ đỗ ô tô và dịch vụ giữ xe miễn phí không?',
    a: 'Dê Vườn Xoài có bãi đỗ xe ô tô rộng rãi, có bảo vệ trông giữ xe hoàn toàn miễn phí cho thực khách.'
  }
];

