<script setup>
import { ref, onMounted } from "vue";
import Sidebar from "@/components/dashboard/SidebarComponent.vue";
import UserTable from "@/components/dashboard/UserTable.vue";
import { userService } from "@/services/userService.js";

const activeMenu = ref("User Aktif");
const sidebarOpen = ref(true);
const users = ref([]);
const isLoading = ref(false);
const error = ref("");

// Pagination
const currentPage = ref(1); // 1-based for better UX
const itemsPerPage = 10;
const totalPages = ref(3); // Default to 3, will update from API

const handleMenuClick = (menuLabel) => {
  activeMenu.value = menuLabel;
};

const handleToggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value;
};

// Fetch users from API
const fetchUsers = async (page = 1) => {
  isLoading.value = true;
  error.value = "";

  // Calculate offset (0-based for API)
  const offset = (page - 1) * itemsPerPage;

  try {
    const response = await userService.getUsers(offset, itemsPerPage);

    console.log("Users response:", response);

    if (!response.iserror && response.data) {
      users.value = response.data;

      // Estimate pages: if we got a full page, there might be more
      if (response.data.length === itemsPerPage) {
        totalPages.value = page + 1;
      } else {
        totalPages.value = page;
      }
    } else {
      error.value = response.message || "Failed to load users";
    }
  } catch (err) {
    console.error("Error fetching users:", err);
    error.value = err.message || "Failed to load users";
  } finally {
    isLoading.value = false;
  }
};

// Handle page change from UserTable
const handlePageChange = (page) => {
  currentPage.value = page;
  fetchUsers(page);
};

// Load users on mount
onMounted(() => {
  fetchUsers(currentPage.value);
});

const handleViewUser = (user) => {
  console.log("View user:", user);
};

const handleEditUser = (user) => {
  console.log("Edit user:", user);
};
</script>

<template>
  <div class="min-h-screen flex bg-[#F1F3FC]">
    <!-- Sidebar -->
    <Sidebar
      :is-open="sidebarOpen"
      :active-menu="activeMenu"
      @toggle="handleToggleSidebar"
      @menu-click="handleMenuClick"
    />

    <!-- Main Content -->
    <div class="flex-1 p-8">
      <div class="flex items-center justify-between mb-3 bg-white p-6 rounded-md">
        <h1 class="text-2xl font-bold text-gray-900">{{ activeMenu }}</h1>
      </div>

      <!-- Error Message -->
      <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
        <p class="text-red-600">{{ error }}</p>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="bg-white rounded-lg p-8 text-center">
        <div
          class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#FD5725]"
        ></div>
        <p class="mt-2 text-gray-500">Loading users...</p>
      </div>

      <!-- User Table -->
      <UserTable
        v-else-if="activeMenu === 'User Aktif'"
        :users="users"
        :current-page="currentPage"
        :total-pages="totalPages"
        @view="handleViewUser"
        @edit="handleEditUser"
        @page-change="handlePageChange"
      />

      <div v-else class="bg-white rounded-lg p-8 text-center text-gray-500">
        Content for {{ activeMenu }} coming soon...
      </div>
    </div>
  </div>
</template>
