<template>
    <div class="container my-5">
        <h2 class="fw-bold text-uppercase mb-4 text-center">Bài viết</h2>
        <div class="row g-4">
            <div class="col-md-4" v-for="n in 3" :key="n">
                <div class="card border-0 shadow-sm h-100">
                    <img src="https://cdn-media.sforum.vn/storage/app/media/trannghia/Ecovacs/nubia-z80-ultra-ra-mat-2.jpg"
                        class="card-img-top" alt="Blog image">
                    <div class="card-body">
                        <h5 class="card-title fw-semibold">Bài viết {{ n }}</h5>
                        <p class="card-text text-muted small">Tin tức công nghệ mới nhất về smartphone và thiết bị số.
                        </p>
                        <a href="#" class="text-decoration-none fw-bold">Đọc thêm <i class="bi bi-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
</script>
