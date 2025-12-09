<template>
    <section class="dashboard p-4 bg-light min-vh-100">
        <div class="container-fluid">
            <!-- Tiêu đề -->
            <div class="mb-4">
                <h2 class="fw-bold mb-2"> Tổng quan hệ thống</h2>
                <p class="text-muted">Chào mừng đến trang quản trị <strong>TechStore</strong>.</p>
            </div>

            <!-- Hàng thống kê -->
            <div class="row g-4 mb-4">
                <div class="col-md-3" v-for="card in stats" :key="card.title">
                    <div class="card border-0 shadow-sm rounded-4 p-3">
                        <div class="d-flex align-items-center">
                            <div class="flex-shrink-0 bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                                style="width: 50px; height: 50px">
                                <i :class="card.icon"></i>
                            </div>
                            <div class="ms-3">
                                <h6 class="text-muted mb-1">{{ card.title }}</h6>
                                <h4 class="fw-bold mb-0">{{ card.value }}</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Hàng biểu đồ -->
            <div class="row g-4">
                <!-- Biểu đồ doanh thu -->
                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm rounded-4 p-4">
                        <h5 class="fw-bold mb-3"> Doanh thu tháng này</h5>
                        <div style="height: 300px">
                            <canvas id="revenueChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Biểu đồ người dùng -->
                <div class="col-lg-4">
                    <div class="card border-0 shadow-sm rounded-4 p-4 mb-4">
                        <h6 class="fw-bold mb-3"> Người dùng mới</h6>
                        <div style="height: 180px">
                            <canvas id="userChart"></canvas>
                        </div>
                    </div>

                    <!-- Biểu đồ đơn hàng -->
                    <div class="card border-0 shadow-sm rounded-4 p-4">
                        <h6 class="fw-bold mb-3"> Đơn hàng theo tuần</h6>
                        <div style="height: 180px">
                            <canvas id="orderChart"></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import Chart from "chart.js/auto";

const stats = ref([
    { title: "Sản phẩm", value: "1,245", icon: "bi bi-box-seam fs-5" },
    { title: "Đơn hàng", value: "528", icon: "bi bi-cart-check fs-5" },
    { title: "Người dùng", value: "312", icon: "bi bi-people fs-5" },
    { title: "Doanh thu", value: "₫125,000,000", icon: "bi bi-currency-dollar fs-5" },
]);

onMounted(() => {
    // Biểu đồ doanh thu
    new Chart(document.getElementById("revenueChart"), {
        type: "line",
        data: {
            labels: ["Th1", "Th2", "Th3", "Th4", "Th5", "Th6", "Th7"],
            datasets: [
                {
                    label: "Doanh thu (triệu ₫)",
                    data: [20, 30, 25, 40, 35, 50, 45],
                    borderColor: "#0d6efd",
                    backgroundColor: "rgba(13, 110, 253, 0.1)",
                    tension: 0.3,
                    fill: true,
                },
            ],
        },
        options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } },
    });

    // Biểu đồ người dùng
    new Chart(document.getElementById("userChart"), {
        type: "doughnut",
        data: {
            labels: ["Mới", "Cũ"],
            datasets: [
                {
                    data: [70, 30],
                    backgroundColor: ["#0d6efd", "#d1e3ff"],
                },
            ],
        },
        options: { responsive: true, plugins: { legend: { position: "bottom" } } },
    });

    // Biểu đồ đơn hàng
    new Chart(document.getElementById("orderChart"), {
        type: "bar",
        data: {
            labels: ["Tuần 1", "Tuần 2", "Tuần 3", "Tuần 4"],
            datasets: [
                {
                    label: "Đơn hàng",
                    data: [120, 150, 180, 130],
                    backgroundColor: "#0d6efd",
                },
            ],
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } },
        },
    });
});
</script>

<style scoped>
.dashboard {
    background-color: #f8f9fa;
    overflow-x: hidden;
    /* Fix khoảng đen bên dưới menu */
}
</style>
