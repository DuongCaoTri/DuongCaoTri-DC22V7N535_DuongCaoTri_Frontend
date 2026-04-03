<template>
  <div class="container mt-5">
    <div v-if="loading" class="alert alert-info">Đang tải dữ liệu...</div>
    <div v-else-if="contact" class="card shadow-sm">
      <div class="card-header">
        <h4 class="mb-0">Hiệu chỉnh Liên hệ</h4>
      </div>
      <div class="card-body">
        <ContactForm
          :contact="contact"
          @submit:contact="updateContact"
          @delete:contact="deleteContact"
        />
        <div v-if="message" :class="['alert', message.type]" role="alert">
          {{ message.text }}
        </div>
      </div>
    </div>
    <div v-else class="alert alert-danger">Không tìm thấy liên hệ.</div>
  </div>
</template>
<script>
import ContactForm from "@/components/ContactForm.vue";
import ContactService from "@/services/contact.service";

export default {
  components: {
    ContactForm,
  },
  props: {
    id: { type: String, required: true },
  },
  data() {
    return {
      contact: null,
      loading: true,
      message: null,
    };
  },
  methods: {
    async getContact(id) {
      try {
        this.loading = true;
        this.contact = await ContactService.get(id);
      } catch (error) {
        console.error("Lỗi khi tải liên hệ:", error);
        // Chuyển sang trang NotFound đồng thời giữ cho URL không đổi
        this.$router.push({
          name: "notfound",
          params: {
            pathMatch: this.$route.path.split("/").slice(1),
          },
          query: this.$route.query,
          hash: this.$route.hash,
        });
      } finally {
        this.loading = false;
      }
    },
    async updateContact(data) {
      try {
        this.loading = true;
        await ContactService.update(this.contact._id, data);
        this.message = {
          type: "alert-success",
          text: "Liên hệ được cập nhật thành công!",
        };

        // Redirect to contact list after 1.5 seconds
        setTimeout(() => {
          this.$router.push({ name: "contactbook" });
        }, 1500);
      } catch (error) {
        console.error("Lỗi khi cập nhật liên hệ:", error);
        this.message = {
          type: "alert-danger",
          text: "Lỗi: Không thể cập nhật liên hệ. Vui lòng thử lại.",
        };
      } finally {
        this.loading = false;
      }
    },
    async deleteContact(contactId) {
      try {
        this.loading = true;
        await ContactService.delete(contactId);
        this.message = {
          type: "alert-success",
          text: "Liên hệ đã được xóa thành công!",
        };

        // Redirect to contact list after 1.5 seconds
        setTimeout(() => {
          this.$router.push({ name: "contactbook" });
        }, 1500);
      } catch (error) {
        console.error("Lỗi khi xóa liên hệ:", error);
        this.message = {
          type: "alert-danger",
          text: "Lỗi: Không thể xóa liên hệ. Vui lòng thử lại.",
        };
        this.loading = false;
      }
    },
  },
  created() {
    this.getContact(this.id);
  },
};
</script>
