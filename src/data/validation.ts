export interface LeadFormInput {
  name: string;
  email: string;
}

export interface LeadFormErrors {
  name?: string;
  email?: string;
}

export interface LeadFormValidationResult {
  isValid: boolean;
  sanitized: LeadFormInput;
  errors: LeadFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLeadForm(input: LeadFormInput): LeadFormValidationResult {
  const sanitizedName = input.name.trim();
  const sanitizedEmail = input.email.trim().toLowerCase();
  const errors: LeadFormErrors = {};

  if (sanitizedName.length === 0) {
    errors.name = 'Nama kamu belum diisi. Tulis nama panggilanmu dulu, ya.';
  } else if (sanitizedName.length < 2) {
    errors.name = 'Nama minimal 2 huruf biar kami bisa menyapa kamu dengan pas.';
  } else if (sanitizedName.length > 60) {
    errors.name = 'Nama maksimal 60 karakter, ya. Pakai nama panggilan saja juga boleh.';
  }

  if (sanitizedEmail.length === 0) {
    errors.email = 'Email kamu belum diisi. Masukkan alamat email yang aktif, ya.';
  } else if (sanitizedEmail.length > 100) {
    errors.email = 'Alamat email terlalu panjang, maksimal 100 karakter ya.';
  } else if (!EMAIL_PATTERN.test(sanitizedEmail)) {
    errors.email = 'Format email belum pas. Pastikan pakai format seperti nama@email.com.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    sanitized: {
      name: sanitizedName,
      email: sanitizedEmail,
    },
    errors,
  };
}
