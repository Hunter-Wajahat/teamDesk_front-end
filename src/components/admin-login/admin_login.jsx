
import React from "react";
import { ShieldCheck, User, BriefcaseBusiness, Building2, LockKeyhole } from "lucide-react";
import { useForm } from "react-hook-form";
import { useAdminLoginMutation } from "../../../redux/features/authSlice/admin_login.js";

const AdminLogin = () => {
  const [adminLogin, { isLoading }] = useAdminLoginMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const onSubmit = async (formData) => {
    try {
      const data = await adminLogin(formData).unwrap();
      localStorage.setItem("type", data.type);
      window.location.href = "/";
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error?.data?.message || "Unable to log in. Check your credentials and try again.",
      });
    }
  };

  return (
    <div className="w-full min-h-full bg-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#F6F8F6] flex items-center justify-center">
            <ShieldCheck size={34} className="text-[#365922]" strokeWidth={1.7} />
          </div>

          <h1 className="text-2xl font-bold text-[#365922]">
            Admin Login
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Sign in to access your administration dashboard.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 outline-none text-sm focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
                autoComplete="name"
                {...register("name", { required: "Enter your full name." })}
              />
            </div>
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Role
            </label>
            <div className="relative">
              <BriefcaseBusiness size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                defaultValue=""
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-white outline-none text-sm text-gray-600 focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
                {...register("role", { required: "Select your role." })}
              >
                <option value="" disabled>Select your role</option>
                <option value="HR">HR</option>
                <option value="HOD">HOD</option>
              </select>
            </div>
            {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Department
            </label>
            <div className="relative">
              <Building2 size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Enter your department"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 outline-none text-sm focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
                autoComplete="organization"
                {...register("department", { required: "Enter your department." })}
              />
            </div>
            {errors.department && <p className="mt-1 text-sm text-red-600">{errors.department.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Admin Password
            </label>
            <div className="relative">
              <LockKeyhole size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="Enter your admin password"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 outline-none text-sm focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
                autoComplete="current-password"
                {...register("adminPass", { required: "Enter your admin password." })}
              />
            </div>
            {errors.adminPass && <p className="mt-1 text-sm text-red-600">{errors.adminPass.message}</p>}
          </div>

          {errors.root?.server && (
            <p className="text-sm text-red-600" role="alert">{errors.root.server.message}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer w-full py-3 rounded-lg bg-[#365922] text-white text-sm font-semibold hover:bg-[#29451A] transition-colors disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing In..." : "Sign In to Dashboard"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-7">
          Authorized personnel only · TeamDesk
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
