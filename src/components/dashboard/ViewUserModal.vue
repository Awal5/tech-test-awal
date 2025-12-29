<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  user: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["close", "edit"]);

const handleClose = () => {
  emit("close");
};

const handleEdit = () => {
  emit("edit");
};
</script>

<template>
  <dialog :class="{ 'modal modal-open': show }" class="modal">
    <div class="modal-box bg-white max-w-md">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-xl font-bold text-black ps2">Lihat User</h3>
        <button
          @click="handleClose"
          class="w-8 h-8 rounded-full bg-[#FD5725] text-white flex items-center justify-center hover:bg-[#E74615]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#fff"
          >
            <path
              d="m336-280-56-56 144-144-144-143 56-56 144 144 143-144 56 56-144 143 144 144-56 56-143-144-144 144Z"
            />
          </svg>
        </button>
      </div>

      <div v-if="user" class="space-y-4">
        <div class="text-center">
          <p class="text-sm text-black mb-2 font-bold">Foto Profil</p>
          <div class="flex justify-center">
            <img :src="user.fotoProfil" alt="Profile" class="w-24 h-24 rounded-full object-cover" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 pt-4 ps-2">
          <div>
            <p class="text-sm font-bold text-black">Nama Depan</p>
            <p class="text-sm text-black">{{ user.namaDepan }}</p>
          </div>
          <div>
            <p class="text-sm font-bold text-black">Nama Belakang</p>
            <p class="text-sm text-black">{{ user.namaBelakang }}</p>
          </div>
          <div>
            <p class="text-sm font-bold text-black">Jenis Kelamin</p>
            <p class="text-sm text-black">{{ user.jenisKelamin }}</p>
          </div>
          <div>
            <p class="text-sm font-bold text-black">Tanggal Lahir</p>
            <p class="text-sm text-black">{{ user.tanggalLahir }}</p>
          </div>
        </div>

        <div class="ps-2">
          <p class="text-sm font-bold text-black">Email</p>
          <p class="text-sm text-black">{{ user.email }}</p>
        </div>

        <div class="ps-2">
          <p class="text-sm font-bold text-black">No. Handphone</p>
          <p class="text-sm text-black">{{ user.noHandphone }}</p>
        </div>

        <div class="ps-2">
          <p class="text-sm font-bold text-black">Alamat</p>
          <p class="text-sm text-black">{{ user.alamat }}</p>
        </div>

        <button
          @click="handleEdit"
          class="btn bg-[#FD5725] text-white w-full mt-4 rounded-lg hover:bg-[#E74615]"
        >
          Edit
        </button>
      </div>
    </div>
    <form method="dialog" class="modal-backdrop">
      <button @click="handleClose">close</button>
    </form>
  </dialog>
</template>
