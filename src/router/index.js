import { createRouter, createWebHistory } from "vue-router";

// Layout và các trang Client
import DefaultLayout from "../pages/client/DefaultLayout.vue";
import Home from "../pages/client/Home.vue";
import Products from "../pages/client/Products.vue";
import Posts from "../pages/client/Posts.vue";
import Contact from "../pages/client/Contact.vue";
import Cart from "../pages/client/Cart.vue";
import ProductDetail from "../pages/client/ProductDetail.vue";

// Các trang không có layout
import Login from "../pages/client/Login.vue";
import Register from "../pages/client/Register.vue";

// ✅ Layout và trang Admin
import AdminLayout from "../pages/admin/AdminLayout.vue";
import Dashboard from "../pages/admin/Dashboard.vue";
import AdminProducts from "../pages/admin/Products.vue";
import AdminPosts from "../pages/admin/Posts.vue";
import Users from "../pages/admin/Users.vue";
import AdminOrders from "../pages/admin/Orders.vue";

const routes = [
  // ✅ Layout Client
  {
    path: "/",
    component: DefaultLayout,
    children: [
      { path: "", component: Home },
      { path: "san-pham", component: Products },
      { path: "bai-viet", component: Posts },
      { path: "lien-he", component: Contact },
      { path: "gio-hang", component: Cart },
      {
        path: "san-pham/:id",
        name: "ProductDetail",
        component: ProductDetail,
        props: true,
      },
      {
        path: "thanh-toan",
        name: "Checkout",
        component: () => import("../pages/client/Checkout.vue"),
      },
    ],
  },

  // ✅ Trang không có layout
  { path: "/dang-nhap", component: Login },
  { path: "/dang-ky", component: Register },

  // ✅ Khu vực Admin (có layout riêng)
  {
    path: "/admin",
    component: AdminLayout,
    children: [
      { path: "", component: Dashboard }, // /admin
      { path: "products", component: AdminProducts }, // /admin/products
      { path: "posts", component: AdminPosts }, // /admin/posts
      { path: "users", component: Users }, // /admin/users
      { path: "orders", component: AdminOrders },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
