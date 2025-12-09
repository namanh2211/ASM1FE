<template>
    <section class="checkout-page py-5 bg-light">
        <div class="container">

            <!-- ======= TIÊU ĐỀ ======= -->
            <h2 class="fw-bold mb-4 text-center">Thanh toán đơn hàng</h2>

            <div class="row g-4">

                <!-- ========================== -->
                <!--  📝 THÔNG TIN GIAO HÀNG   -->
                <!-- ========================== -->
                <div class="col-lg-7">
                    <div class="card shadow-sm p-4 border-0 mb-4">
                        <h4 class="fw-bold mb-3">Thông tin giao hàng</h4>

                        <div class="row g-3">
                            <div class="col-md-6">
                                <input v-model="checkout.name" type="text" class="form-control p-3 rounded-3"
                                    placeholder="Họ và tên" />
                            </div>

                            <div class="col-md-6">
                                <input v-model="checkout.phone" type="text" class="form-control p-3 rounded-3"
                                    placeholder="Số điện thoại" />
                            </div>

                            <div class="col-12">
                                <input v-model="checkout.email" type="email" class="form-control p-3 rounded-3"
                                    placeholder="Email" />
                            </div>

                            <div class="col-12">
                                <input v-model="checkout.address" type="text" class="form-control p-3 rounded-3"
                                    placeholder="Địa chỉ nhận hàng" />
                            </div>

                            <div class="col-md-6">
                                <select v-model="checkout.city" class="form-control p-3 rounded-3">
                                    <option disabled value="">Tỉnh / Thành phố</option>
                                    <option v-for="c in cities" :key="c">{{ c }}</option>
                                </select>
                            </div>

                            <div class="col-md-6">
                                <select v-model="checkout.district" class="form-control p-3 rounded-3">
                                    <option disabled value="">Quận / Huyện</option>
                                    <option v-for="d in districts" :key="d">{{ d }}</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- ========================== -->
                    <!--   💳 PHƯƠNG THỨC THANH TOÁN -->
                    <!-- ========================== -->
                    <div class="card shadow-sm p-4 border-0">
                        <h4 class="fw-bold mb-3">Phương thức thanh toán</h4>

                        <div class="form-check mb-2">
                            <input class="form-check-input" type="radio" value="cod" v-model="checkout.payment" />
                            <label class="form-check-label">
                                Thanh toán khi nhận hàng (COD)
                            </label>
                        </div>

                        <div class="form-check mb-2">
                            <input class="form-check-input" type="radio" value="bank" v-model="checkout.payment" />
                            <label class="form-check-label">
                                Chuyển khoản ngân hàng
                            </label>
                        </div>

                        <div class="form-check mb-2">
                            <input class="form-check-input" type="radio" value="momo" v-model="checkout.payment" />
                            <label class="form-check-label">
                                Ví MoMo
                            </label>
                        </div>

                        <div class="form-check mb-2">
                            <input class="form-check-input" type="radio" value="vnpay" v-model="checkout.payment" />
                            <label class="form-check-label">
                                VNPay / QR Code
                            </label>
                        </div>
                    </div>
                </div>

                <!-- ========================== -->
                <!--  🧾 TÓM TẮT ĐƠN HÀNG        -->
                <!-- ========================== -->
                <div class="col-lg-5">
                    <div class="card shadow-sm p-4 border-0">
                        <h4 class="fw-bold mb-3">Đơn hàng của bạn</h4>

                        <div v-for="item in cart" :key="item.id" class="d-flex align-items-center mb-3">
                            <img :src="item.img" class="rounded me-3 border" width="70" height="70" />

                            <div class="flex-grow-1">
                                <h6 class="fw-semibold mb-1">{{ item.title }}</h6>
                                <p class="text-muted small mb-1">Số lượng: {{ item.qty }}</p>
                            </div>

                            <div class="fw-bold text-danger">{{ formatPrice(item.price * item.qty) }}</div>
                        </div>

                        <hr />

                        <div class="d-flex justify-content-between mb-2">
                            <span>Tạm tính</span>
                            <span>{{ formatPrice(subTotal) }}</span>
                        </div>

                        <div class="d-flex justify-content-between mb-2">
                            <span>Phí vận chuyển</span>
                            <span>{{ formatPrice(shippingFee) }}</span>
                        </div>

                        <div class="d-flex justify-content-between mb-2">
                            <span>Khuyến mãi</span>
                            <span class="text-success">-{{ formatPrice(discount) }}</span>
                        </div>

                        <hr />

                        <div class="d-flex justify-content-between fs-5 fw-bold mb-3">
                            <span>Tổng tiền</span>
                            <span class="text-danger">{{ formatPrice(totalPrice) }}</span>
                        </div>

                        <button class="btn btn-dark w-100 py-3 rounded-pill fw-semibold" @click="submitOrder">
                            Xác nhận thanh toán
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, computed } from "vue";



/* ========================== */
/*  📝 Form dữ liệu thanh toán */
/* ========================== */
const checkout = ref({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    district: "",
    payment: "cod",
});

const cities = ["Hà Nội", "Đà Nẵng", "Hồ Chí Minh", "Cần Thơ"];
const districts = ["Quận 1", "Quận 2", "Quận 3", "Quận Bình Thạnh"];



/* ========================== */
/*  🛒 DỮ LIỆU GIỎ HÀNG MẪU   */
/* ========================== */
const cart = ref([
    {
        id: 1,
        title: "iPhone 15 Pro Max 256GB",
        price: 32990000,
        qty: 1,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:200:200/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
    {
        id: 2,
        title: "AirPods Pro 2",
        price: 4990000,
        qty: 1,
        img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:200:200/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone_air-3_2.jpg",
    },
]);



/* ========================== */
/* 💰 Tính toán giá tiền       */
/* ========================== */
const subTotal = computed(() =>
    cart.value.reduce((total, item) => total + item.price * item.qty, 0)
);

const shippingFee = ref(30000);
const discount = ref(50000);

const totalPrice = computed(() => subTotal.value + shippingFee.value - discount.value);

const formatPrice = (num) =>
    Number(num).toLocaleString("vi-VN") + "₫";



/* ========================== */
/*  🛒 SUBMIT ĐƠN HÀNG         */
/* ========================== */
const submitOrder = () => {
    if (
        !checkout.value.name ||
        !checkout.value.phone ||
        !checkout.value.address ||
        !checkout.value.city
    ) {
        alert("⚠️ Vui lòng nhập đầy đủ thông tin giao hàng!");
        return;
    }

    alert("🎉 Đặt hàng thành công!\nCảm ơn bạn đã mua sắm.");
};
</script>

<style scoped>
.rounded-3 {
    border-radius: 12px !important;
}
</style>
