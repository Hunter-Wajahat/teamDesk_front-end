
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
    UserRound,
    Building2,
    CalendarDays,
    ClipboardList,
    MapPin,
    FileText,
    MessageSquareText,
    CheckCircle2,
} from "lucide-react";

import { useApprovedLeavesQuery } from "../../../redux/features/admin_actions/approvedLeaves.js";
import Loading from "../loader/loader.jsx";
import ErrorScreen from "../errorScreen/error_screen.jsx";
import SimpleLoading from "../loader/simpleLoader.jsx";

const ApprovedLeaves = () => {
    const [filterData, setfilterData] = useState()
    const { data, isLoading, isError } = useApprovedLeavesQuery(filterData)
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

    const [approvedLeavesData, setapprovedLeavesData] = useState([])
    

        useEffect(() => {
            setapprovedLeavesData(data?.leavesData)
        }, [data])
        



    if (isLoading) {
        return <Loading />
    }

    if (isError) {
        return <ErrorScreen />
    }





    return (
        <>
        
        {/* {approvedLeavesData.map(()=>( */ }

        
        <div className="w-full min-h-full  bg-white px-4 py-8 sm:px-7 lg:px-10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9">
                <div>
                    <p className="text-sm font-medium text-[#16A34A] mb-1">
                        Leave Management
                    </p>
                    <h1 className="text-2xl font-bold text-[#365922]">
                        Approved Leaves
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        View employee leave records and approval remarks.
                    </p>
                </div>

                <div className="flex items-center gap-3 bg-[#F6F8F6] border border-gray-200 rounded-xl px-4 py-3 w-fit">
                    <CheckCircle2 size={22} className="text-[#16A34A]" />
                    <div>
                        <p className="text-lg font-bold text-[#365922] leading-5">{approvedLeavesData?.length}</p>
                        <p className="text-xs text-gray-500">Approved Leaves</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <form onSubmit={handleSubmit((data)=> setfilterData(data) )} className="flex w-full  justify-between items-center mb-2 border border-gray-300 p-2 rounded-2xl">
                <label className="block">
                    <span className="w-[100px] text-xs font-medium text-gray-500 mb-2">Employee name</span>
                    <input
                    {...register("employee", {
                        required: "Please enter search query!"
                    })}
                        list="approved-employee-names"
                        placeholder="Select employee"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-[#16A34A]"
                    />
                    <datalist id="approved-employee-names">
                        <option value="Ahmed Khan" />
                        <option value="Usman Ali" />
                    </datalist>
                    <p className="text-red">{errors.employee?.message}</p>
                </label>

                <label className="block">
                    <span className="w-[100px] text-xs font-medium text-gray-500 mb-2">Department</span>
                    <input
                        {...register("department", {
                            required: "Please enter search query"
                        })}
                        list="approved-departments"
                        placeholder="Select department"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-[#16A34A]"
                    />
                    <datalist id="approved-departments">
                        <option value="IT Department" />
                        <option value="Finance Department" />
                    </datalist>
                    <p className="text-red">{errors.department?.message}</p>
                </label>

                <button
                    type="submit"
                    className="w-[100px] h-[50px] cursor-pointer rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >

                    Filter
                </button>
            </form>

            {/* Approved Leave Card 1 */}
            {isLoading ? <SimpleLoading/> : approvedLeavesData?.length === 0 ? (<div className="gap-4 items-center px-5 sm:px-6 py-5 border-b border-gray-100 text-center border ">No Approved Leave(s)</div>) : (approvedLeavesData?.map((leave_data)=>(

            
            <div key={leave_data._id} className="border border-gray-200 rounded-xl p-5 sm:p-6 mb-6">

                {/* Employee Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                            <UserRound size={21} className="text-[#365922]" />
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-800">{leave_data?.name}</h2>
                            <p className="text-xs text-gray-500 mt-1">
                                {leave_data?.department}
                            </p>
                        </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold px-3 py-2 rounded-full w-fit">
                        <CheckCircle2 size={14} />
                        Approved
                    </span>
                </div>

                {/* Leave Information */}
                <div className="py-6">
                    <h3 className="text-sm font-bold text-[#365922] mb-5">
                        Leave Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">

                        <div>
                            <div className="flex items-center gap-2 text-gray-400 mb-2">
                                <ClipboardList size={16} />
                                <span className="text-xs font-medium">Leave Type</span>
                            </div>
                            <p className="text-sm font-semibold text-gray-700">
                                {leave_data?.leaveType}
                            </p>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 text-gray-400 mb-2">
                                <CalendarDays size={16} />
                                <span className="text-xs font-medium">Leave Date</span>
                            </div>
                            <p className="text-sm font-semibold text-gray-700">
                                25 December 2026
                            </p>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 text-gray-400 mb-2">
                                <Building2 size={16} />
                                <span className="text-xs font-medium">Department</span>
                            </div>
                            <p className="text-sm font-semibold text-gray-700">
                                {leave_data?.department}
                            </p>
                        </div>

                        <div className="sm:col-span-2 lg:col-span-3">
                            <div className="flex items-center gap-2 text-gray-400 mb-2">
                                <MapPin size={16} />
                                <span className="text-xs font-medium">Address During Leave</span>
                            </div>
                            <p className="text-sm text-gray-700">
                                {leave_data?.address}
                            </p>
                        </div>

                        <div className="sm:col-span-2 lg:col-span-3">
                            <div className="flex items-center gap-2 text-gray-400 mb-2">
                                <FileText size={16} />
                                <span className="text-xs font-medium">Reason for Leave</span>
                            </div>
                            <p className="text-sm text-gray-600 leading-6">
                                {leave_data?.leaveReason}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Approval Remarks */}
                <div className="pt-5 border-t border-gray-100">
                    <h3 className="text-sm font-bold text-[#365922] mb-4">
                        Approval Remarks
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="bg-[#F6F8F6] rounded-lg p-4">
                            <div className="flex items-center gap-2 text-[#365922] mb-2">
                                <MessageSquareText size={16} />
                                <span className="text-xs font-semibold">HOD Remarks</span>
                            </div>
                            <p className="text-sm text-gray-600 leading-6">
                                {leave_data?.hodRemarks}
                            </p>
                        </div>

                        <div className="bg-[#F6F8F6] rounded-lg p-4">
                            <div className="flex items-center gap-2 text-[#365922] mb-2">
                                <MessageSquareText size={16} />
                                <span className="text-xs font-semibold">HR Remarks</span>
                            </div>
                            <p className="text-sm text-gray-600 leading-6">
                                {leave_data?.hrRemarks}
                            </p>
                        </div>

                    </div>
                </div>

            </div>
            )))}



            <p className="text-xs text-gray-400 text-right mt-5">
                Showing 2 sample approved leave records
            </p>

        </div>

        {/* ))} */}
        </>
    );
};

export default ApprovedLeaves;
