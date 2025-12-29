<script setup>
import { ref } from "vue";
import ViewUserModal from "./ViewUserModal.vue";
import EditUserModal from "./EditUserModal.vue";
import { userService } from "@/services/userService.js";

const props = defineProps({
  users: {
    type: Array,
    default: () => [],
  },
  currentPage: {
    type: Number,
    default: 1,
  },
  totalPages: {
    type: Number,
    default: 1,
  },
});

const emit = defineEmits(["page-change"]);

const showViewModal = ref(false);
const showEditModal = ref(false);
const selectedUser = ref(null);
const isLoading = ref(false);

const handleView = async (user) => {
  isLoading.value = true;

  try {
    // Fetch detailed user data from API
    const response = await userService.getUserById(user._id);

    console.log("User details response:", response);

    if (!response.iserror && response.data) {
      const userData = response.data;

      // Handle photo URL - support base64, full URLs, and relative paths
      let photoUrl = "https://via.placeholder.com/100";
      if (userData.photo) {
        // Check if it's base64 encoded data (common base64 image prefixes)
        if (
          userData.photo.startsWith("iVBOR") ||
          userData.photo.startsWith("/9j/") ||
          userData.photo.startsWith("R0lGOD")
        ) {
          // Base64 image data - convert to data URL
          photoUrl = `data:image/png;base64,${userData.photo}`;
        } else if (userData.photo.startsWith("http")) {
          // Full URL - use as-is
          photoUrl = userData.photo;
        } else if (userData.photo.startsWith("data:image")) {
          // Already a data URL - use as-is
          photoUrl = userData.photo;
        } else {
          // Relative path - convert to absolute URL
          const baseUrl = import.meta.env.VITE_API_URL || "https://api-fe-test.bullion.com";
          photoUrl = baseUrl.replace("/api/v1", "") + userData.photo;
        }
      }

      // Format user data for display
      selectedUser.value = {
        ...userData,
        namaDepan: userData.first_name || "-",
        namaBelakang: userData.last_name || "-",
        jenisKelamin: userData.gender === "male" ? "Laki-laki" : "Perempuan",
        tanggalLahir: userData.date_of_birth
          ? new Date(userData.date_of_birth).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "-",
        email: userData.email || "-",
        noHandphone: userData.phone || "-",
        alamat: userData.address || "-",
        fotoProfil: photoUrl,
      };

      showViewModal.value = true;
    } else {
      alert("Failed to load user details");
    }
  } catch (error) {
    console.error("Error fetching user details:", error);
    alert(error.message || "Failed to load user details");
  } finally {
    isLoading.value = false;
  }
};

const handleEdit = async (user) => {
  isLoading.value = true;

  try {
    // Fetch detailed user data from API (same as handleView)
    const response = await userService.getUserById(user._id);

    console.log("Edit - User details response:", response);

    if (!response.iserror && response.data) {
      const userData = response.data;

      // Handle photo URL - support base64, full URLs, and relative paths
      let photoUrl = "https://via.placeholder.com/100";
      if (userData.photo) {
        // Check if it's base64 encoded data (common base64 image prefixes)
        if (
          userData.photo.startsWith("iVBOR") ||
          userData.photo.startsWith("/9j/") ||
          userData.photo.startsWith("R0lGOD")
        ) {
          // Base64 image data - convert to data URL
          photoUrl = `data:image/png;base64,${userData.photo}`;
        } else if (userData.photo.startsWith("http")) {
          // Full URL - use as-is
          photoUrl = userData.photo;
        } else if (userData.photo.startsWith("data:image")) {
          // Already a data URL - use as-is
          photoUrl = userData.photo;
        } else {
          // Relative path - convert to absolute URL
          const baseUrl = import.meta.env.VITE_API_URL || "https://api-fe-test.bullion.com";
          photoUrl = baseUrl.replace("/api/v1", "") + userData.photo;
        }
      }

      // Format user data for editing
      selectedUser.value = {
        ...userData,
        namaDepan: userData.first_name || "-",
        namaBelakang: userData.last_name || "-",
        jenisKelamin: userData.gender === "male" ? "Laki-laki" : "Perempuan",
        tanggalLahir: userData.date_of_birth
          ? new Date(userData.date_of_birth).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "-",
        email: userData.email || "-",
        noHandphone: userData.phone || "-",
        alamat: userData.address || "-",
        fotoProfil: photoUrl,
      };

      showEditModal.value = true;
    } else {
      alert("Failed to load user details");
    }
  } catch (error) {
    console.error("Error fetching user details for edit:", error);
    alert(error.message || "Failed to load user details");
  } finally {
    isLoading.value = false;
  }
};

const closeViewModal = () => {
  showViewModal.value = false;
};

const closeEditModal = () => {
  showEditModal.value = false;
};

const openEditFromView = () => {
  showViewModal.value = false;
  showEditModal.value = true;
};

const handleSave = async (formData) => {
  if (!selectedUser.value?._id) {
    alert("User ID not found");
    return;
  }

  isLoading.value = true;

  try {
    console.log("Updating user:", selectedUser.value._id, formData);

    // Call API to update user
    const response = await userService.updateUser(selectedUser.value._id, formData);

    console.log("Update response:", response);

    if (!response.iserror) {
      alert("User berhasil disimpan!");
      closeEditModal();

      // Emit event to parent to refresh user list
      // Or you could update the local user object
      window.location.reload(); // Simple reload for now
    } else {
      alert(`Gagal menyimpan: ${response.message}`);
    }
  } catch (error) {
    console.error("Error updating user:", error);
    alert(error.message || "Gagal menyimpan user");
  } finally {
    isLoading.value = false;
  }
};

// Helper function to format date to DD/MM/YYYY
const formatDate = (dateString) => {
  if (!dateString) return "-";

  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

const goToPage = (page) => {
  if (page >= 1 && page <= props.totalPages) {
    emit("page-change", page);
  }
};
</script>

<template>
  <div class="bg-white rounded-lg overflow-hidden">
    <div class="overflow-x-auto">
      <table class="table w-full">
        <!-- Head -->
        <thead>
          <tr class="text-black text-sm font-bold">
            <th>Account ID</th>
            <th>Name</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(user, index) in users"
            :key="user.id"
            class="border-b text-black font-medium"
            :class="index % 2 === 0 ? 'bg-[#FFF4ED]' : ''"
          >
            <td>{{ user._id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ formatDate(user.date_of_birth) }}</td>
            <td>
              <span class="badge bg-green-100 text-green-600 border-none px-3 py-1">
                Registered
              </span>
            </td>
            <td>
              <div class="flex justify-start items-center gap-3">
                <button
                  @click="handleView(user)"
                  class="flex items-center gap-1 text-[#FD5725] cursor-pointer text-sm"
                >
                  <svg
                    class="w-5 h-5 text-[#FD5725]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  Lihat
                </button>
                <button
                  @click="handleEdit(user)"
                  class="flex items-center gap-1 text-[#FD5725] cursor-pointer text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="18px"
                    viewBox="0 -960 960 960"
                    width="18px"
                    fill="#FD5725"
                  >
                    <path
                      d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"
                    />
                  </svg>
                  Edit
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex justify-end items-center gap-2 p-4">
      <button
        @click="goToPage(props.currentPage - 1)"
        :disabled="props.currentPage === 1"
        class="text-gray-500 text-sm hover:text-gray-700 disabled:opacity-50"
      >
        Previous
      </button>

      <!-- Show first page if not in range -->
      <button
        v-if="props.currentPage > 2"
        @click="goToPage(1)"
        class="w-8 h-8 rounded flex items-center justify-center text-sm bg-gray-200 text-gray-600 hover:bg-gray-300"
      >
        1
      </button>

      <!-- Show ellipsis if needed -->
      <span v-if="props.currentPage > 2" class="text-gray-400">...</span>

      <!-- Show current page and surrounding pages (max 3) -->
      <button
        v-for="page in [props.currentPage - 1, props.currentPage, props.currentPage + 1].filter(
          (p) => p >= 1 && p <= props.totalPages
        )"
        :key="page"
        @click="goToPage(page)"
        class="w-8 h-8 rounded flex items-center justify-center text-sm"
        :class="
          props.currentPage === page
            ? 'bg-[#FD5725] text-white'
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
        "
      >
        {{ page }}
      </button>

      <!-- Show ellipsis if needed -->
      <span v-if="props.currentPage < props.totalPages - 1" class="text-gray-400">...</span>

      <!-- Show last page if not in range -->
      <button
        v-if="props.currentPage < props.totalPages - 1"
        @click="goToPage(props.totalPages)"
        class="w-8 h-8 rounded flex items-center justify-center text-sm bg-gray-200 text-gray-600 hover:bg-gray-300"
      >
        {{ props.totalPages }}
      </button>

      <button
        @click="goToPage(props.currentPage + 1)"
        :disabled="props.currentPage === props.totalPages"
        class="text-gray-500 text-sm hover:text-gray-700 disabled:opacity-50"
      >
        Next
      </button>
    </div>

    <!-- View User Modal -->
    <ViewUserModal
      :show="showViewModal"
      :user="selectedUser"
      @close="closeViewModal"
      @edit="openEditFromView"
    />

    <!-- Edit User Modal -->
    <EditUserModal
      :show="showEditModal"
      :user="selectedUser"
      @close="closeEditModal"
      @save="handleSave"
    />
  </div>
</template>
