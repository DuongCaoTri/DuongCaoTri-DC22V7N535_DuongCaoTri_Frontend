import { createWebHistory, createRouter } from "vue-router";
import ContactBook from "@/views/ContactBook.vue";
import AuthService from "@/services/auth.service";

const routes = [
    {
        path: "/login",
        name: "login",
        component: () => import("@/views/Login.vue"),
        meta: { requiresAuth: false },
    },
    {
        path: "/register",
        name: "register",
        component: () => import("@/views/Register.vue"),
        meta: { requiresAuth: false },
    },
    {
        path: "/",
        name: "contactbook",
        component: ContactBook,
        meta: { requiresAuth: true },
    },
    {
        path: "/:pathMatch(.*)*",
        name: "notfound",
        component: () => import("@/views/NotFound.vue"),
    },
    {
        path: "/contacts/:id",
        name: "contact.edit",
        component: () => import("@/views/ContactEdit.vue"),
        props: true,
        meta: { requiresAuth: true },
    },
    {
        path: "/contacts/add",
        name: "contact.add",
        component: () => import("@/views/ContactAdd.vue"),
        meta: { requiresAuth: true },
    }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

// Navigation guard to check authentication
router.beforeEach((to, from, next) => {
    const isAuthenticated = AuthService.isAuthenticated();
    const requiresAuth = to.meta.requiresAuth;

    if (requiresAuth && !isAuthenticated) {
        // Redirect to login if route requires auth and user is not authenticated
        next({ name: "login" });
    } else if (!requiresAuth && (to.name === "login" || to.name === "register") && isAuthenticated) {
        // Redirect to home if user is already authenticated and tries to access login/register
        next({ name: "contactbook" });
    } else {
        next();
    }
});

export default router;