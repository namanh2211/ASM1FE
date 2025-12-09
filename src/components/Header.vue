<template>
    <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
        <div class="container">
            <!-- 🔷 Logo -->
            <router-link to="/" class="navbar-brand fw-bold text-primary text-decoration-none">
                TechStore
            </router-link>

            <!-- 🔘 Toggle (mobile) -->
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent"
                aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <!-- 📋 Menu -->
            <div class="collapse navbar-collapse" id="navbarContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <router-link to="/" class="nav-link fw-semibold" active-class="active-link">Trang
                            chủ</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/san-pham" class="nav-link fw-semibold" active-class="active-link">Sản
                            phẩm</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/bai-viet" class="nav-link fw-semibold" active-class="active-link">Bài
                            viết</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/lien-he" class="nav-link fw-semibold" active-class="active-link">Liên
                            hệ</router-link>
                    </li>
                </ul>

                <!-- 🔍 Ô tìm kiếm -->
                <form class="d-flex me-3" role="search">
                    <input class="form-control me-2 rounded-pill" type="search" placeholder="Tìm kiếm sản phẩm..."
                        aria-label="Search" />
                    <button class="btn btn-primary rounded-circle d-flex align-items-center justify-content-center"
                        type="submit">
                        <i class="bi bi-search"></i>
                    </button>
                </form>

                <!-- 🛒 Giỏ hàng + 👤 Đăng nhập -->
                <div class="d-flex align-items-center gap-3">
                    <router-link to="/gio-hang" class="text-dark position-relative icon-hover">
                        <i class="bi bi-cart3 fs-4"></i>
                        <span class="badge bg-danger position-absolute top-0 start-100 translate-middle rounded-pill"
                            style="font-size: 0.7rem;">2</span>
                    </router-link>

                    <router-link to="/dang-nhap" class="text-dark icon-hover">
                        <i class="bi bi-person-circle fs-4"></i>
                    </router-link>
                </div>
            </div>
        </div>
    </nav>
</template>

<style scoped>
.nav-link {
    color: #333 !important;
    transition: color 0.2s ease;
}

.nav-link:hover {
    color: #007bff !important;
}

.active-link {
    color: #007bff !important;
    font-weight: 600;
}

.icon-hover {
    position: relative;
    transition: all 0.3s ease;
}

.icon-hover:hover {
    color: #007bff !important;
    transform: translateY(-2px);
}
</style>
