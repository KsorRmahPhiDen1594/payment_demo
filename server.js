// Load biến môi trường từ file .env (nếu có)
require('dotenv').config();

const express = require("express");
const path = require("path");

const app = express();
// Cổng mặc định. Nếu bạn muốn thay đổi, đặt PORT trong .env
const PORT = process.env.PORT || 3000;

// Cấu hình EJS để render views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Phục vụ file tĩnh (CSS, ảnh, v.v.) từ thư mục public
app.use(express.static(path.join(__dirname, "public")));

// Phân tích body JSON cho các route API
app.use(express.json());

// Mount router cho API thanh toán (đã viết trong routes/payments.js)
// Các endpoint chính: POST /api/payments/create-invoice và GET /api/payments/:id/status
app.use('/api/payments', require('./routes/payments'));

// Route hiển thị trang checkout
app.get("/checkout", (req, res) => {
  res.render("checkout", {
    item: {
      name: "MVMT WATCH",
      details: "WATER RESISTANT",
      priceBTC: 0.888888
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}/checkout`);
});