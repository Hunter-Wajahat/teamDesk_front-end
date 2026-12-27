
import React from "react";
import {
    UserRound,
    CalendarDays,
    Building2,
    BriefcaseBusiness,
    FileText,
    CheckCircle2,
    Clock3,
    MessageSquareText,
} from "lucide-react";
import { useLeaveStatusQuery } from "../../../redux/features/employeeGets/leaveStatus.js";
import Loading from "../loader/loader.jsx";
import ErrorScreen from "../errorScreen/error_screen.jsx";
import NoLeaveApplied from "./leaveNotApplied.jsx";

const LeaveStatus = () => {
    const { data, isError, isLoading } = useLeaveStatusQuery()


    if (isLoading) {
        return <Loading />
    }

    if (isError) {
        return <ErrorScreen />
    }

    if(data?.leave_status == false){
        return <NoLeaveApplied/>
    }
    return (
        <>
            {data.leaveStatus.map((leaveStatus) => (


                <div key={leaveStatus._id} className="w-full min-h-full bg-white px-5 py-8 sm:px-8 mt-10">

                    {/* Header */}
                    <div className="mb-8">
                        <p className="text-sm font-medium text-[#16A34A] mb-1">
                            Employee Dashboard
                        </p>
                        <h1 className="text-2xl font-bold text-[#365922]">
                            Leave Status
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Check your leave application and approval progress.
                        </p>
                    </div>

                    {/* Employee Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        <div className="bg-[#F6F8F6] rounded-xl p-4">
                            <div className="flex items-center gap-2 text-gray-500 mb-2">
                                <UserRound size={17} />
                                <span className="text-xs font-medium">Employee</span>
                            </div>
                            <p className="font-semibold text-[#365922]">{leaveStatus.name}</p>
                        </div>

                        <div className="bg-[#F6F8F6] rounded-xl p-4">
                            <div className="flex items-center gap-2 text-gray-500 mb-2">
                                <BriefcaseBusiness size={17} />
                                <span className="text-xs font-medium">Designation</span>
                            </div>
                            <p className="font-semibold text-[#365922]">{leaveStatus.designation}</p>
                        </div>

                        <div className="bg-[#F6F8F6] rounded-xl p-4">
                            <div className="flex items-center gap-2 text-gray-500 mb-2">
                                <Building2 size={17} />
                                <span className="text-xs font-medium">Department</span>
                            </div>
                            <p className="font-semibold text-[#365922]"> {leaveStatus.department} </p>
                        </div>
                    </div>

                    {/* Leave Details */}
                    <div className="border border-gray-200 rounded-xl p-5 mb-6">
                        <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
                            <h2 className="font-bold text-[#365922]">Leave Information</h2>
                            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-700">
                                In Progress
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Leave Type</p>
                                <p className="text-sm font-semibold text-gray-800"> {leaveStatus.leaveType} </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500 mb-1">Leave Date</p>
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                                    <CalendarDays size={16} className="text-[#16A34A]" />
                                    {leaveStatus.leaveDate?.from
                                        ? new Date(leaveStatus.leaveDate.from).toDateString().split(" ").join(", ")
                                        : "Not provided"}
                                </div>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Leave Days</p>
                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                                    <CalendarDays size={16} className="text-[#16A34A]" />
                                    {leaveStatus.leaveDate?.totalDays}
                                </div>
                            </div>


                            <div className="sm:col-span-2">
                                <p className="text-xs text-gray-500 mb-1">Reason</p>
                                <div className="flex items-start gap-2 text-sm text-gray-600 leading-6">
                                    <FileText size={16} className="text-[#16A34A] mt-1 shrink-0" />
                                    {leaveStatus.leaveReason}
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Approval Progress */}
                    <div className="mb-6">
                        <h2 className="font-bold text-[#365922] mb-4">
                            Approval Progress
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {/* HOD */}
                            <div className="border border-gray-200 rounded-xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-gray-800">HOD Approval</h3>
                                    {leaveStatus.hodApproved ?
                                        <span className="flex items-center gap-1.5 text-xs font-semibold text-green-700">
                                            <CheckCircle2 size={15} />
                                            Approved
                                        </span> : <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                                            <Clock3 size={15} />
                                            Pending
                                        </span>
                                    }
                                </div>

                                <div className="bg-[#F6F8F6] rounded-lg p-3">
                                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                                        <MessageSquareText size={15} />
                                        <span className="text-xs font-medium">Remarks</span>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                        {leaveStatus.hodRemarks ? leaveStatus?.hodRemarks : "No remarks!"}
                                    </p>
                                </div>
                            </div>

                            {/* HR */}
                            <div className="border border-gray-200 rounded-xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-gray-800">HR Approval</h3>
                                    {leaveStatus?.hrApproved ?
                                        <span className="flex items-center gap-1.5 text-xs font-semibold text-green-700">
                                            <CheckCircle2 size={15} />
                                            Approved
                                        </span> :
                                        <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                                            <Clock3 size={15} />
                                            Pending
                                        </span>
                                    }
                                </div>

                                <div className="bg-[#F6F8F6] rounded-lg p-3">
                                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                                        <MessageSquareText size={15} />
                                        <span className="text-xs font-medium">Remarks</span>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                       {leaveStatus.hrApproved ? leaveStatus.hrRemarks : "Your request is awaiting HR review."} 
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Final Notice */}
                    <div className="flex items-start gap-3 bg-[#F6F8F6] border border-[#365922]/10 rounded-xl p-4">
                        <Clock3 size={20} className="text-[#365922] shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-[#365922]">
                                {leaveStatus.hodApproved ?  "Awaiting Final Approval" : "Waiting for Approval"}
                                
                            </p>
                            <p className="text-sm text-gray-500 mt-1 leading-6">
                               {leaveStatus.hodApproved ? "Your request has been approved by the HOD and is currently waiting for HR approval." : "Waiting for HOD and HR approval."
                                } 
                            </p>
                        </div>
                    </div>

                </div>
            ))}
        </>
    );
};

export default LeaveStatus;
