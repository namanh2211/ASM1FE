<template>
  <section class="product-detail-page py-5 bg-light">
    <div class="container">

      <!-- ========================== -->
      <!-- ẢNH + THÔNG TIN SẢN PHẨM -->
      <!-- ========================== -->
      <div class="row align-items-center">
        <!-- 🖼 Ảnh sản phẩm -->
        <div class="col-md-5 mb-4 mb-md-0">
          <div class="product-image shadow-sm rounded-4 overflow-hidden bg-white">
            <img :src="product.img" alt="product" class="img-fluid w-100" />
          </div>
        </div>

        <!-- 📋 Thông tin sản phẩm -->
        <div class="col-md-7">
          <h2 class="fw-bold mb-3">{{ product.title }}</h2>

          <div class="rating mb-2">
            <i v-for="star in 5" :key="star" :class="[
              'bi',
              star <= product.rating ? 'bi-star-fill text-warning' : 'bi-star text-secondary',
            ]"></i>
            <span class="text-muted small ms-2">(Đánh giá {{ product.rating }}/5)</span>
          </div>

          <h4 class="text-danger fw-bold mb-3">{{ product.price }}</h4>

          <p class="text-muted mb-4">{{ product.description }}</p>

          <!-- Số lượng -->
          <div class="d-flex align-items-center mb-4">
            <label class="me-3 fw-semibold">Số lượng:</label>
            <input type="number" v-model="quantity" min="1" class="form-control shadow-sm"
              style="width: 100px; border-radius: 50px; text-align: center" />
          </div>

          <!-- Nút hành động -->
          <div class="d-flex flex-wrap gap-3">
            <button class="btn btn-dark rounded-pill px-4 py-2 fw-semibold" @click="addToCart">
              <i class="bi bi-cart-plus me-2"></i> Thêm vào giỏ hàng
            </button>
            <button class="btn btn-outline-dark rounded-pill px-4 py-2 fw-semibold">
              <i class="bi bi-heart me-2"></i> Yêu thích
            </button>
          </div>
        </div>
      </div>



      <!-- ========================== -->
      <!--  🔥 SẢN PHẨM LIÊN QUAN -->
      <!-- ========================== -->
      <div class="related-products mt-5">
        <h4 class="fw-bold mb-4 text-uppercase text-center">Sản phẩm liên quan</h4>

        <div class="row g-4">
          <div v-for="item in relatedProducts" :key="item.id" class="col-12 col-sm-6 col-lg-3">
            <div class="card border-0 shadow-sm h-100 text-center product-card">
              <img :src="item.img" class="card-img-top" :alt="item.title" />
              <div class="card-body">
                <h6 class="fw-semibold">{{ item.title }}</h6>
                <p class="text-danger fw-bold">{{ item.price }}</p>
                <button class="btn btn-sm btn-outline-dark rounded-pill px-3">
                  Xem chi tiết
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>



      <!-- ========================== -->
      <!-- ⭐ ĐÁNH GIÁ & BÌNH LUẬN -->
      <!-- ========================== -->
      <div class="reviews mt-5">
        <h4 class="fw-bold mb-4 text-uppercase">Đánh giá & Bình luận</h4>

        <!-- Form đánh giá -->
        <div class="card shadow-sm border-0 p-4 mb-4">
          <h5 class="fw-semibold mb-3">Bạn đánh giá sản phẩm này như thế nào?</h5>

          <!-- Rating sao -->
          <div class="rating-select mb-3">
            <i v-for="star in 5" :key="'select-' + star" class="bi fs-3 me-1 cursor-pointer"
              :class="star <= newReview.rating ? 'bi-star-fill text-warning' : 'bi-star text-secondary'"
              @click="newReview.rating = star"></i>
          </div>

          <input v-model="newReview.name" class="form-control mb-3 rounded-pill shadow-sm"
            placeholder="Nhập tên của bạn" />

          <textarea v-model="newReview.comment" rows="3" class="form-control mb-3 shadow-sm rounded-4"
            placeholder="Chia sẻ cảm nhận của bạn..."></textarea>

          <button class="btn btn-dark px-4 rounded-pill fw-semibold" @click="submitReview">
            Gửi đánh giá
          </button>
        </div>

        <!-- Danh sách đánh giá -->
        <div class="review-list">
          <div v-for="rv in reviews" :key="rv.id" class="border rounded-4 p-3 mb-3 bg-white shadow-sm">
            <div class="d-flex justify-content-between align-items-center">
              <h6 class="fw-bold mb-1">{{ rv.name }}</h6>
              <div>
                <i v-for="star in 5" :key="'show-' + rv.id + '-' + star" :class="[
                  'bi',
                  'me-1',
                  star <= rv.rating ? 'bi-star-fill text-warning' : 'bi-star text-secondary'
                ]"></i>
              </div>
            </div>

            <p class="text-muted small mb-1">{{ rv.date }}</p>
            <p class="mb-0">{{ rv.comment }}</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";



/* ------------------------- */
/*   THÔNG TIN SẢN PHẨM      */
/* ------------------------- */
const product = ref({
  id: 1,
  title: "iPhone 15 Pro Max",
  price: "32.990.000₫",
  description:
    "iPhone 15 Pro Max sở hữu thiết kế titan bền bỉ, chip A17 Pro mạnh mẽ và camera zoom quang học 5x. Trải nghiệm hiệu năng đỉnh cao cùng chất lượng hiển thị siêu sắc nét.",
  rating: 5,
  img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:500:500/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
});

const quantity = ref(1);

const relatedProducts = ref([
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    price: "28.990.000₫",
    img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
  },
  {
    id: 3,
    title: "Xiaomi 14 Pro",
    price: "21.490.000₫",
    img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
  },
  {
    id: 4,
    title: "OPPO Find X7",
    price: "19.990.000₫",
    img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
  },
  {
    id: 5,
    title: "Vivo V30 Pro",
    price: "13.490.000₫",
    img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
  },
]);

const addToCart = () => {
  alert(`🛒 Đã thêm ${quantity.value} sản phẩm "${product.value.title}" vào giỏ hàng!`);
};



/* ------------------------- */
/*   ⭐ PHẦN REVIEW - COMMENT */
/* ------------------------- */
const reviews = ref([
  {
    id: 1,
    name: "Nguyễn Minh",
    rating: 5,
    comment: "Sản phẩm cực kỳ chất lượng, pin trâu và camera quá đẹp!",
    date: "10/01/2025",
  },
  {
    id: 2,
    name: "Trần Hòa",
    rating: 4,
    comment: "Máy xài mượt nhưng hơi nóng khi chơi game.",
    date: "12/01/2025",
  },
]);

const newReview = ref({
  name: "",
  rating: 0,
  comment: "",
});

const submitReview = () => {
  if (!newReview.value.name || !newReview.value.comment || newReview.value.rating === 0) {
    alert("⚠️ Vui lòng nhập đầy đủ thông tin và chọn số sao!");
    return;
  }

  reviews.value.unshift({
    id: Date.now(),
    name: newReview.value.name,
    rating: newReview.value.rating,
    comment: newReview.value.comment,
    date: new Date().toLocaleDateString("vi-VN"),
  });

  newReview.value = { name: "", rating: 0, comment: "" };

  alert("✨ Cảm ơn bạn đã gửi đánh giá!");
};
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
</style>
