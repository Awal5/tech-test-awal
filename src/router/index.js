import { createRouter, createWebHistory } from "vue-router";
import LoginForm from "@/components/LoginForm.vue";
import RegistrationForm from "@/components/RegistrationForm.vue";
import DashboardPage from "@/pages/DashboardPage.vue";

const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    name: "Login",
    component: LoginForm,
    meta: {
      layout: "auth",
      panelColor: "#FD5725", // Orange for login
    },
  },
  {
    path: "/register",
    name: "Register",
    component: RegistrationForm,
    meta: {
      layout: "auth",
      panelColor: "#2E74B2", // Blue for register
    },
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardPage,
    meta: {
      requiresAuth: true, // Can add auth guard later
    },
  },
  {
    // 404 catch-all redirect to login
    path: "/:pathMatch(.*)*",
    redirect: "/login",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Optional: Add navigation guard for authentication
// Uncomment when ready to implement auth protection
// router.beforeEach((to, from, next) => {
//   const isAuthenticated = !!localStorage.getItem('auth_token');
//
//   if (to.meta.requiresAuth && !isAuthenticated) {
//     next('/login');
//   } else {
//     next();
//   }
// });

export default router;
