<script setup>
import bullionLogo from "@/assets/bullion-colored.png";

defineProps({
  isOpen: {
    type: Boolean,
    default: true,
  },
  activeMenu: {
    type: String,
    default: "User Aktif",
  },
});

const emit = defineEmits(["toggle", "menuClick"]);

const menuItems = [
  { id: "user-aktif", label: "User Aktif" },
  { id: "menu-2", label: "Menu 2" },
  { id: "menu-3", label: "Menu 3" },
  { id: "menu-4", label: "Menu 4" },
  { id: "menu-5", label: "Menu 5" },
];

const handleMenuClick = (item) => {
  emit("menuClick", item.label);
};
</script>

<template>
  <div class="w-64 bg-[#FFFFFF] min-h-screen flex flex-col">
    <!-- Logo and Menu Toggle -->
    <div class="p-4 flex items-center justify-between gap-4">
      <img :src="bullionLogo" alt="Bullion Ecosystem" class="h-8" />
      <button @click="emit('toggle')" class="p-2 hover:bg-gray-200 rounded-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="24px"
          viewBox="0 -960 960 960"
          width="24px"
          fill="#000"
        >
          <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
        </svg>
      </button>
    </div>

    <!-- Menu Items -->
    <ul class="menu w-full py-4">
      <li v-for="item in menuItems" :key="item.id">
        <a
          href="#"
          @click.prevent="handleMenuClick(item)"
          class="flex items-center gap-3 py-3 rounded-lg mb-1"
          :class="
            activeMenu === item.label
              ? 'bg-[#FD5725] text-white font-medium'
              : 'text-gray-700 hover:bg-gray-200'
          "
        >
          <span class="w-3 h-3 rounded-sm bg-[#7E1810]"></span>
          {{ item.label }}
        </a>
      </li>
    </ul>
  </div>
</template>
