<script setup>
import { useRoute } from "vue-router";
import Header from "../../components/Header.vue";
import Footer from "../../components/Footer.vue";

const route = useRoute();
const hiddenLayoutRoutes = ["/dang-nhap", "/dang-ky"]; // ✅ Ẩn header/footer ở các trang này
</script>

<template>
    <!-- ✅ Chỉ hiển thị Header nếu KHÔNG nằm trong danh sách ẩn -->
    <Header v-if="!hiddenLayoutRoutes.includes(route.path)" />

    <!-- Nơi hiển thị nội dung từng trang -->
    <div class="container-fluid p-0">
        <router-view></router-view>
    </div>

    <!-- ✅ Chỉ hiển thị Footer nếu KHÔNG nằm trong danh sách ẩn -->
    <Footer v-if="!hiddenLayoutRoutes.includes(route.path)" />
</template>
