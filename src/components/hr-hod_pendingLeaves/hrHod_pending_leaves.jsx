
import { useEffect, useRef, useState } from "react";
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
import { useForm } from "react-hook-form"


import { usePendingLeavesQuery } from "../../../redux/features/admin_actions/pendingLeaves.js";
import { usePostLeaveRemarksMutation } from "../../../redux/features/admin_actions/post_leave_remarks.js";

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
    const { data, isLoading, refetch } = usePendingLeavesQuery()

    const [postRemarks, { isLoading: isPosting, isError: isPostingError, data: remarksPostingData }] = usePostLeaveRemarksMutation()

    const dialogRef = useRef(null)
    const detailsDialogRef = useRef(null)
    const [selectedLeave, setSelectedLeave] = useState(null)
    const [detailsLeave, setDetailsLeave] = useState(null)
    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue
    } = useForm()

    const [leaveAction, setleaveAction] = useState()

    useEffect(() => {
        if (!selectedLeave && dialogRef.current?.open) {
            dialogRef.current.close()
        }
    }, [selectedLeave])

    const openDecisionDialog = (leave, action) => {
        setSelectedLeave(leave)
        setleaveAction(action)
        setValue("remarks", "")
        setValue("requestID", leave._id)
        setValue("approved", action === "approve")
        dialogRef.current?.showModal()
    }

    const openDetailsDialog = (leave) => {
        setDetailsLeave(leave)
        detailsDialogRef.current?.showModal()
    }

    const onSubmit = async (values) => {
        try {
            await postRemarks(values).unwrap()
            await refetch()
            setSelectedLeave(null)
            setleaveAction(null)
        } catch (error) {
            console.error("Failed to submit leave decision:", error)
        }
    }


    if (isLoading) {
        return <Loading />
    }

    if (remarksPostingData) {
        console.log(remarksPostingData)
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
                            <p className="text-lg font-bold text-[#365922] leading-5">{data.leavesData?.length}</p>
                            <p className="text-xs text-gray-500">Pending Request(s)</p>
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
                    {data.leavesData?.length === 0 ? (<div className="gap-4 items-center px-5 sm:px-6 py-5 border-b border-gray-100 text-center border ">No Pending Leaves</div>) : (data.leavesData?.map((leaves) => (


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

                                <button onClick={() => openDecisionDialog(leaves, "decline")}
                                    className=" cursor-pointer flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100">
                                    <X size={15} />
                                    Decline
                                </button>

                                <button
                                    onClick={() => openDecisionDialog(leaves, "approve")}
                                    className="cursor-pointer flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-green-700">
                                    <Check size={15} />
                                    Approve
                                </button>
                                <button
                                    onClick={() => openDetailsDialog(leaves)}
                                    className="cursor-pointer flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50"
                                >
                                    <Eye size={15} />
                                    Details
                                </button>
                            </div>
                        </div>

                    )))}


                    <dialog
                        ref={detailsDialogRef}
                        onClose={() => setDetailsLeave(null)}
                        aria-labelledby="leave-details-title"
                        className="m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border-0 bg-white p-0 text-gray-800 shadow-2xl backdrop:bg-black/40"
                    >
                        <div className="bg-white">

                            {/* Header */}
                            <div className="flex items-center justify-between px-5 sm:px-7 py-5 border-b border-gray-100">
                                <div>
                                    <p className="text-xs font-semibold text-[#16A34A] mb-1">
                                        Leave Management
                                    </p>
                                    <h2 id="leave-details-title" className="text-xl font-bold text-[#365922]">
                                        Leave Request Details
                                    </h2>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => detailsDialogRef.current?.close()}
                                    aria-label="Close leave details"
                                    className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
                                >
                                    <X size={21} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="px-5 sm:px-7 py-6 overflow-y-auto max-h-[65vh]">

                                {/* Employee Information */}
                                <h3 className="text-sm font-bold text-[#365922] mb-5">
                                    Employee Information
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-7">
                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">Employee Name</p>
                                        <p className="text-sm font-semibold text-gray-800">{detailsLeave?.name || "Not provided"}</p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">Designation</p>
                                        <p className="text-sm font-semibold text-gray-800">{detailsLeave?.designation || "Not provided"}</p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">Department</p>
                                        <p className="text-sm font-semibold text-gray-800">{detailsLeave?.department || "Not provided"}</p>
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 my-6" />

                                {/* Leave Information */}
                                <h3 className="text-sm font-bold text-[#365922] mb-5">
                                    Leave Information
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-7">
                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">Leave Type</p>
                                        <p className="text-sm font-semibold text-gray-800">{detailsLeave?.leaveType || "Not provided"}</p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">From</p>
                                        <p className="text-sm font-semibold text-gray-800">{formatLeaveDate(detailsLeave?.leaveDate?.from)}</p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">To</p>
                                        <p className="text-sm font-semibold text-gray-800">{formatLeaveDate(detailsLeave?.leaveDate?.to)}</p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">Leave Duration</p>
                                        <p className="text-sm font-semibold text-gray-800">
                                            {detailsLeave?.leaveDate?.totalDays ?? "Not provided"}
                                            {detailsLeave?.leaveDate?.totalDays != null ? " day(s)" : ""}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 my-6" />

                                {/* Additional Details */}
                                <div className="space-y-5">
                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">Address During Leave</p>
                                        <div className="bg-[#F6F8F6] rounded-lg p-4">
                                            <p className="text-sm text-gray-700 leading-6">{detailsLeave?.address || "Not provided"}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400 mb-2">Reason for Leave</p>
                                        <div className="bg-[#F6F8F6] rounded-lg p-4">
                                            <p className="text-sm text-gray-700 leading-6">{detailsLeave?.leaveReason || "Not provided"}</p>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            {/* Footer */}
                            <div className="flex justify-end px-5 sm:px-7 py-4 border-t border-gray-100 bg-gray-50">
                                <button
                                    type="button"
                                    onClick={() => detailsDialogRef.current?.close()}
                                    className="cursor-pointer  px-6 py-2.5 rounded-lg bg-[#e30000] text-white text-sm font-semibold hover:bg-[#9f0000]"
                                >
                                    Close
                                </button>
                            </div>

                        </div>
                    </dialog>


                </div>





                <dialog
                    ref={dialogRef}
                    className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border-0 bg-white p-0 text-gray-800 shadow-2xl backdrop:bg-black/40"
                >
                    {isPosting ? (
                        <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5">
                            POSTING...
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5">
                                <div>
                                    <h2 className="text-lg font-bold text-[#365922]">
                                        {leaveAction === "approve" ? "Approve leave request" : "Decline leave request"}
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500">
                                        add a remark before submitting this decision.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedLeave(null)}
                                    aria-label="Close"
                                    className="ml-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="px-6 py-5">
                                <label htmlFor="approval-remarks" className="mb-2 block text-sm font-semibold text-gray-700">
                                    Remarks
                                </label>
                                <textarea
                                    {...register("remarks", {
                                        required: "Please Give Remarks!"
                                    })}
                                    id="approval-remarks"
                                    rows="4"
                                    placeholder="Write a message for the employee..."
                                    className="w-full resize-none rounded-lg border border-gray-200 px-3.5 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/10"
                                />
                                <p>{errors.remarks?.message}</p>
                                {isPostingError && <p role="alert">Could not submit this leave decision. Please try again.</p>}
                            </div>

                            <input type="hidden" {...register("requestID")} />
                            <input type="hidden" {...register("approved")} />

                            <div className="flex justify-end gap-3 border-t border-gray-100 bg-[#F6F8F6] px-6 py-4">
                                <button
                                    onClick={() => {
                                        setleaveAction(null)
                                        setSelectedLeave(null)
                                    }}
                                    type="button"
                                    className="cursor-pointer rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className={leaveAction === "approve" ? "flex cursor-pointer items-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700" : "flex cursor-pointer items-center gap-2 rounded-lg bg-[#df1313] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#ed1717]"}
                                >
                                    <Check size={16} />
                                    {leaveAction === "approve" ? "Approve request" : "Decline request"}
                                </button>
                            </div>
                        </form>
                    )}
                </dialog>

                {/* Footer */}
                <p className="text-xs text-gray-400 mt-4 text-right">



                </p>

            </div>
        </>
    );
};

export default PendingLeaves;
