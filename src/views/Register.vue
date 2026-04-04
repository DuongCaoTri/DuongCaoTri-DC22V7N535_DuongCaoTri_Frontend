<template>
  <div class="register-container">
    <div
      class="card"
      style="
        max-width: 500px;
        margin-left: auto;
        margin-right: auto;
        margin-top: 2rem;
      "
    >
      <div class="card-header bg-success text-white">
        <h4 class="mb-0">Đăng Ký Tài Khoản</h4>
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

        <!-- Hiển thị thành công nếu có -->
        <div
          v-if="success"
          class="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          {{ success }}
        </div>

        <!-- Form đăng ký -->
        <form v-if="!success" @submit.prevent="handleRegister">
          <!-- Username -->
          <div class="mb-3">
            <label for="username" class="form-label"
              >Tên người dùng <span class="text-danger">*</span></label
            >
            <input
              id="username"
              v-model="form.username"
              type="text"
              class="form-control"
              placeholder="Tối thiểu 3 ký tự"
              required
            />
            <small class="text-muted d-block mt-1">Tối thiểu 3 ký tự</small>
          </div>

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
              placeholder="Tối thiểu 6 ký tự"
              required
            />
            <small class="text-muted d-block mt-1">Tối thiểu 6 ký tự</small>
          </div>

          <!-- Confirm Password -->
          <div class="mb-3">
            <label for="confirmPassword" class="form-label"
              >Xác Nhận Mật Khẩu <span class="text-danger">*</span></label
            >
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              class="form-control"
              placeholder="Nhập lại mật khẩu"
              required
            />
            <small
              v-if="form.password && form.password !== form.confirmPassword"
              class="text-danger d-block mt-1"
            >
              Mật khẩu không khớp
            </small>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="btn btn-success w-100"
            :disabled="
              loading ||
              (form.password && form.password !== form.confirmPassword)
            "
          >
            <span v-if="loading">
              <span
                class="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Đang đăng ký...
            </span>
            <span v-else>Đăng Ký</span>
          </button>
        </form>

        <!-- Link to Login -->
        <div class="mt-3">
          <p class="text-center text-muted">
            Đã có tài khoản?
            <router-link to="/login" class="text-success text-decoration-none">
              Đăng nhập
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
  name: "Register",
  data() {
    return {
      form: {
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      },
      loading: false,
      error: null,
      success: null,
    };
  },
  methods: {
    async handleRegister() {
      // Reset error & success
      this.error = null;
      this.success = null;

      // Validate form
      if (!this.form.username || !this.form.email || !this.form.password) {
        this.error = "Vui lòng điền tất cả các trường";
        return;
      }

      if (this.form.username.length < 3) {
        this.error = "Tên người dùng phải có ít nhất 3 ký tự";
        return;
      }

      if (this.form.password.length < 6) {
        this.error = "Mật khẩu phải có ít nhất 6 ký tự";
        return;
      }

      if (this.form.password !== this.form.confirmPassword) {
        this.error = "Mật khẩu không khớp";
        return;
      }

      this.loading = true;

      try {
        // Gọi API register
        const response = await AuthService.register(
          this.form.username,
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

        // Hiển thị thông báo thành công
        this.success = "Đăng ký thành công! Chuyển hướng...";

        // Chuyển sang danh sách liên hệ sau 1.5 giây
        setTimeout(() => {
          this.$router.push({ name: "contactbook" });
        }, 1500);
      } catch (error) {
        console.error("Register error:", error);

        // Xử lý lỗi từ API
        if (error.response?.data?.message) {
          this.error = error.response.data.message;
        } else if (error.response?.status === 400) {
          this.error = "Tài khoản hoặc email đã tồn tại";
        } else {
          this.error = "Lỗi: Không thể đăng ký. Vui lòng thử lại.";
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.register-container {
  padding: 2rem;
}

.card {
  border: 1px solid #ddd;
}
</style>
