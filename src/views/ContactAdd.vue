<template>
  <div class="container mt-5">
    <div class="card shadow-sm">
      <div class="card-header">
        <h4 class="mb-0">Thêm Liên hệ Mới</h4>
      </div>
      <div class="card-body">
        <ContactForm :contact="contact" @submit:contact="saveContact" />
        <div v-if="message" :class="['alert', message.type]" role="alert">
          {{ message.text }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ContactForm from "@/components/ContactForm.vue";
import ContactService from "@/services/contact.service";

export default {
  components: {
    ContactForm,
  },
  data() {
    return {
      contact: {
        name: "",
        email: "",
        address: "",
        phone: "",
        favorite: false,
      },
      message: null,
    };
  },
  methods: {
    async saveContact(data) {
      try {
        await ContactService.create(data);
        this.message = {
          type: "alert-success",
          text: "Liên hệ được thêm thành công!",
        };

        // Redirect to contact list after 1.5 seconds
        setTimeout(() => {
          this.$router.push({ name: "contactbook" });
        }, 1500);
      } catch (err) {
        console.error("Lỗi khi thêm liên hệ:", err);
        this.message = {
          type: "alert-danger",
          text: "Lỗi: Không thể thêm liên hệ. Vui lòng thử lại.",
        };
      }
    },
  },
};
</script>

<style scoped>
.container {
  max-width: 600px;
}
</style>
