<template>
    <section class="p-4 bg-light min-vh-100">
        <div class="container-fluid">
            <!-- Tiêu đề -->
            <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 class="fw-bold mb-1">📦 Quản lý đơn hàng</h2>
                    <p class="text-muted mb-0">Theo dõi và xử lý các đơn hàng của khách hàng.</p>
                </div>
            </div>

            <!-- Bảng đơn hàng -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div class="table-responsive">
                    <table class="table align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th>#</th>
                                <th>Mã đơn</th>
                                <th>Khách hàng</th>
                                <th>Ngày đặt</th>
                                <th>Tổng tiền</th>
                                <th>Trạng thái</th>
                                <th class="text-end">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(order, index) in orders" :key="order.id">
                                <td>{{ index + 1 }}</td>
                                <td class="fw-semibold">{{ order.code }}</td>
                                <td>{{ order.customer }}</td>
                                <td>{{ formatDate(order.date) }}</td>
                                <td>{{ formatPrice(order.total) }}</td>
                                <td>
                                    <span class="badge rounded-pill" :class="statusColor(order.status)">
                                        {{ order.status }}
                                    </span>
                                </td>
                                <td class="text-end">
                                    <button class="btn btn-sm btn-outline-primary me-2" @click="viewOrder(order)">
                                        <i class="bi bi-eye"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-success me-2" @click="nextStatus(order)">
                                        <i class="bi bi-arrow-repeat"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger" @click="deleteOrder(order.id)">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal chi tiết đơn hàng -->
            <div class="modal fade" id="orderModal" tabindex="-1" aria-hidden="true" ref="modalRef">
                <div class="modal-dialog modal-lg modal-dialog-centered">
                    <div class="modal-content rounded-4 border-0 shadow">
                        <div class="modal-header bg-primary text-white rounded-top-4">
                            <h5 class="modal-title">🧾 Chi tiết đơn hàng #{{ selectedOrder?.code }}</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <p><strong>Khách hàng:</strong> {{ selectedOrder?.customer }}</p>
                            <p><strong>Ngày đặt:</strong> {{ formatDate(selectedOrder?.date) }}</p>
                            <p><strong>Tổng tiền:</strong> {{ formatPrice(selectedOrder?.total) }}</p>
                            <p><strong>Trạng thái:</strong>
                                <span class="badge bg-info">{{ selectedOrder?.status }}</span>
                            </p>

                            <hr />
                            <h6 class="fw-bold mb-3">🛍️ Danh sách sản phẩm</h6>
                            <ul class="list-group">
                                <li v-for="(item, idx) in selectedOrder?.items" :key="idx"
                                    class="list-group-item d-flex justify-content-between align-items-center">
                                    <div>
                                        <strong>{{ item.name }}</strong>
                                        <small class="d-block text-muted">x{{ item.qty }}</small>
                                    </div>
                                    <span>{{ formatPrice(item.price * item.qty) }}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as bootstrap from "bootstrap";

const orders = ref([
    {
        id: 1,
        code: "DH001",
        customer: "Nguyễn Văn A",
        date: "2025-11-03",
        total: 12500000,
        status: "Chờ xử lý",
        items: [
            { name: "iPhone 15 Pro Max", qty: 1, price: 34990000 },
            { name: "Ốp lưng da cao cấp", qty: 1, price: 490000 },
        ],
    },
    {
        id: 2,
        code: "DH002",
        customer: "Trần Thị B",
        date: "2025-11-05",
        total: 8900000,
        status: "Đang giao",
        items: [{ name: "MacBook Air M2", qty: 1, price: 28990000 }],
    },
    {
        id: 3,
        code: "DH003",
        customer: "Phạm Quốc Cường",
        date: "2025-11-07",
        total: 2900000,
        status: "Hoàn tất",
        items: [{ name: "Tai nghe AirPods Pro 2", qty: 1, price: 6990000 }],
    },
]);

const selectedOrder = ref(null);
const modalRef = ref(null);
let modal;

// ✅ Khởi tạo modal Bootstrap
onMounted(() => {
    modal = new bootstrap.Modal(modalRef.value);
});

// ✅ Hiển thị chi tiết đơn hàng
const viewOrder = (order) => {
    selectedOrder.value = order;
    modal.show();
};

// ✅ Cập nhật trạng thái đơn hàng
const nextStatus = (order) => {
    const statusList = ["Chờ xử lý", "Đang giao", "Hoàn tất"];
    const currentIndex = statusList.indexOf(order.status);
    order.status =
        currentIndex < statusList.length - 1
            ? statusList[currentIndex + 1]
            : statusList[0];
};

// ✅ Xóa đơn hàng
const deleteOrder = (id) => {
    if (confirm("Bạn có chắc muốn xóa đơn hàng này?")) {
        orders.value = orders.value.filter((o) => o.id !== id);
    }
};

// ✅ Định dạng giá
const formatPrice = (price) => {
    if (!price || isNaN(price)) return "0 ₫";
    return price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};


// ✅ Định dạng ngày
const formatDate = (date) =>
    new Date(date).toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    });

// ✅ Màu trạng thái
const statusColor = (status) => {
    switch (status) {
        case "Chờ xử lý":
            return "bg-warning text-dark";
        case "Đang giao":
            return "bg-info text-dark";
        case "Hoàn tất":
            return "bg-success";
        default:
            return "bg-secondary";
    }
};
</script>

<style scoped>
.table td,
.table th {
    vertical-align: middle;
}
</style>
