import apiClient from "./api.js";
import CryptoJS from "crypto-js";

// Hash password using SHA-256
const hashPassword = (password) => {
  return CryptoJS.SHA256(password).toString(CryptoJS.enc.Hex);
};

export const authService = {
  async register(formData) {
    const data = new FormData();

    // Map form fields to API expected format
    data.append("first_name", formData.namaDepan);
    data.append("last_name", formData.namaBelakang);
    data.append("gender", formData.jenisKelamin === "laki-laki" ? "male" : "female");

    // Convert date to ISO 8601 format
    const birthDate = new Date(formData.tanggalLahir);
    data.append("date_of_birth", birthDate.toISOString());

    data.append("email", formData.email);
    data.append("phone", formData.noHandphone);
    data.append("address", formData.alamat);

    // Hash password before sending
    data.append("password", hashPassword(formData.password));

    // Append profile photo if exists
    if (formData.fotoProfil) {
      data.append("photo", formData.fotoProfil);
    }

    const response = await apiClient.post("/auth/register", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response;
  },

  async login(email, password) {
    const response = await apiClient.post("/auth/login", {
      email,
      password: hashPassword(password), // Hash password before sending
    });

    // Store token and user data if login successful
    if (response.data?.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: response.data.name,
          email: response.data.email,
        })
      );
    }

    return response;
  },

  getCurrentUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated() {
    return !!localStorage.getItem("token");
  },
};
