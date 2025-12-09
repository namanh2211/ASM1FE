<script setup>
import Banner from '../../components/Banner.vue'

// ====== DỮ LIỆU THƯƠNG HIỆU ======
const brands = [
    { name: "Apple", logo: "https://cdnv2.tgdd.vn/mwg-static/common/Category/57/03/5703d996359650c57421b72f3f7ff5cd.png" },
    { name: "Samsung", logo: "https://cdnv2.tgdd.vn/mwg-static/common/Category/9d/f7/9df70915705114c97ae7be059d2c7887.png" },
    { name: "Xiaomi", logo: "https://cdnv2.tgdd.vn/mwg-static/common/Category/e9/df/e9df3ae9fb60a1460e9030975d0e024a.png" },
    { name: "OPPO", logo: "https://cdnv2.tgdd.vn/mwg-static/common/Category/2c/ea/2cea467041fb9effb3a6d3dcc88f38f8.png" },
    { name: "Vivo", logo: "https://cdnv2.tgdd.vn/mwg-static/common/Category/78/38/783870ef310908b123c50cb43b8f6f92.png" },
    { name: "Realme", logo: "https://cdnv2.tgdd.vn/mwg-static/common/Category/54/2a/542a235b0e366a11fd855108dd9c499c.png" },
];

// ====== DỮ LIỆU SẢN PHẨM ======
const products = [
    {
        id: 1,
        title: "iPhone 15 Pro Max",
        price: "32.990.000₫",
        description: "Hiệu năng mạnh mẽ, camera đỉnh cao, sang trọng từng chi tiết.",
        rating: 5,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 2,
        title: "Samsung Galaxy S24 Ultra",
        price: "28.990.000₫",
        description: "Cấu hình vượt trội, bút S-Pen tiện lợi, thiết kế sang trọng.",
        rating: 4,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 3,
        title: "Xiaomi 14 Pro",
        price: "21.490.000₫",
        description: "Chip Snapdragon 8 Gen 3, sạc nhanh 120W, màn hình 2K siêu sáng.",
        rating: 5,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 4,
        title: "OPPO Find X7",
        price: "19.990.000₫",
        description: "Camera Hasselblad, màn hình OLED 120Hz, sang trọng hiện đại.",
        rating: 4,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 5,
        title: "Vivo V30 Pro",
        price: "13.490.000₫",
        description: "Thiết kế mỏng nhẹ, camera ZEISS ấn tượng, pin bền bỉ.",
        rating: 5,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 6,
        title: "Realme GT5",
        price: "12.990.000₫",
        description: "Hiệu năng đỉnh cao với Snapdragon 8 Gen 2, sạc nhanh 240W.",
        rating: 4,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 7,
        title: "Asus ROG Phone 8",
        price: "25.990.000₫",
        description: "Gaming phone mạnh mẽ, tản nhiệt tốt, màn hình AMOLED 165Hz.",
        rating: 5,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 8,
        title: "Google Pixel 8 Pro",
        price: "27.490.000₫",
        description: "Camera AI xuất sắc, thiết kế tinh tế, Android gốc mượt mà.",
        rating: 5,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
];

// ====== DỮ LIỆU BLOG ======
const posts = [
    {
        id: 1,
        title: "So sánh iPhone 16 và iPhone 15: Có đáng nâng cấp?",
        excerpt: "iPhone 16 mang đến nhiều cải tiến về hiệu năng và camera.",
        img: "https://cdn-media.sforum.vn/storage/app/media/thanhdat/2025/Redmi15C/so-sanh-xiaomi-redmi-15c-vs-tecno-spark-30-5g.jpg",
    },
    {
        id: 2,
        title: "Top 5 điện thoại đáng mua cuối năm 2024",
        excerpt: "Danh sách smartphone nổi bật nhất từ flagship đến tầm trung.",
        img: "https://cdn-media.sforum.vn/storage/app/media/trannghia/Ecovacs/Huawei-FreeBuds-Pro-5-ra-mat-1.jpg",
    },
    {
        id: 3,
        title: "Hướng dẫn chọn điện thoại phù hợp với nhu cầu",
        excerpt: "Cách chọn smartphone phù hợp cho học tập, công việc và giải trí.",
        img: "https://cdn-media.sforum.vn/storage/app/media/trannghia/Ecovacs/nubia-z80-ultra-ra-mat-2.jpg",
    },
];
</script>

<template>
    <!-- 🖼️ Banner chỉ hiển thị ở trang chủ -->
    <Banner />

    <!-- 💥 THƯƠNG HIỆU NỔI BẬT -->
    <section class="brand-section py-5" data-aos="fade-up">
        <div class="container text-center">
            <h4 class="fw-bold text-uppercase mb-4">Thương hiệu nổi bật</h4>
            <div class="row g-4 justify-content-center">
                <div class="col-6 col-md-2" v-for="brand in brands" :key="brand.name">
                    <div class="brand-card shadow-sm p-3 rounded-3 bg-white">
                        <img :src="brand.logo" :alt="brand.name" class="img-fluid mb-2" style="max-height: 50px" />
                        <p class="fw-semibold small m-0">{{ brand.name }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 💎 SẢN PHẨM NỔI BẬT -->
    <div class="container my-5" data-aos="fade-up" data-aos-delay="100">
        <div class="d-flex align-items-center justify-content-between mb-3">
            <h4 class="fw-bold text-uppercase">Sản phẩm nổi bật</h4>
            <a href="#" class="btn-view-all">
                Xem tất cả <i class="bi bi-arrow-right-short"></i>
            </a>
        </div>

        <div class="row g-4">
            <div v-for="item in products" :key="item.id" class="col-12 col-sm-6 col-lg-3">
                <div class="card border-0 shadow-sm h-100 product-card">
                    <img :src="item.img" class="card-img-top rounded-top" alt="Product Image" />
                    <div class="card-body text-center">
                        <h6 class="card-title fw-bold">{{ item.title }}</h6>
                        <div class="rating mb-2">
                            <i v-for="star in 5" :key="star"
                                :class="['bi', star <= item.rating ? 'bi-star-fill text-warning' : 'bi-star text-secondary']"></i>
                        </div>
                        <p class="text-danger fw-semibold mb-1">{{ item.price }}</p>
                        <p class="text-muted small">{{ item.description }}</p>
                        <a href="#" class="btn btn-primary btn-sm px-3">Mua ngay</a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- 📰 TIN TỨC MỚI NHẤT -->
    <section class="blog-section py-4 bg-white" data-aos="fade-up" data-aos-delay="200">
        <div class="container">
            <div class="d-flex align-items-center justify-content-between mb-3">
                <h5 class="fw-bold text-uppercase m-0">Tin tức</h5>
                <a href="#" class="btn-view-all">
                    Xem tất cả <i class="bi bi-arrow-right-short"></i>
                </a>
            </div>

            <!-- 🔹 Dùng flex scroll ngang -->
            <div class="blog-scroll d-flex gap-3 overflow-auto pb-2">
                <div v-for="post in posts" :key="post.id" class="blog-card bg-light rounded-4 shadow-sm flex-shrink-0">
                    <img :src="post.img" class="rounded-top" alt="">
                    <div class="p-3">
                        <h6 class="fw-semibold small mb-2">{{ post.title }}</h6>
                        <p class="text-muted small mb-2">{{ post.excerpt }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 💌 ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI -->
    <section class="py-5 text-center" style="background-color: #fff; color: #000;" data-aos="fade-up"
        data-aos-delay="300">
        <div class="container">
            <div class="mx-auto p-5 rounded-4 shadow-sm"
                style="max-width: 700px; background: #f8f9fa; border: 1px solid #eee;">
                <h3 class="fw-bold mb-2" style="color: #000;">Đăng ký nhận tin khuyến mãi</h3>
                <p class="mb-4 text-secondary">
                    Nhận thông tin sản phẩm và ưu đãi mới nhất từ
                    <span class="fw-semibold text-dark">TechStore</span>!
                </p>

                <form class="d-flex justify-content-center flex-wrap gap-2" style="max-width: 500px; margin: 0 auto;">
                    <input type="email" class="form-control" placeholder="Nhập email của bạn" required
                        style="min-width: 260px; border-radius: 50px; padding: 10px 16px; border: 1px solid #ccc;" />
                    <button type="submit" class="fw-semibold px-4"
                        style="background-color: #000; color: #fff; border: none; border-radius: 50px; transition: all 0.3s ease;"
                        onmouseover="this.style.backgroundColor='#fff'; this.style.color='#000'; this.style.border='1px solid #000'; this.style.transform='translateY(-2px)'"
                        onmouseout="this.style.backgroundColor='#000'; this.style.color='#fff'; this.style.border='none'; this.style.transform='none'">
                        Đăng ký
                    </button>
                </form>
            </div>
        </div>
    </section>
</template>
