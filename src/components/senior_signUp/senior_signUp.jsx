
import React from "react";
import teamLogo from "../../assets/green_logo.png"
import { useSeniorSubmitFormMutation } from "../../../redux/features/authSlice/seniorSignUpSlice";
import { useForm } from "react-hook-form";
import Loading from "../loader/loader";
import ErrorScreen from "../errorScreen/error_screen";


const SeniorSignup = () => {

    const [SeniorSubmitForm, { isLoading, isSuccess, isError }] = useSeniorSubmitFormMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    if (isLoading) {
        return <Loading />
    }

    if (isError) {
        return <ErrorScreen />
    }


    return (
        <div className="min-h-screen bg-[#F6F8F6] flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">

                {/* Header */}
                <div className="mb-8 text-center">
                    <div className="w-15 h-15 bg-[#365922] rounded-xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-xl font-bold"><img src={teamLogo} alt="LOGO" /></span>
                    </div>

                    <h1 className="text-2xl font-bold text-[#365922]">
                        Senior Registration
                    </h1>

                    <p className="text-sm text-gray-500 mt-2">
                        Register as an HR or HOD to manage your team.
                    </p>
                </div>

                {/* Form */}
                <form className="space-y-5"
                onSubmit={handleSubmit(SeniorSubmitForm)}
                >

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
                            {...register("name", {
                                required: "Name must be provided!",
                                minLength: { value: 5, message: "Minimum character length is 5!" }

                            })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Role
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your role"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
                            {...register("role", {
                                required: "Role must be provided!"
                            })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Department
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your department"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
                            {...register("department", {
                                required: "Department must be provided!"
                            })}
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="admin"
                            className="w-5 h-5 accent-[#16A34A] cursor-pointer rounded"
                            {...register("admin", {
                                required:"If you wish to access admin features, make sure you check this box!"
                            })}
                        />

                        <label
                            htmlFor="admin"
                            className="text-sm font-medium text-gray-700 cursor-pointer"
                        >
                            Register as Admin
                        </label>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Signature Type
                        </label>
                        <select
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
                            {...register("signatureType", {
                                required:"please select your signature type!"
                            })}
                        >
                            <option value="">Select signature type</option>
                            <option value="HOD">HOD</option>
                            <option value="HR">HR</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Admin Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter admin password"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100"
                            {...register("adminPass", {
                                required:"Please enter admin password!"
                            })}
                        />
                    </div>

                    <button
                        type="submit"
                        className="cursor-pointer w-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                        Create Senior Account
                    </button>

                </form>

                <p className="text-center text-xs text-gray-400 mt-6">
                    TeamDesk Employee Management System
                </p>

            </div>
        </div>
    );
};

export default SeniorSignup;
