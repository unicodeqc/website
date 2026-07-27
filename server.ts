import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy GoogleGenAI client helper
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY process env is missing.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", restaurant: "Sơn Hải Vương - Dê, Gà & Hải Sản Premium" });
});

// AI Menu & Sommelier Recommendation Endpoint
app.post("/api/ai-recommend", async (req, res) => {
  try {
    const { guests, budgetPerGuest, occasion, preferences, branch } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "Chưa cấu hình GEMINI_API_KEY trong hệ thống. Vui lòng kiểm tra cài đặt.",
      });
    }

    const ai = getAiClient();

    const prompt = `Bạn là Trợ lý Chuyên gia Ẩm thực & Sommelier Trưởng của Nhà Hàng Cao Cấp "Sơn Hải Vương" - chuyên 3 dòng sản phẩm cốt lõi: Dê Núi Ninh Bình, Gà Đồi Chạy Bộ và Hải Sản Tươi Sống Bể Kính.

Thông tin khách hàng cung cấp:
- Số lượng khách: ${guests || 4} người
- Ngân sách ước tính: ${budgetPerGuest || "500.000"} VNĐ/người
- Dịp tiệc: ${occasion || "Họp mặt gia đình / Tiếp khách"}
- Khẩu vị & Gợi ý đặc biệt: ${preferences || "Muốn thử cả 3 đặc sản Dê, Gà và Hải sản"}
- Chi nhánh dự định: ${branch || "Tây Hồ, Hà Nội"}

Nhiệm vụ của bạn:
Hãy thiết kế 1 Thực Đơn Tiệc Hoàng Gia độc quyền cho nhóm khách trên, đảm bảo hài hòa hương vị giữa Sơn (Dê, Gà) và Hải (Hải Sản), phù hợp ngân sách và mang lại trải nghiệm đỉnh cao.

Vui lòng trả về kết quả cấu trúc JSON hợp lệ (không chứa markdown triple backticks nếu có thể, hoặc chuẩn JSON) với cấu trúc sau:
{
  "menuTitle": "Tên thực đơn gợi ý (ví dụ: Thực Đơn Tiệc Vương Giả Sơn Hải)",
  "totalEstimatedPrice": "Tổng chi phí ước tính (VNĐ)",
  "pricePerPerson": "Giá trung bình/người",
  "chefNote": "Lời chúc & tư vấn từ Bếp Trưởng về sự kết hợp hương vị và nghệ thuật thưởng thức",
  "winePairing": "Gợi ý loại Rượu vang hoặc Rượu nếp truyền thống cao cấp đi kèm",
  "dishes": [
    {
      "category": "Khai vị / Món Dê / Món Gà / Món Hải Sản / Lẩu / Tráng miệng",
      "name": "Tên món ăn hấp dẫn",
      "description": "Mô tả hương vị & cách chế biến độc đáo",
      "portion": "Khẩu phần phù hợp cho số người"
    }
  ],
  "vipTip": "Bí quyết hoặc dịch vụ đi kèm nên chọn (ví dụ: Đặt phòng VIP Karaoke, Yêu cầu chế biến tại bàn...)"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    try {
      const parsedData = JSON.parse(text);
      return res.json({ success: true, recommendation: parsedData });
    } catch {
      return res.json({
        success: true,
        recommendation: {
          menuTitle: "Thực Đơn Tiệc Hoàng Gia Sơn Hải Vương",
          totalEstimatedPrice: `${(guests || 4) * 600000} VNĐ`,
          pricePerPerson: "600.000 VNĐ / người",
          chefNote: "Sự kết hợp tinh tế giữa Dê Tươi Ủ Trấu Ninh Bình, Gà Đồi Nướng Lu Đất Sét và Tôm Hùm Bỏ Lò Phô Mai.",
          winePairing: "Rượu Nếp Cái Hoa Vàng Hạ Thổ hoặc Vang Đỏ Cabernet Sauvignon",
          dishes: [
            { category: "Khai vị", name: "Dê Tái Chanh Ninh Bình", description: "Thịt dê tươi giòn ngọt trộn riềng, sả, vừng rang và lá mơ tây", portion: "1 đĩa lớn" },
            { category: "Món Dê", name: "Dê Nướng Tảng Sốt Mắm Tôm Rựa Mận", description: "Thịt đùi dê ướp thảo mộc nướng than hoa thơm nức", portion: "1 đĩa VIP" },
            { category: "Món Gà", name: "Gà Đồi Hấp Lá Chanh & Xôi Nếp Bó Mật", description: "Gà ri da vàng óng hấp lá chanh rừng ăn kèm xôi chiên", portion: "1 con" },
            { category: "Hải Sản", name: "Tôm Hùm Bỏ Lò Phô Mai Mozzarella", description: "Tôm hùm bông sống bắt tại bể, sốt phô Mai béo ngậy", portion: "2 con" },
            { category: "Món Lẩu", name: "Lẩu Hải Sản Sơn Hải Hoàng Gia", description: "Nước dùng chua cay đậm đà, nhúng mực lá, ngêu, cá nhồng", portion: "1 nồi lớn" }
          ],
          vipTip: "Nên chọn Phòng VIP Sơn Thủy với hệ thống cách âm và tầm nhìn sân vườn bể cá KOI."
        }
      });
    }

  } catch (error: unknown) {
    console.error("AI Sommelier Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Đã có lỗi xảy ra khi gọi AI Recommender";
    return res.status(500).json({ error: errorMessage });
  }
});

async function startServer() {
  // Vite middleware for dev or static server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server "Sơn Hải Vương" running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
