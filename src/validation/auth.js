/**
 * Validation functions for authentication forms
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if email is valid
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password requirements
 * - Min 8 characters
 * - Must have at least one letter
 * - Must have at least one number
 * - Must have at least one capital letter
 * @param {string} password - Password to validate
 * @returns {object} - Validation result object
 */
export const validatePassword = (password) => {
  const minLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasCapital = /[A-Z]/.test(password);
  return { minLength, hasLetter, hasNumber, hasCapital };
};

/**
 * Validate file upload
 * - Max 5MB
 * - Only JPG/JPEG format
 * @param{File|null} file - File to validate
 * @returns {object} - { valid: boolean, error: string }
 */
export const validateFile = (file) => {
  if (!file) return { valid: false, error: "Foto profil wajib diisi" };

  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ["image/jpeg", "image/jpg"];

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: "Format file harus JPG atau JPEG" };
  }

  if (file.size > maxSize) {
    return { valid: false, error: "Ukuran file maksimal 5MB" };
  }

  return { valid: true, error: "" };
};

/**
 * Validate registration form
 * @param {object} form - Form data object
 * @param {object} errors - Errors object to populate
 * @returns {boolean} - True if form is valid
 */
export const validateRegistrationForm = (form, errors) => {
  let isValid = true;

  // Reset all errors
  Object.keys(errors).forEach((key) => {
    errors[key] = "";
  });

  // Nama Depan
  if (!form.namaDepan.trim()) {
    errors.namaDepan = "Nama depan wajib diisi";
    isValid = false;
  }

  // Nama Belakang
  if (!form.namaBelakang.trim()) {
    errors.namaBelakang = "Nama belakang wajib diisi";
    isValid = false;
  }

  // Jenis Kelamin
  if (!form.jenisKelamin) {
    errors.jenisKelamin = "Jenis kelamin wajib dipilih";
    isValid = false;
  }

  // Tanggal Lahir
  if (!form.tanggalLahir) {
    errors.tanggalLahir = "Tanggal lahir wajib diisi";
    isValid = false;
  }

  // Email
  if (!form.email.trim()) {
    errors.email = "Email wajib diisi";
    isValid = false;
  } else if (!validateEmail(form.email)) {
    errors.email = "Format email tidak valid";
    isValid = false;
  }

  // No. Handphone
  if (!form.noHandphone.trim()) {
    errors.noHandphone = "No. handphone wajib diisi";
    isValid = false;
  }

  // Alamat
  if (!form.alamat.trim()) {
    errors.alamat = "Alamat wajib diisi";
    isValid = false;
  }

  // Password
  if (!form.password) {
    errors.password = "Password wajib diisi";
    isValid = false;
  } else {
    const passwordValidation = validatePassword(form.password);
    if (!passwordValidation.minLength) {
      errors.password = "Password minimal 8 karakter";
      isValid = false;
    } else if (!passwordValidation.hasLetter || !passwordValidation.hasNumber) {
      errors.password = "Password harus mengandung huruf dan angka";
      isValid = false;
    } else if (!passwordValidation.hasCapital) {
      errors.password = "Password harus mengandung minimal 1 huruf kapital";
      isValid = false;
    }
  }

  // Konfirmasi Password
  if (!form.konfirmasiPassword) {
    errors.konfirmasiPassword = "Konfirmasi password wajib diisi";
    isValid = false;
  } else if (form.konfirmasiPassword !== form.password) {
    errors.konfirmasiPassword = "Konfirmasi password tidak sama dengan password";
    isValid = false;
  }

  // Foto Profil
  const fileValidation = validateFile(form.fotoProfil);
  if (!fileValidation.valid) {
    errors.fotoProfil = fileValidation.error;
    isValid = false;
  }

  return isValid;
};

/**
 * Validate login form
 * @param {object} form - Form data object
 * @param {object} errors - Errors object to populate
 * @returns {boolean} - True if form is valid
 */
export const validateLoginForm = (form, errors) => {
  let isValid = true;

  // Reset all errors
  Object.keys(errors).forEach((key) => {
    errors[key] = "";
  });

  // Email
  if (!form.email.trim()) {
    errors.email = "Email wajib diisi";
    isValid = false;
  } else if (!validateEmail(form.email)) {
    errors.email = "Format email tidak valid";
    isValid = false;
  }

  // Password (only required check for login)
  if (!form.password) {
    errors.password = "Password wajib diisi";
    isValid = false;
  }

  return isValid;
};

/**
 * Validate edit user form
 * Same as registration but password and photo are optional
 * @param {object} form - Form data object
 * @param {object} errors - Errors object to populate
 * @returns {boolean} - True if form is valid
 */
export const validateEditUserForm = (form, errors) => {
  let isValid = true;

  // Reset all errors
  Object.keys(errors).forEach((key) => {
    errors[key] = "";
  });

  // Nama Depan
  if (!form.namaDepan.trim()) {
    errors.namaDepan = "Nama depan wajib diisi";
    isValid = false;
  }

  // Nama Belakang
  if (!form.namaBelakang.trim()) {
    errors.namaBelakang = "Nama belakang wajib diisi";
    isValid = false;
  }

  // Jenis Kelamin
  if (!form.jenisKelamin) {
    errors.jenisKelamin = "Jenis kelamin wajib dipilih";
    isValid = false;
  }

  // Tanggal Lahir
  if (!form.tanggalLahir) {
    errors.tanggalLahir = "Tanggal lahir wajib diisi";
    isValid = false;
  }

  // Email
  if (!form.email.trim()) {
    errors.email = "Email wajib diisi";
    isValid = false;
  } else if (!validateEmail(form.email)) {
    errors.email = "Format email tidak valid";
    isValid = false;
  }

  // No. Handphone
  if (!form.noHandphone.trim()) {
    errors.noHandphone = "No. handphone wajib diisi";
    isValid = false;
  }

  // Alamat
  if (!form.alamat.trim()) {
    errors.alamat = "Alamat wajib diisi";
    isValid = false;
  }

  // Password - OPTIONAL for edit
  if (form.password && form.password.trim() !== "") {
    const passwordValidation = validatePassword(form.password);
    if (!passwordValidation.minLength) {
      errors.password = "Password minimal 8 karakter";
      isValid = false;
    } else if (!passwordValidation.hasLetter || !passwordValidation.hasNumber) {
      errors.password = "Password harus mengandung huruf dan angka";
      isValid = false;
    } else if (!passwordValidation.hasCapital) {
      errors.password = "Password harus mengandung minimal 1 huruf kapital";
      isValid = false;
    }
  }

  // Konfirmasi Password - Only if password is provided
  if (form.password && form.password.trim() !== "") {
    if (!form.konfirmasiPassword) {
      errors.konfirmasiPassword = "Konfirmasi password wajib diisi";
      isValid = false;
    } else if (form.konfirmasiPassword !== form.password) {
      errors.konfirmasiPassword = "Konfirmasi password tidak sama dengan password";
      isValid = false;
    }
  }

  // Foto Profil - OPTIONAL for edit
  if (form.fotoProfil) {
    const fileValidation = validateFile(form.fotoProfil);
    if (!fileValidation.valid) {
      errors.fotoProfil = fileValidation.error;
      isValid = false;
    }
  }

  return isValid;
};
