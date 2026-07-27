export type MenuCategory = 
  | 'all'
  | 'goat' 
  | 'chicken' 
  | 'seafood' 
  | 'set' 
  | 'hotpot' 
  | 'drink';

export interface MenuItem {
  id: string;
  name: string;
  subtitle?: string;
  category: 'goat' | 'chicken' | 'seafood' | 'set' | 'hotpot' | 'drink';
  price: number; // in VND
  priceUnit?: string; // e.g., 'đĩa', 'con', 'kg', 'nồi'
  image: string;
  description: string;
  tags: string[];
  spiceLevel: 0 | 1 | 2 | 3;
  isBestSeller?: boolean;
  isLiveTank?: boolean;
  isChefRecommendation?: boolean;
  portion: string;
  pairingWine?: string;
  prepTimeMinutes?: number;
  origin?: string; // e.g. "Dê núi đá Ninh Bình", "Gà ri đồi Phú Thọ", "Tôm hùm Nha Trang"
}

export type DiningZone = 'vip_room' | 'garden' | 'main_hall' | 'banquet_hall';

export interface ReservationRequest {
  bookingId?: string;
  branchId: string;
  date: string;
  time: string;
  guests: number;
  zone: DiningZone;
  vipRoomId?: string;
  fullName: string;
  phone: string;
  email?: string;
  occasion?: string;
  specialRequests?: string;
  selectedDishes?: { dishId: string; name: string; qty: number; price: number }[];
  status?: 'confirmed' | 'pending' | 'cancelled';
  createdAt?: string;
}

export interface Branch {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hotline: string;
  image: string;
  openingHours: string;
  totalVipRooms: number;
  capacity: number;
  mapsEmbedUrl: string;
}

export interface VipRoom {
  id: string;
  name: string;
  subtitle: string;
  capacity: string;
  minGuests: number;
  maxGuests: number;
  image: string;
  features: string[];
  minimumSpendVnd?: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  role?: string;
  avatar: string;
  rating: number; // 1..5
  date: string;
  dishOrdered: string;
  branchName: string;
  content: string;
  verified: boolean;
}

export interface AiSommelierResponse {
  menuTitle: string;
  totalEstimatedPrice: string;
  pricePerPerson: string;
  chefNote: string;
  winePairing: string;
  dishes: {
    category: string;
    name: string;
    description: string;
    portion: string;
  }[];
  vipTip: string;
}
