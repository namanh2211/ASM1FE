<template>
    <section class="login-section d-flex align-items-center justify-content-center bg-light">
        <div class="card shadow-lg border-0 rounded-4 p-4" style="max-width: 420px; width: 100%;">
            <!-- Tiêu đề -->
            <div class="text-center mb-4">
                <i class="bi bi-person-plus text-primary fs-1"></i>
                <h4 class="fw-bold mt-2">Đăng ký tài khoản</h4>
                <p class="text-muted small">
                    Tạo tài khoản mới để mua sắm dễ dàng cùng <strong>TechStore</strong>
                </p>
            </div>

            <!-- Form đăng ký -->
            <form @submit.prevent="handleRegister">
                <div class="mb-3">
                    <label class="form-label fw-semibold">Họ và tên</label>
                    <input type="text" v-model="fullname" class="form-control rounded-pill shadow-sm"
                        placeholder="Nhập họ và tên của bạn" required />
                </div>

                <div class="mb-3">
                    <label class="form-label fw-semibold">Email</label>
                    <input type="email" v-model="email" class="form-control rounded-pill shadow-sm"
                        placeholder="Nhập email của bạn" required />
                </div>

                <div class="mb-3">
                    <label class="form-label fw-semibold">Mật khẩu</label>
                    <div class="input-group">
                        <input :type="showPassword ? 'text' : 'password'" v-model="password"
                            class="form-control rounded-start-pill shadow-sm" placeholder="Nhập mật khẩu" required />
                        <button class="btn btn-outline-secondary rounded-end-pill" type="button"
                            @click="showPassword = !showPassword">
                            <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                        </button>
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label fw-semibold">Xác nhận mật khẩu</label>
                    <input :type="showPassword ? 'text' : 'password'" v-model="confirmPassword"
                        class="form-control rounded-pill shadow-sm" placeholder="Nhập lại mật khẩu" required />
                </div>

                <!-- Nút đăng ký -->
                <button type="submit" class="btn btn-primary w-100 rounded-pill fw-semibold py-2 shadow-sm">
                    <i class="bi bi-person-check me-1"></i> Đăng ký
                </button>

                <!-- Quay lại đăng nhập -->
                <p class="text-center mt-3 small">
                    Đã có tài khoản?
                    <router-link to="/dang-nhap" class="text-decoration-none fw-semibold text-primary">
                        Đăng nhập ngay
                    </router-link>
                </p>
            </form>
        </div>
    </section>
</template>

<script setup>
import { ref } from "vue";

const fullname = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const showPassword = ref(false);

// Xử lý đăng ký (demo)
const handleRegister = () => {
    if (!fullname.value || !email.value || !password.value || !confirmPassword.value) {
        alert("❌ Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (password.value !== confirmPassword.value) {
        alert("⚠️ Mật khẩu xác nhận không khớp!");
        return;
    }

    alert(`✅ Đăng ký thành công!\nChào mừng ${fullname.value} đến với TechStore!`);
};
</script>
