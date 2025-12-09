<template>
    <section class="p-4 bg-light min-vh-100">
        <div class="container-fluid">
            <!-- Tiêu đề -->
            <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 class="fw-bold mb-1">📦 Quản lý sản phẩm</h2>
                    <p class="text-muted mb-0">Danh sách sản phẩm đang có trong hệ thống.</p>
                </div>
                <button class="btn btn-primary rounded-pill fw-semibold" @click="openAddModal">
                    <i class="bi bi-plus-circle me-1"></i> Thêm sản phẩm
                </button>
            </div>

            <!-- Bảng sản phẩm -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div class="table-responsive">
                    <table class="table align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th>#</th>
                                <th>Ảnh</th>
                                <th>Tên sản phẩm</th>
                                <th>Giá</th>
                                <th>Danh mục</th>
                                <th>Trạng thái</th>
                                <th class="text-end">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(p, index) in products" :key="p.id">
                                <td>{{ index + 1 }}</td>
                                <td>
                                    <img :src="p.image" alt="product" class="rounded" width="50" height="50" />
                                </td>
                                <td class="fw-semibold">{{ p.name }}</td>
                                <td>{{ formatPrice(p.price) }}</td>
                                <td>{{ p.category }}</td>
                                <td>
                                    <span class="badge rounded-pill"
                                        :class="p.active ? 'bg-success' : 'bg-secondary'">{{ p.active ? 'Hiển thị' :
                                        'Ẩn' }}</span>
                                </td>
                                <td class="text-end">
                                    <button class="btn btn-sm btn-outline-primary me-2" @click="editProduct(p)">
                                        <i class="bi bi-pencil"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger" @click="deleteProduct(p.id)">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal thêm/sửa sản phẩm -->
            <div class="modal fade" id="productModal" tabindex="-1" aria-hidden="true" ref="modalRef">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content rounded-4 border-0 shadow">
                        <div class="modal-header bg-primary text-white rounded-top-4">
                            <h5 class="modal-title">{{ editMode ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm' }}</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form @submit.prevent="saveProduct">
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Tên sản phẩm</label>
                                    <input v-model="form.name" type="text" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Giá</label>
                                    <input v-model.number="form.price" type="number" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Danh mục</label>
                                    <input v-model="form.category" type="text" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Ảnh (URL)</label>
                                    <input v-model="form.image" type="url" class="form-control" required />
                                </div>
                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="checkbox" v-model="form.active" />
                                    <label class="form-check-label">Hiển thị sản phẩm</label>
                                </div>
                                <div class="text-end">
                                    <button type="button" class="btn btn-secondary me-2"
                                        data-bs-dismiss="modal">Hủy</button>
                                    <button type="submit" class="btn btn-primary">{{ editMode ? 'Cập nhật' : 'Thêm mới'
                                        }}</button>
                                </div>
                            </form>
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

const products = ref([
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        price: 34990000,
        category: "Điện thoại",
        image: "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-15-pro_1.png",
        active: true,
    },
    {
        id: 2,
        name: "MacBook Air M2",
        price: 28990000,
        category: "Laptop",
        image: "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-15-pro_1.png",
        active: true,
    },
    {
        id: 3,
        name: "Apple Watch Ultra 2",
        price: 19990000,
        category: "Đồng hồ",
        image: "https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone-15-pro_1.png",
        active: false,
    },
]);

const form = ref({ id: null, name: "", price: 0, category: "", image: "", active: true });
const editMode = ref(false);
const modalRef = ref(null);
let modal;

onMounted(() => {
    modal = new bootstrap.Modal(modalRef.value);
});

const openAddModal = () => {
    editMode.value = false;
    Object.assign(form.value, { id: null, name: "", price: 0, category: "", image: "", active: true });
    modal.show();
};

const editProduct = (p) => {
    editMode.value = true;
    Object.assign(form.value, p);
    modal.show();
};

const deleteProduct = (id) => {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
        products.value = products.value.filter((p) => p.id !== id);
    }
};

const saveProduct = () => {
    if (editMode.value) {
        const index = products.value.findIndex((p) => p.id === form.value.id);
        if (index !== -1) products.value[index] = { ...form.value };
    } else {
        form.value.id = Date.now();
        products.value.push({ ...form.value });
    }
    modal.hide();
};

const formatPrice = (price) =>
    price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
</script>

<style scoped>
.table td,
.table th {
    vertical-align: middle;
}

img {
    object-fit: cover;
}
</style>
