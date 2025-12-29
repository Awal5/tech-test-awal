<script setup>
import { ref, reactive, watch } from "vue";
import { validateEditUserForm } from "@/validation/auth.js";

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  user: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["close", "save"]);

const showPassword = ref(false);
const showKonfirmasiPassword = ref(false);

const editForm = reactive({
  namaDepan: "",
  namaBelakang: "",
  jenisKelamin: "",
  tanggalLahir: "",
  email: "",
  noHandphone: "",
  alamat: "",
  password: "",
  konfirmasiPassword: "",
  fotoProfil: null,
  fotoProfilName: "",
});

// Form errors
const errors = reactive({
  namaDepan: "",
  namaBelakang: "",
  jenisKelamin: "",
  tanggalLahir: "",
  email: "",
  noHandphone: "",
  alamat: "",
  password: "",
  konfirmasiPassword: "",
  fotoProfil: "",
});

// Watch for user changes to populate form
watch(
  () => props.user,
  (newUser) => {
    console.log("🔍 EditUserModal - received user:", newUser);

    if (newUser) {
      // Use actual user data from API
      editForm.namaDepan = newUser.namaDepan || newUser.first_name || "";
      editForm.namaBelakang = newUser.namaBelakang || newUser.last_name || "";

      // Map gender back to Indonesian
      if (newUser.jenisKelamin) {
        editForm.jenisKelamin = newUser.jenisKelamin === "Laki-laki" ? "laki-laki" : "perempuan";
      } else if (newUser.gender) {
        editForm.jenisKelamin = newUser.gender === "male" ? "laki-laki" : "perempuan";
      }

      // Format date for input (YYYY-MM-DD)
      if (newUser.date_of_birth) {
        const date = new Date(newUser.date_of_birth);
        editForm.tanggalLahir = date.toISOString().split("T")[0];
      }

      editForm.email = newUser.email || "";
      editForm.noHandphone = newUser.noHandphone || newUser.phone || "";
      editForm.alamat = newUser.alamat || newUser.address || "";

      // Pre-fill passwords with password value
      editForm.password = newUser.password || "";
      editForm.konfirmasiPassword = newUser.password || "";

      // Show photo filename if available
      editForm.fotoProfil = null;
      if (newUser.photo) {
        // Try to extract filename from path or use user's name
        const firstName = newUser.namaDepan || newUser.first_name || "user";
        editForm.fotoProfilName = `foto${firstName}.jpg`;
      } else {
        editForm.fotoProfilName = "";
      }
    }
  },
  { immediate: true }
);

const handleClose = () => {
  emit("close");
};

const handleFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    editForm.fotoProfil = file;
    editForm.fotoProfilName = file.name;
  }
};

const handleSave = () => {
  // Validate form before saving
  if (!validateEditUserForm(editForm, errors)) {
    return;
  }

  emit("save", { ...editForm });
};
</script>

<template>
  <dialog :class="{ 'modal modal-open': show }" class="modal">
    <div class="modal-box bg-white max-w-md max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-xl font-bold text-black">Edit User</h3>
        <button
          @click="handleClose"
          class="w-8 h-8 rounded-full bg-[#FD5725] text-white flex items-center justify-center hover:bg-[#E74615] cursor-pointer"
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

      <form @submit.prevent="handleSave" class="space-y-4">
        <!-- Nama Depan & Nama Belakang -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-bold mb-2 text-black">Nama Depan</label>
            <input
              v-model="editForm.namaDepan"
              type="text"
              placeholder="Masukkan nama depan"
              class="input input-bordered w-full border-[#E0E0E0] pl-4"
            />
          </div>
          <div>
            <label class="block text-sm font-bold mb-2 text-black">Nama Belakang</label>
            <input
              v-model="editForm.namaBelakang"
              type="text"
              placeholder="Masukkan nama belakang"
              class="input input-bordered w-full border-[#E0E0E0] pl-4"
            />
          </div>
        </div>

        <!-- Jenis Kelamin & Tanggal Lahir -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-bold mb-2 text-black">Jenis Kelamin</label>
            <div class="relative">
              <select
                v-model="editForm.jenisKelamin"
                class="select select-bordered w-full border-[#E0E0E0] pl-4 pr-10"
                style="appearance: none"
              >
                <option value="" disabled>Pilih jenis kelamin</option>
                <option value="laki-laki">Laki-laki</option>
                <option value="perempuan">Perempuan</option>
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#FD5725"
                >
                  <path d="M480-360 280-560h400L480-360Z" />
                </svg>
              </div>
            </div>
          </div>
          <div>
            <label class="block text-sm font-bold mb-2 text-black">Tanggal Lahir</label>
            <div class="relative">
              <input
                v-model="editForm.tanggalLahir"
                type="date"
                class="input input-bordered w-full border-[#E0E0E0] pl-4 pr-10"
              />
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#FD5725"
                >
                  <path
                    d="M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Zm280 240q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-160 0q-17 0-28.5-11.5T280-440q0-17 11.5-28.5T320-480q17 0 28.5 11.5T360-440q0 17-11.5 28.5T320-400Zm320 0q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-160 0q-17 0-28.5-11.5T280-280q0-17 11.5-28.5T320-320q17 0 28.5 11.5T360-280q0 17-11.5 28.5T320-240Zm320 0q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-sm font-bold mb-2 text-black">Email</label>
          <input
            v-model="editForm.email"
            type="email"
            placeholder="Masukkan email"
            class="input input-bordered w-full border-[#E0E0E0] pl-4"
          />
        </div>

        <!-- No. Handphone -->
        <div>
          <label class="block text-sm font-bold mb-2 text-black">No. Handphone</label>
          <input
            v-model="editForm.noHandphone"
            type="tel"
            placeholder="Masukkan no handphone"
            class="input input-bordered w-full border-[#E0E0E0] pl-4"
          />
        </div>

        <!-- Alamat -->
        <div>
          <label class="block text-sm font-bold mb-2 text-black">Alamat</label>
          <input
            v-model="editForm.alamat"
            type="text"
            placeholder="Masukkan alamat"
            class="input input-bordered w-full border-[#E0E0E0] pl-4"
          />
        </div>

        <!-- Password & Konfirmasi Password -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-bold mb-2 text-black">Password</label>
            <div class="relative">
              <input
                v-model="editForm.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Masukkan password"
                class="input input-bordered w-full border-[#E0E0E0] pl-4 pr-10"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute inset-y-0 right-0 flex items-center pr-3"
              >
                <svg
                  v-if="!showPassword"
                  class="w-5 h-5 text-[#FD5725]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
                <svg
                  v-else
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
              </button>
            </div>
          </div>
          <div>
            <label class="block text-sm font-bold mb-2 text-black">Konfirmasi Password</label>
            <div class="relative">
              <input
                v-model="editForm.konfirmasiPassword"
                :type="showKonfirmasiPassword ? 'text' : 'password'"
                placeholder="Konfirmasi password"
                class="input input-bordered w-full border-[#E0E0E0] pl-4 pr-10"
              />
              <button
                type="button"
                @click="showKonfirmasiPassword = !showKonfirmasiPassword"
                class="absolute inset-y-0 right-0 flex items-center pr-3"
              >
                <svg
                  v-if="!showKonfirmasiPassword"
                  class="w-5 h-5 text-[#FD5725]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
                <svg
                  v-else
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
              </button>
            </div>
          </div>
        </div>

        <!-- Foto Profil -->
        <div>
          <label class="block text-sm font-bold mb-2 text-black">Foto Profil</label>
          <div class="relative">
            <input
              type="file"
              accept=".jpg,.jpeg,image/jpeg"
              class="hidden"
              id="edit-file-upload"
              @change="handleFileChange"
            />
            <label
              for="edit-file-upload"
              class="flex items-center justify-between w-full px-4 py-3 border border-[#E0E0E0] rounded-lg cursor-pointer bg-white"
            >
              <span class="text-gray-500 text-sm">
                {{ editForm.fotoProfilName || "Pilih foto profil" }}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="#FD5725"
                class="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z"
                />
              </svg>
            </label>
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="btn bg-[#FD5725] text-white w-full mt-4 rounded-lg hover:bg-[#E74615]"
        >
          Simpan
        </button>
      </form>
    </div>
    <form method="dialog" class="modal-backdrop">
      <button @click="handleClose">close</button>
    </form>
  </dialog>
</template>
