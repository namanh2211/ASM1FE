<template>
    <section class="login-section d-flex align-items-center justify-content-center py-5 bg-light"
        style="min-height: 100vh;">
        <div class="card shadow-lg border-0 rounded-4 p-4" style="max-width: 420px; width: 100%;">
            <!-- Tiêu đề -->
            <div class="text-center mb-4">
                <i class="bi bi-person-circle text-primary fs-1"></i>
                <h4 class="fw-bold mt-2">Đăng nhập tài khoản</h4>
                <p class="text-muted small">Chào mừng bạn quay lại với <strong>TechStore</strong></p>
            </div>

            <!-- Form đăng nhập -->
            <form @submit.prevent="handleLogin">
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

                <!-- Ghi nhớ -->
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="rememberMe" v-model="remember" />
                        <label class="form-check-label small" for="rememberMe"> Ghi nhớ tôi </label>
                    </div>
                    <a href="#" class="text-decoration-none small text-primary">Quên mật khẩu?</a>
                </div>

                <!-- Nút đăng nhập -->
                <button type="submit" class="btn btn-primary w-100 rounded-pill fw-semibold py-2 shadow-sm">
                    <i class="bi bi-box-arrow-in-right me-1"></i> Đăng nhập
                </button>

                <!-- Đăng ký -->
                <p class="text-center mt-3 small">
                    Chưa có tài khoản?
                    <router-link to="/dang-ky" class="text-decoration-none fw-semibold text-primary">
                        Đăng ký ngay
                    </router-link>
                </p>
            </form>
        </div>
    </section>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");
const remember = ref(false);
const showPassword = ref(false);

// Hàm xử lý đăng nhập (demo)
const handleLogin = () => {
    if (email.value && password.value) {
        alert(`✅ Đăng nhập thành công!\nEmail: ${email.value}`);
    } else {
        alert("❌ Vui lòng nhập đầy đủ thông tin!");
    }
};
</script>


