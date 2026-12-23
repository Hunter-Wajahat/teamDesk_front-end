
import React from "react";
import {
    Search,
    CalendarDays,
    Building2,
    UserRound,
    Eye,
    Check,
    X,
    SlidersHorizontal,
    Clock3,
} from "lucide-react";

import { usePendingLeavesQuery } from "../../../redux/features/admin_actions/pendingLeaves.js";
import Loading from "../loader/loader.jsx";

const formatLeaveDate = (value) => {
    if (!value) {
        return "Not provided";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? "Not provided"
        : date.toDateString().split(" ").join(", ");
};

const PendingLeaves = () => {
    const { data, isError, isLoading, isSuccess } = usePendingLeavesQuery()

    if (isLoading) {
        return <Loading />
    }
    if (isSuccess) {
        console.log(data)
    }

    return (
        <>

            <div className="w-full min-h-full bg-white px-4 py-7 sm:px-7 lg:px-10 pt-10">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
                    <div>
                        <p className="text-sm font-medium text-[#16A34A] mb-1">
                            Leave Management
                        </p>
                        <h1 className="text-2xl font-bold text-[#365922]">
                            Pending Leave Requests
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Review and manage employee leave applications.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-[#F6F8F6] border border-gray-200 rounded-xl px-4 py-3 w-fit">
                        <Clock3 size={20} className="text-amber-600" />
                        <div>
                            <p className="text-lg font-bold text-[#365922] leading-5">04</p>
                            <p className="text-xs text-gray-500">Pending Requests</p>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                    <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-3 flex-1">
                        <Search size={19} className="text-gray-400 shrink-0" />
                        <input
                            type="text"
                            placeholder="Search employee by name..."
                            className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                        />
                    </div>

                    <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-[#F6F8F6]">
                        <SlidersHorizontal size={17} />
                        Filters
                    </button>
                </div>

                {/* Requests List */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">

                    {/* List Header */}
                    <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 bg-[#F6F8F6] border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        <div className="col-span-4">Employee</div>
                        <div className="col-span-3">Leave Details</div>
                        <div className="col-span-2">Status</div>
                        <div className="col-span-3 text-right">Actions</div>
                    </div>

                    {/* Request 1 */}
                    {data.leavesData?.map((leaves) => (
                        <div key={leaves._id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center px-5 sm:px-6 py-5 border-b border-gray-100 hover:bg-[#F6F8F6]/60 transition-colors">

                            <div className="lg:col-span-4 flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                    <UserRound size={21} className="text-[#365922]" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-800">{leaves.name}</h3>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                        <Building2 size={13} />
                                        {leaves.department}
                                    </p>
                                </div>
                            </div>                                                                                                                                                                                                                                  

                            <div className="lg:col-span-3">
                                <p className="text-sm font-semibold text-gray-700">{leaves.leaveType}</p>
                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                    <CalendarDays size={13} />
                                    {formatLeaveDate(leaves.leaveDate?.from)}
                                </p>
                            </div>

                            <div className="lg:col-span-2">
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full">
                                    <Clock3 size={13} />
                                    Pending
                                </span>
                            </div>

                            <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">

                                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100">
                                    <X size={15} />
                                    Decline
                                </button>
                                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-green-700">
                                    <Check size={15} />
                                    Approve
                                </button>
                                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50">
                                    <Eye size={15} />
                                    Details
                                </button>
                            </div>
                        </div>

                    ))}



                </div>

                {/* Footer */}
                <p className="text-xs text-gray-400 mt-4 text-right">
                    Showing 3 sample leave requests
                </p>

            </div>
        </>
    );
};

export default PendingLeaves;
