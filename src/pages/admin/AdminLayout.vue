<template>
    <div class="admin-layout d-flex">
        <!-- Sidebar -->
        <aside class="sidebar bg-dark text-white p-3">
            <h4 class="text-center mb-4">TechStore Admin</h4>
            <nav class="nav flex-column">
                <RouterLink to="/admin" class="nav-link text-white mb-2">Dashboard</RouterLink>
                <RouterLink to="/admin/products" class="nav-link text-white mb-2">Sản phẩm</RouterLink>
                <RouterLink to="/admin/posts" class="nav-link text-white mb-2">Bài viết</RouterLink>
                <RouterLink to="/admin/users" class="nav-link text-white mb-2">Người dùng</RouterLink>
                <RouterLink to="/admin/orders" class="nav-link text-white mb-2">Đơn hàng</RouterLink>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="flex-grow-1 bg-light p-4">
            <header class="d-flex justify-content-between align-items-center mb-4">
                <h5 class="fw-bold">Khu vực quản trị</h5>
                <RouterLink to="/" class="btn btn-outline-dark btn-sm rounded-pill">← Về trang chủ</RouterLink>
            </header>

            <RouterView />
        </main>
    </div>

</template>

<style scoped>
.admin-layout {
    min-height: 100vh;
}

.sidebar {
    width: 240px;
}

.nav-link:hover {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 8px;
    transition: all 0.2s;
    padding-left: 10px;
}
</style>
