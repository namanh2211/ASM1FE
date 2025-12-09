<template>
    <section class="p-4 bg-light min-vh-100">
        <div class="container-fluid">
            <!-- Tiêu đề -->
            <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 class="fw-bold mb-1">👤 Quản lý người dùng</h2>
                    <p class="text-muted mb-0">Danh sách tài khoản khách hàng và quản trị viên.</p>
                </div>
                <button class="btn btn-primary rounded-pill fw-semibold" @click="openAddModal">
                    <i class="bi bi-person-plus me-1"></i> Thêm người dùng
                </button>
            </div>

            <!-- Bảng người dùng -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div class="table-responsive">
                    <table class="table align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th>#</th>
                                <th>Ảnh</th>
                                <th>Họ tên</th>
                                <th>Email</th>
                                <th>Vai trò</th>
                                <th>Trạng thái</th>
                                <th class="text-end">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(user, index) in users" :key="user.id">
                                <td>{{ index + 1 }}</td>
                                <td>
                                    <img :src="user.avatar" alt="avatar" class="rounded-circle border" width="45"
                                        height="45" />
                                </td>
                                <td class="fw-semibold">{{ user.name }}</td>
                                <td>{{ user.email }}</td>
                                <td>
                                    <span class="badge rounded-pill"
                                        :class="user.role === 'Admin' ? 'bg-danger' : 'bg-secondary'">{{ user.role
                                        }}</span>
                                </td>
                                <td>
                                    <span class="badge rounded-pill"
                                        :class="user.active ? 'bg-success' : 'bg-secondary'">
                                        {{ user.active ? "Hoạt động" : "Khóa" }}
                                    </span>
                                </td>

                                <td class="text-end">
                                    <button class="btn btn-sm btn-outline-primary me-2" @click="editUser(user)">
                                        <i class="bi bi-pencil"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger" @click="deleteUser(user.id)">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal thêm/sửa người dùng -->
            <div class="modal fade" id="userModal" tabindex="-1" aria-hidden="true" ref="modalRef">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content rounded-4 border-0 shadow">
                        <div class="modal-header bg-primary text-white rounded-top-4">
                            <h5 class="modal-title">
                                {{ editMode ? "Chỉnh sửa người dùng" : "Thêm người dùng" }}
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form @submit.prevent="saveUser">
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Họ tên</label>
                                    <input v-model="form.name" type="text" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Email</label>
                                    <input v-model="form.email" type="email" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Ảnh đại diện (URL)</label>
                                    <input v-model="form.avatar" type="url" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Vai trò</label>
                                    <select v-model="form.role" class="form-select" required>
                                        <option value="Khách hàng">Khách hàng</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </div>
                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="checkbox" v-model="form.active" />
                                    <label class="form-check-label">Tài khoản hoạt động</label>
                                </div>
                                <div class="text-end">
                                    <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">
                                        Hủy
                                    </button>
                                    <button type="submit" class="btn btn-primary">
                                        {{ editMode ? "Cập nhật" : "Thêm mới" }}
                                    </button>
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

const users = ref([
    {
        id: 1,
        name: "Nguyễn Cao Minh",
        email: "minhdev@gmail.com",
        role: "Admin",
        avatar: "https://i.pravatar.cc/150?img=3",
        active: true,
    },
    {
        id: 2,
        name: "Trần Nhật Huy",
        email: "huytran@gmail.com",
        role: "Khách hàng",
        avatar: "https://i.pravatar.cc/150?img=12",
        active: true,
    },
    {
        id: 3,
        name: "Phạm Thanh Xuân",
        email: "xuanpham@gmail.com",
        role: "Khách hàng",
        avatar: "https://i.pravatar.cc/150?img=7",
        active: false,
    },
]);

const form = ref({
    id: null,
    name: "",
    email: "",
    role: "Khách hàng",
    avatar: "",
    active: true,
});
const editMode = ref(false);
const modalRef = ref(null);
let modal;

onMounted(() => {
    modal = new bootstrap.Modal(modalRef.value);
});

const openAddModal = () => {
    editMode.value = false;
    Object.assign(form.value, {
        id: null,
        name: "",
        email: "",
        role: "Khách hàng",
        avatar: "",
        active: true,
    });
    modal.show();
};

const editUser = (u) => {
    editMode.value = true;
    Object.assign(form.value, u);
    modal.show();
};

const deleteUser = (id) => {
    if (confirm("Bạn có chắc muốn xóa người dùng này?")) {
        users.value = users.value.filter((u) => u.id !== id);
    }
};

const saveUser = () => {
    if (editMode.value) {
        const index = users.value.findIndex((u) => u.id === form.value.id);
        if (index !== -1) users.value[index] = { ...form.value };
    } else {
        form.value.id = Date.now();
        users.value.push({ ...form.value });
    }
    modal.hide();
};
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
