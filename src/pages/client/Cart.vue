<template>
  <section class="cart-section py-5 bg-light">
    <div class="container">
      <!-- 🛒 Tiêu đề -->
      <div class="text-center mb-5">
        <h2 class="fw-bold text-uppercase mb-2">Giỏ hàng của bạn</h2>
        <p class="text-muted">Kiểm tra lại các sản phẩm trước khi thanh toán tại <strong>TechStore</strong>.</p>
      </div>

      <!-- 🚫 Nếu giỏ hàng trống -->
      <div v-if="cart.length === 0" class="text-center py-5 text-muted">
        <i class="bi bi-cart-x fs-1 d-block mb-3"></i>
        <p class="fw-semibold">Giỏ hàng của bạn đang trống!</p>
        <router-link to="/san-pham" class="btn btn-dark rounded-pill mt-3 px-4">
          <i class="bi bi-bag-plus me-1"></i> Mua sắm ngay
        </router-link>
      </div>

      <!-- 🧾 Danh sách sản phẩm -->
      <div v-else class="row g-4">
        <div class="col-12 col-lg-8">
          <div class="card border-0 shadow-sm rounded-4 p-3">
            <div v-for="item in cart" :key="item.id" class="d-flex align-items-center border-bottom py-3">
              <img :src="item.img" :alt="item.title" class="rounded me-3"
                style="width: 80px; height: 80px; object-fit: cover;" />
              <div class="flex-grow-1">
                <h6 class="fw-bold mb-1">{{ item.title }}</h6>
                <p class="text-danger fw-semibold mb-1">{{ formatCurrency(item.price) }}</p>
                <p class="text-muted small mb-1">{{ item.description }}</p>
              </div>

              <!-- Số lượng -->
              <div class="d-flex align-items-center">
                <button class="btn btn-outline-secondary btn-sm rounded-circle" @click="decrease(item)">-</button>
                <span class="mx-2 fw-semibold">{{ item.quantity }}</span>
                <button class="btn btn-outline-secondary btn-sm rounded-circle" @click="increase(item)">+</button>
              </div>

              <!-- Xóa -->
              <button class="btn btn-outline-danger btn-sm ms-3" @click="remove(item)">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- 💰 Tổng tiền -->
        <div class="col-12 col-lg-4">
          <div class="card border-0 shadow-sm rounded-4 p-4 sticky-top" style="top: 100px;">
            <h5 class="fw-bold mb-3">Tóm tắt đơn hàng</h5>
            <div class="d-flex justify-content-between mb-2">
              <span>Tạm tính:</span>
              <span>{{ formatCurrency(subtotal) }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Phí vận chuyển:</span>
              <span>{{ formatCurrency(shipping) }}</span>
            </div>
            <hr />
            <div class="d-flex justify-content-between fw-bold fs-5 mb-3">
              <span>Tổng cộng:</span>
              <span class="text-danger">{{ formatCurrency(total) }}</span>
            </div>
            <button class="btn btn-primary w-100 rounded-pill fw-semibold py-2" @click="$router.push('/thanh-toan')">
              <i class="bi bi-credit-card me-1"></i> Thanh toán
            </button>

          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";

// Dữ liệu mẫu giỏ hàng
const cart = ref([
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    price: 32990000,
    description: "Phiên bản mới nhất, sang trọng và mạnh mẽ.",
    img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    quantity: 1,
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    price: 28990000,
    description: "Bút S-Pen tiện lợi, màn hình 120Hz sắc nét.",
    img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:300:300/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    quantity: 1,
  },
]);

// Tính toán
const shipping = 30000;
const subtotal = computed(() => cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0));
const total = computed(() => subtotal.value + shipping);

// Hàm định dạng tiền
const formatCurrency = (num) => num.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

// Hàm xử lý
const increase = (item) => (item.quantity += 1);
const decrease = (item) => {
  if (item.quantity > 1) item.quantity -= 1;
};
const remove = (item) => {
  cart.value = cart.value.filter((p) => p.id !== item.id);
};
</script>
