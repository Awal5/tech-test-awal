import apiClient from "./api.js";

export const userService = {
  async getUsers(offset = 5, limit = 10) {
    const response = await apiClient.get("/admin", {
      params: { offset, limit },
    });
    return response;
  },

  async getUserById(id) {
    const response = await apiClient.get(`/admin/${id}`);
    return response;
  },

  async updateUser(id, userData) {
    // Prepare data object - basic fields only (no password/photo update)
    const data = {
      first_name: userData.namaDepan,
      last_name: userData.namaBelakang,
      gender: userData.jenisKelamin === "laki-laki" ? "male" : "female",
      date_of_birth: new Date(userData.tanggalLahir).toISOString(),
      email: userData.email,
      phone: userData.noHandphone,
      address: userData.alamat,
    };

    const response = await apiClient.put(`/admin/${id}/update`, data);
    return response;
  },

  async deleteUser(id) {
    const response = await apiClient.delete(`/admin/${id}/delete`);
    return response;
  },
};
