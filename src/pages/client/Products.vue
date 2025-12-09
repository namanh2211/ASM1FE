<template>
    <section class="product-page py-5 bg-light">
        <div class="container">
            <!-- 🌟 Tiêu đề trang -->
            <div class="text-center mb-5">
                <h2 class="fw-bold text-uppercase mb-2">Danh mục sản phẩm</h2>
                <p class="text-muted">
                    Chọn danh mục và cách sắp xếp để xem các sản phẩm công nghệ hot nhất tại
                    <strong>TechStore</strong>.
                </p>
            </div>

            <!-- 🧭 Thanh lọc -->
            <div class="d-flex flex-column align-items-center gap-3 mb-4">

                <!-- 🔵 Lọc theo danh mục -->
                <div class="d-flex flex-wrap gap-2 justify-content-center">
                    <button v-for="cat in categories" :key="cat" @click="selectedCategory = cat"
                        class="btn rounded-pill px-4 fw-semibold"
                        :class="selectedCategory === cat ? 'btn-primary text-white' : 'btn-outline-primary'">
                        {{ cat }}
                    </button>
                </div>

                <!-- 🔵 Lọc theo thương hiệu -->
                <div class="d-flex flex-wrap gap-2 justify-content-center">
                    <button v-for="brand in brands" :key="brand" @click="selectedBrand = brand"
                        class="btn rounded-pill px-4 fw-semibold"
                        :class="selectedBrand === brand ? 'btn-dark text-white' : 'btn-outline-dark'">
                        {{ brand }}
                    </button>
                </div>

                <!-- 🔵 Sắp xếp -->
                <div>
                    <select v-model="sortOrder" class="form-select shadow-sm"
                        style="border-radius: 50px; padding: 8px 18px; width: 200px;">
                        <option value="default">Sắp xếp theo</option>
                        <option value="asc">Giá tăng dần</option>
                        <option value="desc">Giá giảm dần</option>
                    </select>
                </div>
            </div>


            <!-- 🛒 Danh sách sản phẩm -->
            <div class="row g-4">
                <div v-for="item in filteredProducts" :key="item.id" class="col-12 col-sm-6 col-lg-3">
                    <div class="card border-0 shadow-sm h-100 product-card overflow-hidden">

                        <div class="position-relative">
                            <img :src="item.img" class="card-img-top" :alt="item.title" style="cursor: pointer"
                                @click="viewDetail(item)" />
                            <span class="badge bg-danger position-absolute top-0 end-0 m-2 px-2 py-1 small">
                                {{ item.badge }}
                            </span>
                        </div>

                        <div class="card-body text-center">
                            <h6 class="fw-bold text-dark mb-2">{{ item.title }}</h6>

                            <div class="rating mb-2">
                                <i v-for="star in 5" :key="star"
                                    :class="['bi', star <= item.rating ? 'bi-star-fill text-warning' : 'bi-star text-secondary']"></i>
                            </div>

                            <p class="text-danger fw-semibold mb-1">{{ item.price }}</p>
                            <p class="text-muted small">{{ item.description }}</p>

                            <div class="d-flex justify-content-center align-items-center gap-2 mt-3">
                                <button class="btn btn-dark btn-sm rounded-pill px-3" @click="addToCart(item)">
                                    <i class="bi bi-cart-plus me-1"></i> Mua ngay
                                </button>

                                <button class="btn btn-outline-dark btn-sm rounded-pill px-3" @click="viewDetail(item)">
                                    <i class="bi bi-eye me-1"></i> Xem chi tiết
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div v-if="filteredProducts.length === 0" class="text-center py-5 text-muted">
                <i class="bi bi-search fs-2 d-block mb-2"></i>
                Không có sản phẩm nào trong danh mục này!
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// --------------------------
// 1️⃣ Bộ lọc danh mục
// --------------------------
const categories = ["Tất cả", "Điện thoại", "Laptop", "Tablet", "Đồng hồ", "Phụ kiện"];
const selectedCategory = ref("Tất cả");

// --------------------------
// 2️⃣ Bộ lọc thương hiệu
// --------------------------
const brands = ["Tất cả", "Apple", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme"];
const selectedBrand = ref("Tất cả");

// --------------------------
// 3️⃣ Sắp xếp
// --------------------------
const sortOrder = ref("default");


// --------------------------
// 4️⃣ Dữ liệu sản phẩm
// --------------------------
const products = ref([
    // ----- APPLE -----
    { id: 1, title: "iPhone 15 Pro Max", brand: "Apple", category: "Điện thoại", price: "32.990.000₫", numericPrice: 32990000, description: "Hiệu năng mạnh mẽ, camera siêu nét, thiết kế sang trọng.", rating: 5, badge: "Hot", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 2, title: "iPhone 14 Pro", brand: "Apple", category: "Điện thoại", price: "27.990.000₫", numericPrice: 27990000, description: "Màn hình Dynamic Island, chip A16 Bionic siêu nhanh.", rating: 5, badge: "New", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 3, title: "iPhone 13", brand: "Apple", category: "Điện thoại", price: "18.990.000₫", numericPrice: 18990000, description: "Chip A15 mạnh mẽ, camera kép chuyên nghiệp.", rating: 4, badge: "Sale", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },

    // ----- SAMSUNG -----
    { id: 4, title: "Samsung Galaxy S24 Ultra", brand: "Samsung", category: "Điện thoại", price: "28.990.000₫", numericPrice: 28990000, description: "Màn hình AMOLED 120Hz, bút S-Pen tiện dụng.", rating: 5, badge: "Hot", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 5, title: "Samsung Galaxy Z Flip5", brand: "Samsung", category: "Điện thoại", price: "23.490.000₫", numericPrice: 23490000, description: "Thiết kế gập độc đáo, sang trọng và tinh tế.", rating: 4, badge: "New", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 6, title: "Samsung Galaxy A55", brand: "Samsung", category: "Điện thoại", price: "10.490.000₫", numericPrice: 10490000, description: "Màn hình Super AMOLED, pin 5000mAh bền bỉ.", rating: 4, badge: "Sale", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },

    // ----- XIAOMI -----
    { id: 7, title: "Xiaomi 14 Pro", brand: "Xiaomi", category: "Điện thoại", price: "21.490.000₫", numericPrice: 21490000, description: "Chip Snapdragon 8 Gen 3, sạc nhanh 120W.", rating: 5, badge: "Hot", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 8, title: "Xiaomi Redmi Note 13 Pro+", brand: "Xiaomi", category: "Điện thoại", price: "9.990.000₫", numericPrice: 9990000, description: "Camera 200MP, sạc nhanh 120W, thiết kế trẻ trung.", rating: 4, badge: "New", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },

    // ----- OPPO -----
    { id: 9, title: "OPPO Find X7", brand: "OPPO", category: "Điện thoại", price: "19.990.000₫", numericPrice: 19990000, description: "Camera Hasselblad, màn hình OLED 120Hz.", rating: 4, badge: "Hot", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 10, title: "OPPO Reno 11 Pro", brand: "OPPO", category: "Điện thoại", price: "13.990.000₫", numericPrice: 13990000, description: "Thiết kế mảnh mai, camera chụp chân dung đẹp.", rating: 5, badge: "Sale", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },

    // ----- VIVO -----
    { id: 11, title: "Vivo V30 Pro", brand: "Vivo", category: "Điện thoại", price: "13.490.000₫", numericPrice: 13490000, description: "Thiết kế mỏng nhẹ, camera ZEISS ấn tượng, pin bền bỉ.", rating: 5, badge: "Hot", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 12, title: "Vivo Y100 5G", brand: "Vivo", category: "Điện thoại", price: "7.990.000₫", numericPrice: 7990000, description: "Màn hình AMOLED, hiệu năng mạnh mẽ, pin 5000mAh.", rating: 4, badge: "New", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },

    // ----- REALME -----
    { id: 13, title: "Realme GT5", brand: "Realme", category: "Điện thoại", price: "12.990.000₫", numericPrice: 12990000, description: "Hiệu năng đỉnh cao, sạc nhanh 240W.", rating: 4, badge: "Hot", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
    { id: 14, title: "Realme 12 Pro+", brand: "Realme", category: "Điện thoại", price: "10.990.000₫", numericPrice: 10990000, description: "Camera tiềm vọng 64MP, thiết kế da sang trọng.", rating: 5, badge: "New", img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:400:400/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg" },
]);


// --------------------------
// 5️⃣ Hàm lọc & sắp xếp nâng cấp
// --------------------------
const filteredProducts = computed(() => {
    let result = products.value;

    // 🔵 Lọc theo danh mục
    if (selectedCategory.value !== "Tất cả") {
        result = result.filter((p) => p.category === selectedCategory.value);
    }

    // 🔵 Lọc theo thương hiệu
    if (selectedBrand.value !== "Tất cả") {
        result = result.filter((p) => p.brand === selectedBrand.value);
    }

    // 🔵 Sắp xếp theo giá
    if (sortOrder.value === "asc") {
        result = [...result].sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortOrder.value === "desc") {
        result = [...result].sort((a, b) => b.numericPrice - a.numericPrice);
    }

    return result;
});


// --------------------------
// 6️⃣ Action
// --------------------------
const addToCart = (item) => {
    alert(`🛒 Đã thêm "${item.title}" vào giỏ hàng!`);
};

const viewDetail = (item) => {
    router.push({
        name: "ProductDetail",
        params: { id: item.id },
        state: { product: item },
    });
};
</script>

<style scoped></style>
