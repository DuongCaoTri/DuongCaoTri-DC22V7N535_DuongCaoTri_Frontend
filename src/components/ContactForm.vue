<template>
  <Form @submit="submitContact" :validation-schema="contactFormSchema">
    <div class="form-group">
      <label for="name">Tên <span class="text-danger">*</span></label>

      <Field
        name="name"
        type="text"
        class="form-control"
        placeholder="Nhập tên liên hệ"
        v-model="contactLocal.name"
      />

      <ErrorMessage name="name" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="email">E-mail</label>

      <Field
        name="email"
        type="email"
        class="form-control"
        placeholder="Nhập email (tùy chọn)"
        v-model="contactLocal.email"
      />

      <ErrorMessage name="email" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="address">Địa chỉ</label>

      <Field
        name="address"
        type="text"
        class="form-control"
        placeholder="Nhập địa chỉ (tùy chọn)"
        v-model="contactLocal.address"
      />

      <ErrorMessage name="address" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="phone">Điện thoại</label>

      <Field
        name="phone"
        type="tel"
        class="form-control"
        placeholder="Ví dụ: 0912345678"
        v-model="contactLocal.phone"
      />

      <ErrorMessage name="phone" class="error-feedback" />
    </div>
    <div class="form-group form-check">
      <input
        id="favorite"
        name="favorite"
        type="checkbox"
        class="form-check-input"
        v-model="contactLocal.favorite"
      />

      <label for="favorite" class="form-check-label">
        <strong>Liên hệ yêu thích</strong>
      </label>
    </div>
    <div class="form-group">
      <button type="submit" class="btn btn-primary" :disabled="!hasChanged">
        Lưu
      </button>
      <button
        v-if="contactLocal._id"
        type="button"
        class="ml-2 btn btn-danger"
        @click="deleteContact"
      >
        Xóa
      </button>
      <button
        type="button"
        class="ml-2 btn btn-secondary"
        @click="handleCancel"
      >
        Thoát
      </button>
    </div>
  </Form>
</template>
<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";

// Regex cho số điện thoại Việt Nam
const vietnamPhoneRegex = /^(0[3789])(\d{8})$/;

export default {
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  emits: ["submit:contact", "delete:contact"],
  props: {
    contact: { type: Object, required: true },
  },
  data() {
    const contactFormSchema = yup.object().shape({
      name: yup
        .string()
        .required("Tên là bắt buộc.")
        .min(2, "Tên phải ít nhất 2 ký tự.")
        .max(50, "Tên có nhiều nhất 50 ký tự."),
      email: yup
        .string()
        .nullable()
        .test("email", "Email không đúng định dạng.", (value) => {
          if (!value) return true; // Optional field
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        })
        .max(50, "Email tối đa 50 ký tự."),
      address: yup.string().nullable().max(100, "Địa chỉ tối đa 100 ký tự."),
      phone: yup
        .string()
        .nullable()
        .test(
          "phone",
          "Số điện thoại không hợp lệ. Ví dụ: 0912345678",
          (value) => {
            if (!value) return true; // Optional field
            return vietnamPhoneRegex.test(value);
          },
        ),
    });

    return {
      contactLocal: JSON.parse(JSON.stringify(this.contact)), // Deep copy
      contactFormSchema,
      originalContact: JSON.parse(JSON.stringify(this.contact)), // Track original values
    };
  },
  computed: {
    hasChanged() {
      return (
        JSON.stringify(this.contactLocal) !==
        JSON.stringify(this.originalContact)
      );
    },
  },
  methods: {
    submitContact() {
      this.$emit("submit:contact", this.contactLocal);
      // Update original after submit
      this.originalContact = JSON.parse(JSON.stringify(this.contactLocal));
    },
    deleteContact() {
      if (confirm("Bạn muốn xóa liên hệ này?")) {
        this.$emit("delete:contact", this.contactLocal._id);
      }
    },
    handleCancel() {
      if (this.hasChanged) {
        const reply = confirm(
          "Bạn có những thay đổi chưa lưu. Bạn có chắc chắn muốn thoát?",
        );
        if (!reply) {
          return; // Stay on the page
        }
      }
      this.$router.push({ name: "contactbook" });
    },
  },
  watch: {
    contact(newContact) {
      this.contactLocal = JSON.parse(JSON.stringify(newContact));
      this.originalContact = JSON.parse(JSON.stringify(newContact));
    },
  },
};
</script>
<style scoped>
@import "@/assets/form.css";

.error-feedback {
  display: block;
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.text-danger {
  color: #dc3545;
  font-weight: bold;
}

.form-control:invalid {
  border-color: #dc3545;
}

input:disabled,
button:disabled {
  cursor: not-allowed;
}

.btn {
  min-width: 90px;
}
</style>
