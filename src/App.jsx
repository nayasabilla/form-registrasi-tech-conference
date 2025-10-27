import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

export default function EventRegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isSubmitted, setIsSubmitted] = useState(false);

  const validatePassword = (value) => {
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[!@#$%^&*]/.test(value);
    return value.length >= 8 && hasNumber && hasSymbol;
  };

  const onSubmit = (data) => {
    console.log(data);
    setIsSubmitted(true);
    reset();
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        Form Pendaftaran Event
      </h2>

      {isSubmitted && (
        <p className="text-green-600 font-medium mb-4 text-center">
          Registrasi Berhasil!
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        
        {/* Nama Lengkap */}
        <label className="block mt-3">Nama Lengkap</label>
        <input
          type="text"
          {...register("fullName", { required: "Nama lengkap wajib diisi" })}
          className="border p-2 w-full mb-1"
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm">{errors.fullName.message}</p>
        )}

        {/* Username */}
        <label className="block mt-3">Username</label>
        <input
          type="text"
          {...register("username", {
            required: "Username wajib diisi",
            minLength: { value: 6, message: "Username minimal 6 karakter" },
            maxLength: { value: 20, message: "Username maksimal 20 karakter" },
          })}
          className="border p-2 w-full mb-1"
        />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username.message}</p>
        )}

        {/* Email */}
        <label className="block mt-3">Email</label>
        <input
          type="email"
          {...register("email", {
            required: "Email wajib diisi",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Format email tidak valid",
            },
          })}
          className="border p-2 w-full mb-1"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        {/* Password */}
        <label className="block mt-3">Password</label>
        <input
          type="password"
          {...register("password", {
            required: "Password harus diisi",
            validate: (value) =>
              validatePassword(value) ||
              "Password harus 8+ karakter, mengandung angka & simbol",
          })}
          className="border p-2 w-full mb-1"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        {/* Umur */}
        <label className="block mt-3">Umur</label>
        <input
          type="number"
          {...register("age", {
            required: "Umur wajib diisi",
            min: { value: 18, message: "Minimal usia adalah 18 tahun" },
            max: { value: 100, message: "Maksimal usia adalah 100 tahun" },
          })}
          className="border p-2 w-full mb-1"
        />
        {errors.age && (
          <p className="text-red-500 text-sm">{errors.age.message}</p>
        )}

        {/* Tipe Tiket */}
        <label className="block mt-3">Tipe Tiket</label>
        <select
          {...register("ticketType", {
            required: "Anda harus memilih tipe tiket",
          })}
          className="border p-2 w-full mb-1"
        >
          <option value="">-- Pilih Tipe Tiket --</option>
          <option value="General Access">General Access</option>
          <option value="VIP">VIP</option>
          <option value="Student">Student</option>
        </select>
        {errors.ticketType && (
          <p className="text-red-500 text-sm">{errors.ticketType.message}</p>
        )}

        {/* Website Pribadi */}
        <label className="block mt-3">Situs Web Pribadi (Opsional)</label>
        <input
          type="url"
          {...register("websiteUrl", {
            pattern: {
              value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
              message: "Format URL tidak valid",
            },
          })}
          className="border p-2 w-full mb-1"
        />
        {errors.websiteUrl && (
          <p className="text-red-500 text-sm">{errors.websiteUrl.message}</p>
        )}

        {/* Checkbox S&K */}
        <div className="flex items-center gap-2 mt-3">
          <input
            type="checkbox"
            {...register("agreeToTerms", {
              required: "Anda harus menyetujui syarat dan ketentuan",
            })}
          />
          <label>Saya setuju dengan syarat & ketentuan</label>
        </div>
        {errors.agreeToTerms && (
          <p className="text-red-500 text-sm">{errors.agreeToTerms.message}</p>
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded mt-5 w-full"
        >
          Daftar
        </button>
      </form>
    </div>
  );
}
