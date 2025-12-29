<script setup>
import { ref, reactive } from "vue";
import { validateRegistrationForm } from "@/validation/auth.js";
import { authService } from "@/services/authService.js";

// Form data
const form = reactive({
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

// Loading state
const isLoading = ref(false);
const showPassword = ref(false);
const showKonfirmasiPassword = ref(false);
const fotoProfilName = ref("");

// Clear single error on input
const clearError = (field) => {
  errors[field] = "";
};

// Validate form using imported validation
const validateForm = () => {
  return validateRegistrationForm(form, errors);
};

// Handle form submission
const handleSubmit = async () => {
  if (!validateForm()) {
    return;
  }

  isLoading.value = true;

  try {
    // Call API to register user
    const response = await authService.register(form);

    // Check if registration was successful
    if (!response.iserror) {
      alert(`Pendaftaran berhasil! ${response.message}`);
      console.log(response);

      // Reset form after successful registration
      Object.keys(form).forEach((key) => {
        if (key === "fotoProfil") {
          form[key] = null;
        } else {
          form[key] = "";
        }
      });
      fotoProfilName.value = "";

      // Optional: Navigate to login page
      // router.push('/login');
    } else {
      alert(`Pendaftaran gagal: ${response.message}`);
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    alert(error.message || "Terjadi kesalahan. Silakan coba lagi.");
  } finally {
    isLoading.value = false;
  }
};

const handleFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    form.fotoProfil = file;
    fotoProfilName.value = file.name;
  } else {
    form.fotoProfil = null;
    fotoProfilName.value = "";
  }
  clearError("fotoProfil");
};
</script>

<template>
  <div class="w-full">
    <!-- Form Title -->
    <h1 class="text-[32px] font-bold text-gray-900 mb-8">Daftar</h1>

    <!-- Registration Form -->
    <div class="w-[405px]">
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Row 1: Nama Depan & Nama Belakang -->
        <div class="grid grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-bold mb-2">Nama Depan</label>
            <input
              v-model="form.namaDepan"
              type="text"
              placeholder="Masukkan nama depan"
              class="input w-full border-[#E0E0E0] placeholder:text-black"
              :class="{ 'input-error': errors.namaDepan }"
              @input="clearError('namaDepan')"
            />
            <p v-if="errors.namaDepan" class="mt-1 text-xs text-[#FD5725]">
              {{ errors.namaDepan }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-bold mb-2">Nama Belakang</label>
            <input
              v-model="form.namaBelakang"
              type="text"
              placeholder="Masukkan nama belakang"
              class="input input-bordered w-full border-[#E0E0E0] placeholder:text-black"
              :class="{ 'input-error': errors.namaBelakang }"
              @input="clearError('namaBelakang')"
            />
            <p v-if="errors.namaBelakang" class="mt-1 text-xs text-[#FD5725]">
              {{ errors.namaBelakang }}
            </p>
          </div>
        </div>

        <!-- Row 2: Jenis Kelamin & Tanggal Lahir -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-bold mb-2">Jenis Kelamin</label>
            <div class="relative">
              <select
                v-model="form.jenisKelamin"
                class="select select-bordered w-full border-[#E0E0E0] pl-4 pr-10"
                :class="{ 'select-error': errors.jenisKelamin }"
                @change="clearError('jenisKelamin')"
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
            <p v-if="errors.jenisKelamin" class="mt-1 text-xs text-[#FD5725]">
              {{ errors.jenisKelamin }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-bold mb-2">Tanggal Lahir</label>
            <div class="relative">
              <input
                v-model="form.tanggalLahir"
                type="date"
                placeholder="Pilih tanggal"
                class="input input-bordered w-full border-[#E0E0E0] pl-4 pr-10"
                :class="{ 'input-error': errors.tanggalLahir }"
                @input="clearError('tanggalLahir')"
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
            <p v-if="errors.tanggalLahir" class="mt-1 text-xs text-[#FD5725]">
              {{ errors.tanggalLahir }}
            </p>
          </div>
        </div>

        <!-- Row 3: Email (full width) -->
        <div>
          <label class="block text-sm font-bold mb-2">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="Masukkan email"
            class="input input-bordered w-full border-[#E0E0E0] placeholder:text-black"
            :class="{ 'input-error': errors.email }"
            @input="clearError('email')"
          />
          <p v-if="errors.email" class="mt-1 text-xs text-[#FD5725]">
            {{ errors.email }}
          </p>
        </div>

        <!-- Row 4: No. Handphone (full width) -->
        <div>
          <label class="block text-sm font-bold mb-2">No. Handphone</label>
          <input
            v-model="form.noHandphone"
            type="tel"
            placeholder="Masukkan no handphone"
            class="input input-bordered w-full border-[#E0E0E0] placeholder:text-black"
            :class="{ 'input-error': errors.noHandphone }"
            @input="clearError('noHandphone')"
          />
          <p v-if="errors.noHandphone" class="mt-1 text-xs text-[#FD5725]">
            {{ errors.noHandphone }}
          </p>
        </div>

        <!-- Row 5: Alamat (full width) -->
        <div>
          <label class="block text-sm font-bold mb-2">Alamat</label>
          <input
            v-model="form.alamat"
            type="text"
            placeholder="Masukkan alamat"
            class="input input-bordered w-full border-[#E0E0E0] placeholder:text-black"
            :class="{ 'input-error': errors.alamat }"
            @input="clearError('alamat')"
          />
          <p v-if="errors.alamat" class="mt-1 text-xs text-[#FD5725]">
            {{ errors.alamat }}
          </p>
        </div>

        <!-- Row 6: Password & Konfirmasi Password -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-bold mb-2">Password</label>
            <div class="relative">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Masukkan password"
                class="input input-bordered w-full border-[#E0E0E0] placeholder:text-black"
                :class="{ 'input-error': errors.password }"
                @input="clearError('password')"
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
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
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
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              </button>
            </div>
            <p v-if="errors.password" class="mt-1 text-xs text-[#FD5725]">
              {{ errors.password }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-bold mb-2">Konfirmasi Password</label>
            <div class="relative">
              <input
                v-model="form.konfirmasiPassword"
                :type="showKonfirmasiPassword ? 'text' : 'password'"
                placeholder="Konfirmasi password"
                class="input input-bordered w-full border-[#E0E0E0] placeholder:text-black"
                :class="{ 'input-error': errors.konfirmasiPassword }"
                @input="clearError('konfirmasiPassword')"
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
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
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
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              </button>
            </div>
            <p v-if="errors.konfirmasiPassword" class="mt-1 text-xs text-[#FD5725]">
              {{ errors.konfirmasiPassword }}
            </p>
          </div>
        </div>

        <!-- Row 7: Foto Profil (full width) -->
        <div>
          <label class="block text-sm font-bold mb-2">Foto Profil</label>
          <div class="relative">
            <input
              ref="fotoProfil"
              type="file"
              accept=".jpg,.jpeg,image/jpeg"
              class="hidden"
              id="file-upload"
              @change="handleFileChange"
            />
            <label
              for="file-upload"
              class="flex items-center justify-between w-full px-4 py-3 border border-[#E0E0E0] rounded-lg cursor-pointer bg-white"
              :class="{ 'border-[#FD5725]': errors.fotoProfil }"
            >
              <span class="text-gray-500 text-sm">
                {{ fotoProfilName || "Pilih foto profil" }}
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
          <p v-if="errors.fotoProfil" class="mt-1 text-xs text-[#FD5725]">
            {{ errors.fotoProfil }}
          </p>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="btn bg-[#2E74B2] text-white w-full mt-6 rounded-lg"
          :disabled="isLoading"
        >
          <span v-if="isLoading" class="loading loading-spinner"></span>
          {{ isLoading ? "Loading..." : "Tambah" }}
        </button>
      </form>

      <!-- Link to Login -->
      <div class="mt-6 text-center space-y-2">
        <p class="text-sm text-gray-600">
          Sudah punya akun?
          <router-link to="/login" class="text-[#2E74B2] font-bold hover:underline">
            Masuk sekarang
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>
