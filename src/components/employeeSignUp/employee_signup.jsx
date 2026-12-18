
import React from "react";
import { useForm } from "react-hook-form";
import "./empSign.css"
import teamLogo from "../../assets/green_logo.png"
import { useSubmitFormMutation } from "../../../redux/features/authSlice/empSignUpSlice.js";
import Loading from "../loader/loader";
import ErrorScreen from "../errorScreen/error_screen";

const EmployeeSignup = () => {

  const [submitForm, { isLoading, isSuccess, isError }] = useSubmitFormMutation();

     const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  
   if(isError){
    return <ErrorScreen/>
   }
   if(isLoading){
    return <Loading/>
   }

  return (
    <div className="min-h-screen bg-[#F6F8F6] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="w-15 h-15 bg-[#36592200] rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl font-bold"><img src={teamLogo} alt="logo" /></span>
          </div>

          <h1 className="text-2xl font-bold text-[#365922]">
            Employee Registration
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Create your employee account to get started.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(submitForm)} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
              {...register("name", {
                required:"Name should must be provided",
                minLength: {value:5, message:"Minimum character length is 5!"}
              })}
            />
            <p>{errors.name?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <select className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
            {...register("role", {
                required:"Role is required!"
            })}
            >
              <option value="employee">Employee</option>
            </select>
            <p>{errors.role?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Department
            </label>
            <input
              type="text"
              placeholder="e.g. Engineering, HR, Finance"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
              {...register("department", {
                required:"Department name is required!"
              })}
            />
            <p>{errors.department?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Designation
            </label>
            <input
              type="text"
              placeholder="e.g. Software Engineer"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
              {...register("designation", {
                required:"designation is required"
              })}
            />
            <p>{errors.designation?.message}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee Code
            </label>
            <input
              type="text"
              placeholder="Enter your employee code"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
              {...register("employeeCode", {
                required:"Employee code must be provided, ask your HR for Employee code!"
              })}
            />
            <p>{errors.employeeCode?.message}</p>
          </div>

          <button disabled={isLoading}
            type="submit"
            className="cursor-pointer w-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {isLoading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Employee Management System
        </p>

      </div>
    </div>
  );
};

export default EmployeeSignup;
