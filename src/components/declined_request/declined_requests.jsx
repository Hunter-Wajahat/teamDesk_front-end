
import React, { useState, useEffect } from "react";
import {
    UserRound,
    Building2,
    BriefcaseBusiness,
    ClipboardList,
    MapPin,
    FileText,
    MessageSquareText,
    XCircle,
    CheckCircle2,
} from "lucide-react";
import { useDeclinedLeavesQuery } from "../../../redux/features/admin_actions/delcinedLeaves.js";
import Loading from "../loader/loader.jsx";
import ErrorScreen from "../errorScreen/error_screen.jsx";
import SimpleLoading from "../loader/simpleLoader.jsx";


const DeclinedLeaves = () => {
    const [DeclinedLeavesData, setDeclinedLeavesData] = useState([])

    const { data, isLoading, isError } = useDeclinedLeavesQuery(DeclinedLeavesData)

    useEffect(() => {
        setDeclinedLeavesData(data)
    }, [data])

    if (isLoading) {
        return <Loading />
    }
    if (isError) {
        return <ErrorScreen />
    }


    return (
        <div className="w-full min-h-full bg-white px-4 py-8 sm:px-7 lg:px-10">
            {console.log(DeclinedLeavesData)}
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9">
                <div>
                    <p className="text-sm font-medium text-[#DC2626] mb-1">
                        Leave Management
                    </p>
                    <h1 className="text-2xl font-bold text-[#365922]">
                        Declined Leave Requests
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Review declined employee leave applications and remarks.
                    </p>
                </div>

                <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-xl px-4 py-3 w-fit">
                    <XCircle size={22} className="text-red-600" />
                    <div>
                        <p className="text-lg font-bold text-red-700 leading-5">{DeclinedLeavesData?.leavesData?.length}</p>
                        <p className="text-xs text-red-600"> {DeclinedLeavesData?.leavesData?.length <= 1 ? "Declined Request" : "Declined Requests"} </p>
                    </div>
                </div>
            </div>

            {/* Declined Request 1 */}
            {isLoading ? <SimpleLoading /> : DeclinedLeavesData?.leavesData?.length === 0 ? (<div className="gap-4 items-center px-5 sm:px-6 py-5 border-b border-gray-100 text-center border ">No Approved Leave(s)</div>) : (DeclinedLeavesData?.leavesData?.map((leaveData) => (


                <div className="border border-gray-200 rounded-xl p-5 sm:p-6 mb-6">

                    {/* Employee Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                                <UserRound size={21} className="text-red-600" />
                            </div>
                            <div>
                                <h2 className="font-bold text-gray-800">{leaveData?.name}</h2>
                                <p className="text-xs text-gray-500 mt-1">
                                    {leaveData?.department}
                                </p>
                            </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 text-xs font-semibold px-3 py-2 rounded-full w-fit">
                            <XCircle size={14} />
                            Declined
                        </span>
                    </div>

                    {/* Employee & Leave Information */}
                    <div className="py-6">
                        <h3 className="text-sm font-bold text-[#365922] mb-5">
                            Employee & Leave Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">

                            <div>
                                <div className="flex items-center gap-2 text-gray-400 mb-2">
                                    <UserRound size={16} />
                                    <span className="text-xs font-medium">Employee Name</span>
                                </div>
                                <p className="text-sm font-semibold text-gray-700">
                                    {leaveData?.name}
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-gray-400 mb-2">
                                    <Building2 size={16} />
                                    <span className="text-xs font-medium">Department</span>
                                </div>
                                <p className="text-sm font-semibold text-gray-700">
                                    {leaveData?.department}
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-gray-400 mb-2">
                                    <BriefcaseBusiness size={16} />
                                    <span className="text-xs font-medium">Designation</span>
                                </div>
                                <p className="text-sm font-semibold text-gray-700">
                                    {leaveData?.designation}
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-gray-400 mb-2">
                                    <ClipboardList size={16} />
                                    <span className="text-xs font-medium">Leave Type</span>
                                </div>
                                <p className="text-sm font-semibold text-gray-700">
                                    {leaveData?.leaveType}
                                </p>
                            </div>

                            <div className="sm:col-span-2 lg:col-span-3">
                                <div className="flex items-center gap-2 text-gray-400 mb-2">
                                    <MapPin size={16} />
                                    <span className="text-xs font-medium">Address During Leave</span>
                                </div>
                                <p className="text-sm text-gray-700">
                                    {leaveData?.address}
                                </p>
                            </div>

                            <div className="sm:col-span-2 lg:col-span-3">
                                <div className="flex items-center gap-2 text-gray-400 mb-2">
                                    <FileText size={16} />
                                    <span className="text-xs font-medium">Reason for Leave</span>
                                </div>
                                <p className="text-sm text-gray-600 leading-6">
                                    {leaveData?.leaveReason}
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Approval Remarks */}
                    <div className="pt-5 border-t border-gray-100">
                        <h3 className="text-sm font-bold text-[#365922] mb-4">
                            Review Remarks
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {/* HOD Remarks */}
                            <div className="bg-[#F6F8F6] rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2 text-[#365922]">
                                        <MessageSquareText size={16} />
                                        <span className="text-xs font-semibold">HOD Remarks</span>
                                    </div>
                                    {leaveData?.hodApproved ? <CheckCircle2 size={16} className="text-[#365922] shrink-0" /> : <XCircle size={16} className="text-[#c10007] shrink-0" />}
                                </div>
                                <p className="text-sm text-gray-600 leading-6">
                                    {leaveData?.hodRemarks}
                                </p>
                            </div>

                            {/* HR Remarks */}
                            <div className="bg-[#F6F8F6] rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2 text-[#365922] mb-2">
                                        <MessageSquareText size={16} />
                                        <span className="text-xs font-semibold">HR Remarks</span>
                                    </div>
                                    {leaveData?.hrApproved ? <CheckCircle2 size={16} className="text-[#365922] shrink-0" /> : <XCircle size={16} className="text-[#c10007] shrink-0" />}
                                </div>
                                <p className="text-sm text-gray-600 leading-6">
                                    {leaveData?.hrRemarks ? leaveData?.hrRemarks : "This leave has not Reached to HR!"}
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            )))}



            {/* Footer */}
            <p className="text-xs text-gray-400 text-right mt-5">

            </p>

        </div>
    );
};

export default DeclinedLeaves;
