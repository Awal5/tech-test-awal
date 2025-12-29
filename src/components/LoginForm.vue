<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { validateLoginForm } from "@/validation/auth.js";
import { authService } from "@/services/authService.js";

const router = useRouter();

// Form data
const form = reactive({
  email: "",
  password: "",
});

// Form errors
const errors = reactive({
  email: "",
  password: "",
});

// API error message (displayed at top of form)
const apiError = ref("");

// Loading state
const isLoading = ref(false);
const showPassword = ref(false);

// Clear single error on input
const clearError = (field) => {
  errors[field] = "";
  apiError.value = ""; // Also clear API error when user starts typing
};

// Validate form using imported validation
const validateForm = () => {
  return validateLoginForm(form, errors);
};

// Handle form submission
const handleSubmit = async () => {
  // Clear previous API error
  apiError.value = "";

  if (!validateForm()) {
    return;
  }

  isLoading.value = true;

  try {
    // Call API to login user
    const response = await authService.login(form.email, form.password);

    console.log("Login response:", response);

    // Check if login was successful
    if (!response.iserror) {
      // Reset form
      Object.keys(form).forEach((key) => {
        form[key] = "";
      });

      // Redirect to dashboard
      router.push("/dashboard");
    } else {
      // Set API error message
      apiError.value = response.message;
    }
  } catch (error) {
    console.error("Error submitting form:", error);

    // Extract error message from API response
    if (error.data?.err_message) {
      // Use Indonesian error message from API
      apiError.value = error.data.err_message;
    } else if (error.message) {
      // Fallback to general error message
      apiError.value = error.message;
    } else {
      apiError.value = "Terjadi kesalahan. Silakan coba lagi.";
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="w-full">
    <!-- Form Title -->
    <h1 class="text-[32px] font-bold text-gray-900 mb-8">Masuk</h1>

    <!-- Login Form -->
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Email (full width) -->
      <div>
        <label class="block text-sm font-bold mb-2">Email</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="Masukkan email"
          class="input input-bordered w-full border-[#E0E0E0] pl-4"
          :class="{ 'input-error': errors.email }"
          @input="clearError('email')"
        />
        <p v-if="errors.email" class="mt-1 text-xs text-[#FD5725]">
          {{ errors.email }}
        </p>
      </div>

      <!-- Password (full width) -->
      <div>
        <label class="block text-sm font-bold mb-2">Password</label>
        <div class="relative">
          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Masukkan password"
            class="input input-bordered w-full border-[#E0E0E0] pl-4 pr-10"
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

      <!-- API Error Message -->
      <div v-if="apiError" class="bg-red-50 border border-red-200 rounded-lg p-3">
        <p class="text-sm text-red-600 flex items-start gap-2">
          <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          <span>{{ apiError }}</span>
        </p>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        class="btn bg-[#FD5725] text-white w-full mt-6 rounded-lg hover:bg-[#E74615]"
        :disabled="isLoading"
      >
        <span v-if="isLoading" class="loading loading-spinner"></span>
        {{ isLoading ? "Loading..." : "Masuk" }}
      </button>
    </form>

    <!-- Link to Registration -->
    <div class="mt-6 text-center space-y-2">
      <p class="text-sm text-gray-600">
        Belum punya akun?
        <router-link to="/register" class="text-[#FD5725] font-bold hover:underline">
          Daftar sekarang
        </router-link>
      </p>
    </div>
  </div>
</template>
