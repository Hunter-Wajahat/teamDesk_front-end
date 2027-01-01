
import React from "react";
import { User, Fingerprint, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { useEmployeeLoginMutation } from "../../../redux/features/authSlice/employee_login.js";

const EmployeeLogin = () => {
  const [employeeLogin, { isLoading, isError, error }] = useEmployeeLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <div className="w-full min-h-full bg-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#F6F8F6] flex items-center justify-center">
            <Users
              size={34}
              className="text-[#365922]"
              strokeWidth={1.7}
            />
          </div>

          <h1 className="text-2xl font-bold text-[#365922]">
            Employee Login
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Enter your details to access your employee dashboard.
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-5" onSubmit={handleSubmit(employeeLogin)}>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 outline-none text-sm focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
                autoComplete="name"
                {...register("name", { required: "Enter your full name." })}
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          {/* Employee Code */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Employee Code
            </label>

            <div className="relative">
              <Fingerprint
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Enter your employee code"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 outline-none text-sm focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
                autoComplete="username"
                {...register("employeeCode", { required: "Enter your employee code." })}
              />
            </div>
            {errors.employeeCode && (
              <p className="mt-1 text-sm text-red-600">{errors.employeeCode.message}</p>
            )}
          </div>

          {isError && (
            <p className="text-sm text-red-600" role="alert">
              {error?.data?.message || "Unable to log in. Check your details and try again."}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer w-full py-3 rounded-lg bg-[#365922] text-white text-sm font-semibold hover:bg-[#29451A] transition-colors disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing In..." : "Sign In to Dashboard"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-7">
          Employee Access · TeamDesk
        </p>

      </div>
    </div>
  );
};

export default EmployeeLogin;
