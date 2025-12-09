<template>
    <section class="p-4 bg-light min-vh-100">
        <div class="container-fluid">
            <!-- Tiêu đề -->
            <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 class="fw-bold mb-1">📰 Quản lý bài viết</h2>
                    <p class="text-muted mb-0">Danh sách các bài viết / tin tức hiện có trong hệ thống.</p>
                </div>
                <button class="btn btn-primary rounded-pill fw-semibold" @click="openAddModal">
                    <i class="bi bi-plus-circle me-1"></i> Thêm bài viết
                </button>
            </div>

            <!-- Bảng bài viết -->
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div class="table-responsive">
                    <table class="table align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th>#</th>
                                <th>Ảnh</th>
                                <th>Tiêu đề</th>
                                <th>Danh mục</th>
                                <th>Ngày đăng</th>
                                <th>Trạng thái</th>
                                <th class="text-end">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(post, index) in posts" :key="post.id">
                                <td>{{ index + 1 }}</td>
                                <td><img :src="post.image" alt="post" class="rounded" width="60" height="45" /></td>
                                <td class="fw-semibold">{{ post.title }}</td>
                                <td>{{ post.category }}</td>
                                <td>{{ formatDate(post.date) }}</td>
                                <td>
                                    <span class="badge rounded-pill"
                                        :class="post.active ? 'bg-success' : 'bg-secondary'">{{ post.active ? 'Hiển thị'
                                        : 'Ẩn' }}</span>
                                </td>
                                <td class="text-end">
                                    <button class="btn btn-sm btn-outline-primary me-2" @click="editPost(post)">
                                        <i class="bi bi-pencil"></i>
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger" @click="deletePost(post.id)">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal thêm / sửa bài viết -->
            <div class="modal fade" id="postModal" tabindex="-1" aria-hidden="true" ref="modalRef">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content rounded-4 border-0 shadow">
                        <div class="modal-header bg-primary text-white rounded-top-4">
                            <h5 class="modal-title">{{ editMode ? "Chỉnh sửa bài viết" : "Thêm bài viết" }}</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form @submit.prevent="savePost">
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Tiêu đề</label>
                                    <input v-model="form.title" type="text" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Danh mục</label>
                                    <input v-model="form.category" type="text" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Ảnh (URL)</label>
                                    <input v-model="form.image" type="url" class="form-control" required />
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Nội dung</label>
                                    <textarea v-model="form.content" class="form-control" rows="4" required></textarea>
                                </div>
                                <div class="form-check mb-3">
                                    <input class="form-check-input" type="checkbox" v-model="form.active" />
                                    <label class="form-check-label">Hiển thị bài viết</label>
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

const posts = ref([
    {
        id: 1,
        title: "Top 5 sản phẩm bán chạy tháng 10",
        category: "Tin khuyến mãi",
        image:
            "https://cdn.tgdd.vn/Files/2023/09/15/1545602/top-5-san-pham-ban-chay-2023.jpg",
        content: "Bài viết giới thiệu top sản phẩm được khách hàng yêu thích nhất.",
        date: "2023-10-30",
        active: true,
    },
    {
        id: 2,
        title: "Hướng dẫn chọn laptop phù hợp cho sinh viên",
        category: "Blog chia sẻ",
        image:
            "https://cdn.tgdd.vn/Files/2023/08/10/1539801/huong-dan-chon-laptop-cho-sinh-vien.jpg",
        content: "Gợi ý chọn laptop giá rẻ nhưng hiệu năng tốt cho sinh viên.",
        date: "2023-08-15",
        active: true,
    },
    {
        id: 3,
        title: "Cập nhật iOS 18 – Có gì mới?",
        category: "Công nghệ",
        image:
            "https://cdn.tgdd.vn/Files/2024/05/30/1565501/ios-18-co-gi-moi.jpg",
        content: "Tổng hợp các tính năng nổi bật mới nhất của iOS 18.",
        date: "2024-05-30",
        active: false,
    },
]);

const form = ref({
    id: null,
    title: "",
    category: "",
    image: "",
    content: "",
    date: new Date().toISOString().slice(0, 10),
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
        title: "",
        category: "",
        image: "",
        content: "",
        date: new Date().toISOString().slice(0, 10),
        active: true,
    });
    modal.show();
};

const editPost = (p) => {
    editMode.value = true;
    Object.assign(form.value, p);
    modal.show();
};

const deletePost = (id) => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
        posts.value = posts.value.filter((p) => p.id !== id);
    }
};

const savePost = () => {
    if (editMode.value) {
        const index = posts.value.findIndex((p) => p.id === form.value.id);
        if (index !== -1) posts.value[index] = { ...form.value };
    } else {
        form.value.id = Date.now();
        posts.value.push({ ...form.value });
    }
    modal.hide();
};

const formatDate = (date) => {
    return new Date(date).toLocaleDateString("vi-VN");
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
