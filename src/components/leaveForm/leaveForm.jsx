
import React from "react";
import { CalendarDays, Send, ClipboardList } from "lucide-react";
import { useForm } from "react-hook-form";
import { useLeaveFormMutation } from "../../../redux/features/postLeave/postLeave.js";
import Loading from "../loader/loader";
import ErrorScreen from "../errorScreen/error_screen.jsx";
import LeaveConflict from "../confilct409/leaveExist409.jsx";
import LeavePending from "../coolDown/coolDown.jsx";

const LeaveRequest = () => {
    const [LeaveForm, { isLoading, isSuccess, isError, data, error }] = useLeaveFormMutation()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const leaveDateL = localStorage.getItem("exLeave")
    const currentDate = new Date()
    const leaveOrigin = new Date(leaveDateL)
    const localJsonData = localStorage.getItem("bioData")

    const localData = JSON.parse(localJsonData)



    if (isLoading) {
        return <Loading />
    }
    if (data?.status == 409) {
        return <LeaveConflict />
    }
    if (error?.status == 409) {
        return <LeaveConflict />
    }
    if (isError) {
        return <ErrorScreen />
    }

    if (currentDate < leaveOrigin) {
        return <LeavePending />
    }


    return (
        <div className="w-full min-h-full bg-white px-5 py-8 sm:px-8 lg:px-12 mt-20">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-gray-200 pb-6">

                <div>
                    <div className="flex items-center gap-2 text-[#16A34A] text-sm font-semibold mb-2">
                        <ClipboardList size={18} />
                        Employee Services
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-[#365922]">
                        Request Leave
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        Fill in the details below to submit your leave application.
                    </p>
                </div>

                <div className="hidden sm:flex items-center justify-center w-14 h-14 rounded-xl bg-[#F6F8F6] text-[#365922]">
                    <CalendarDays size={28} />
                </div>

            </div>

            {/* Form */}
            <form
                className="w-full"
                onSubmit={handleSubmit(LeaveForm)}
            >

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name
                        </label>
                        <input

                            value={localData?.name}
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition"
                            {...register("name", {
                                required: "Enter your correct name!"
                            })}
                            
                        />
                        <p>{errors.message?.name}</p>
                    </div>

                    {/* Leave Type */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Leave Type
                        </label>
                        <select
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition text-gray-600"
                            {...register("leaveType", {
                                required: "please select a leave type!"
                            })}

                        >
                            <option value="">Select leave type</option>
                            <option value="casual">Casual Leave</option>
                            <option value="sick">Sick Leave</option>
                            <option value="annual">Annual Leave</option>
                            <option value="emergency">Emergency Leave</option>
                            <option value="unpaid">Unpaid Leave</option>
                        </select>
                        <p>{errors.message?.leaveType}</p>
                    </div>

                    {/* Designation */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Designation
                        </label>
                        <input
                            value={localData?.designation}
                            type="text"
                            placeholder="Enter your designation"
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition"
                            {...register("designation", {
                                required: "Please enter your designation!"
                            })}
                            
                        />
                        <p>{errors.message?.designation}</p>
                    </div>

                    {/* Department */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Department
                        </label>
                        <input
                            value={localData?.department}
                            type="text"
                            placeholder="Enter your department"
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition"
                            {...register("department", {
                                required: "Please enter your department!"
                            })}
                            
                        />
                        <p>{errors.message?.department}</p>
                    </div>

                    {/* Leave Date */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Leave Date
                        </label>
                        <input
                            type="date"
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition text-gray-600"
                            {...register("leaveDate", {
                                required: "Enter your leave date!"
                            })}
                        />
                        <p>{errors.message?.leaveDate}</p>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Leave End Date
                        </label>
                        <input
                            type="date"
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition text-gray-600"
                            {...register("leaveEndDate", {
                                required: "Enter the ending date of your leave!"
                            })}
                        />
                        <p>{errors.message?.leaveEndDate}</p>
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Address
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your address during leave..."
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition"
                            {...register("address", {
                                required: "Enter you address!"
                            })}
                        />
                        <p>{errors.message?.address}</p>
                    </div>

                    {/* Leave Reason */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Reason for Leave
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Explain the reason for your leave..."
                            className="w-full px-4 py-3 bg-[#F6F8F6] border border-gray-200 rounded-lg outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-green-100 transition resize-none"
                            {...register("leaveReason", {
                                required: "Please explain the reason of your leave!"
                            })}
                        />
                        <p>{errors.message?.reason}</p>
                    </div>

                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">

                    <p className="text-xs text-gray-400">
                        Please ensure all information is correct before submitting.
                    </p>

                    <button
                        type="submit"
                        className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-[#365922] hover:bg-[#16A34A] text-white font-semibold rounded-lg transition-colors"
                    >
                        <Send size={17} />
                        Submit Leave Request
                    </button>

                </div>

            </form>

        </div>
    );
};

export default LeaveRequest;
