import React, { useState } from 'react';
import { Star, Award, CheckCircle, MessageSquarePlus, X, Send } from 'lucide-react';
import { REVIEWS } from '../data/restaurantData';
import { CustomerReview } from '../types';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<CustomerReview[]>(REVIEWS);
  const [modalOpen, setModalOpen] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [dishOrdered, setDishOrdered] = useState('');
  const [branchName, setBranchName] = useState('Sơn Hải Vương Hồ Tây');
  const [content, setContent] = useState('');

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !content) {
      alert('Vui lòng nhập tên và nội dung đánh giá!');
      return;
    }

    const newRev: CustomerReview = {
      id: 'rev-' + Date.now(),
      author: authorName,
      role: 'Thực Khách Trải Nghiệm',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      rating,
      date: new Date().toLocaleDateString('vi-VN'),
      dishOrdered: dishOrdered || 'Món Dê & Hải Sản',
      branchName,
      content,
      verified: true,
    };

    setReviewsList([newRev, ...reviewsList]);
    setModalOpen(false);
    setAuthorName('');
    setContent('');
    alert('Cảm ơn bạn đã gửi đánh giá trải nghiệm tại Sơn Hải Vương!');
  };

  return (
    <section id="reviews" className="py-20 bg-zinc-950 border-t border-zinc-800 text-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>Đánh Giá Từ Khách Hàng</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-zinc-100">
              Cảm Nhận Của Thực Khách
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-xl">
              Hơn 10,000+ bữa tiệc Fine Dining được phục vụ thành công tại Sơn Hải Vương. Dưới đây là những đánh giá chân thực từ thực khách.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-xl border border-zinc-800">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-extrabold text-sm text-zinc-100">4.9 / 5</span>
            </div>

            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs shadow-lg transition-colors"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Viết Đánh Giá</span>
            </button>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-500">{rev.date}</span>
                </div>

                <p className="text-xs text-zinc-300 italic leading-relaxed">
                  "{rev.content}"
                </p>

                <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800/80 text-[11px] text-amber-300 font-medium">
                  Món đã dùng: {rev.dishOrdered}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-zinc-800">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover border border-amber-500/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-xs text-zinc-100 flex items-center gap-1">
                    <span>{rev.author}</span>
                    {rev.verified && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                  </h4>
                  <p className="text-[10px] text-zinc-400">{rev.role || 'Thực khách'} • {rev.branchName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-zinc-900 border border-amber-500/30 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-100 bg-zinc-950 rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-zinc-100">
              Gửi Đánh Giá Trải Nghiệm
            </h3>

            <form onSubmit={handleAddReview} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Tên Của Bạn *</label>
                <input
                  type="text"
                  required
                  placeholder="VD: Anh Nam"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Mức Độ Hài Lòng (Số Sao)</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setRating(s)}
                      className={`p-2 rounded-xl border ${
                        rating >= s ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                      }`}
                    >
                      ★ {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Món Ăn Bạn Đã Thưởng Thức</label>
                <input
                  type="text"
                  placeholder="VD: Dê ủ trấu, Tôm hùm bỏ lò..."
                  value={dishOrdered}
                  onChange={(e) => setDishOrdered(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-300 mb-1">Nội Dung Đánh Giá *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Chia sẻ nhận xét của bạn về hương vị món ăn, không gian và thái độ phục vụ..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-zinc-100"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Gửi Đánh Giá Của Bạn</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
