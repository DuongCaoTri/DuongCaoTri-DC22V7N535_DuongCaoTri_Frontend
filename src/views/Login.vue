<template>
  <div class="login-container">
    <div
      class="card"
      style="max-width: 450px; margin-left: auto; margin-right: auto"
    >
      <div class="card-header bg-primary text-white">
        <h4 class="mb-0">Đăng Nhập</h4>
      </div>
      <div class="card-body">
        <!-- Hiển thị lỗi nếu có -->
        <div
          v-if="error"
          class="alert alert-danger alert-dismissible fade show"
          role="alert"
        >
          {{ error }}
          <button
            type="button"
            class="btn-close"
            @click="error = null"
          ></button>
        </div>

        <!-- Form đăng nhập -->
        <form @submit.prevent="handleLogin">
          <!-- Email -->
          <div class="mb-3">
            <label for="email" class="form-label"
              >Email <span class="text-danger">*</span></label
            >
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="form-control"
              placeholder="Nhập email"
              required
            />
          </div>

          <!-- Password -->
          <div class="mb-3">
            <label for="password" class="form-label"
              >Mật khẩu <span class="text-danger">*</span></label
            >
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="form-control"
              placeholder="Nhập mật khẩu"
              required
            />
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="btn btn-primary w-100"
            :disabled="loading"
          >
            <span v-if="loading">
              <span
                class="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Đang đăng nhập...
            </span>
            <span v-else>Đăng Nhập</span>
          </button>
        </form>

        <!-- Link to Register -->
        <div class="mt-3">
          <p class="text-center text-muted">
            Chưa có tài khoản?
            <router-link
              to="/register"
              class="text-primary text-decoration-none"
            >
              Đăng ký
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AuthService from "@/services/auth.service";

export default {
  name: "Login",
  data() {
    return {
      form: {
        email: "",
        password: "",
      },
      loading: false,
      error: null,
    };
  },
  methods: {
    async handleLogin() {
      // Reset error
      this.error = null;

      // Validate form
      if (!this.form.email || !this.form.password) {
        this.error = "Vui lòng nhập email và mật khẩu";
        return;
      }

      this.loading = true;

      try {
        // Gọi API login
        const response = await AuthService.login(
          this.form.email,
          this.form.password,
        );

        // Lưu token và user info vào localStorage
        if (response.token) {
          AuthService.setToken(response.token);
        }

        if (response.user) {
          AuthService.setUser(response.user);
        }

        // Chuyển sang danh sách liên hệ
        this.$router.push({ name: "contactbook" });
      } catch (error) {
        console.error("Login error:", error);

        // Xử lý lỗi từ API
        if (error.response?.data?.message) {
          this.error = error.response.data.message;
        } else if (error.response?.status === 401) {
          this.error = "Email hoặc mật khẩu không chính xác";
        } else {
          this.error = "Lỗi: Không thể đăng nhập. Vui lòng thử lại.";
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.login-container {
  padding: 2rem;
}

.card {
  border: 1px solid #ddd;
  margin-top: 2rem;
}
</style>
