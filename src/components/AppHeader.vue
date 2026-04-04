<template>
  <nav class="navbar navbar-expand navbar-dark bg-dark">
    <a href="/" class="navbar-brand">Ứng dụng Quản lý danh bạ</a>
    <div class="mr-auto navbar-nav">
      <li class="nav-item" v-if="isAuthenticated">
        <router-link :to="{ name: 'contactbook' }" class="nav-link">
          <i class="fas fa-address-book me-2"></i>Danh bạ
        </router-link>
      </li>
    </div>

    <!-- User Menu -->
    <div class="navbar-nav ms-auto" v-if="isAuthenticated">
      <div class="nav-item user-menu-container">
        <div class="user-info">
          <i class="fas fa-user-circle user-avatar"></i>
          <span class="username-text">{{ userName }}</span>
        </div>
        <button
          class="btn btn-outline-light btn-sm logout-btn"
          type="button"
          @click="handleLogout"
          title="Đăng xuất"
        >
          <i class="fas fa-sign-out-alt me-1"></i>Đăng xuất
        </button>
      </div>
    </div>

    <!-- Login/Register links-->
    <div class="navbar-nav ms-auto" v-else>
      <li class="nav-item">
        <router-link :to="{ name: 'login' }" class="nav-link">
          <i class="fas fa-sign-in-alt me-2"></i>Đăng nhập
        </router-link>
      </li>
      <li class="nav-item">
        <router-link :to="{ name: 'register' }" class="nav-link">
          <i class="fas fa-user-plus me-2"></i>Đăng ký
        </router-link>
      </li>
    </div>
  </nav>
</template>

<script>
import AuthService from "@/services/auth.service";

export default {
  name: "AppHeader",
  data() {
    return {
      isAuthenticated: false,
      user: null,
    };
  },
  computed: {
    userName() {
      return this.user?.username || "Người dùng";
    },
  },
  methods: {
    checkAuth() {
      this.isAuthenticated = AuthService.isAuthenticated();
      this.user = AuthService.getUser();
    },
    handleLogout() {
      if (confirm("Bạn có chắc muốn đăng xuất?")) {
        AuthService.logout();
        this.isAuthenticated = false;
        this.user = null;
        this.$router.push({ name: "login" });
      }
    },
  },
  created() {
    this.checkAuth();
  },
  watch: {
    $route() {
      this.checkAuth();
    },
  },
};
</script>

<style scoped>
.user-menu-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

.user-avatar {
  font-size: 1.5rem;
}

.username-text {
  white-space: nowrap;
}

.logout-btn {
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: rgba(255, 255, 255, 0.85);
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background-color: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.8);
  color: rgba(255, 255, 255, 1);
}

.logout-btn:active {
  background-color: rgba(255, 255, 255, 0.3);
}
</style>
