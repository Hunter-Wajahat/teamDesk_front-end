import React from "react";
import { History, CalendarDays, Eye, X } from "lucide-react";
import { useLeaveHistoryQuery } from "../../../redux/features/employeeGets/leaveHistory.js";
import Loading from "../loader/loader.jsx";
import DateFormat from "../navBar/dateFromat.jsx";

const LeaveHistory = () => {
  const { data, isLoading, isError } = useLeaveHistoryQuery();
  const leaveHistory = data?.leaveHistory ?? [];

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <div className="w-full min-h-full bg-white p-4 sm:p-7">
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Unable to load leave history. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-full bg-white p-4 sm:p-7">
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[#365922]">
            <History size={20} />
            <span className="text-sm font-semibold">Employee Records</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Leave History</h2>
          <p className="mt-1 text-sm text-gray-500">
            Review your previous leave applications and their status.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-gray-100 bg-[#F6F8F6] px-4 py-3 sm:self-auto">
          <CalendarDays size={19} className="text-[#365922]" />
          <span className="text-sm font-medium text-gray-600">
            Total Records:{" "}
            <span className="font-bold text-[#365922]">{leaveHistory.length}</span>
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-[#F6F8F6]">
              <tr className="text-xs uppercase tracking-wide text-gray-500">
                <th className="px-3 py-4 font-semibold sm:px-5">Leave Type</th>
                <th className="px-3 py-4 font-semibold sm:px-5">Leave Date</th>
                <th className="px-3 py-4 font-semibold sm:px-5">Applied On</th>
                <th className="px-3 py-4 font-semibold sm:px-5">Status</th>
                <th className="px-3 py-4 text-right font-semibold sm:px-5">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {leaveHistory.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-gray-500">
                    No leave history yet!
                  </td>
                </tr>
              ) : (
                leaveHistory.map((leave, index) => {
                  const dialogTitleId = `leave-details-title-${leave?._id ?? index}`;

                  return (
                    <tr key={leave?._id ?? index} className="hover:bg-gray-50/70">
                      <td className="px-3 py-4 text-sm font-semibold text-gray-800 sm:px-5 sm:py-5">
                        {leave?.leaveType || "Not provided"}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 sm:px-5 sm:py-5">
                        <DateFormat date={leave?.leaveDate?.from} />
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 sm:px-5 sm:py-5">
                        <DateFormat date={leave?.createdAt} />
                      </td>
                      <td className="px-3 py-4 sm:px-5 sm:py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                            leave?.declined
                              ? "bg-red-50 text-red-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {leave?.declined ? "Declined" : "Approved"}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-right sm:px-5 sm:py-5">
                        <button
                          type="button"
                          onClick={(event) =>
                            event.currentTarget.nextElementSibling?.showModal()
                          }
                          aria-haspopup="dialog"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#365922] hover:text-[#16A34A]"
                        >
                          <Eye size={17} />
                          View
                        </button>

                        <dialog
                          aria-labelledby={dialogTitleId}
                          className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border-0 bg-white p-0 text-left text-gray-800 shadow-2xl backdrop:bg-black/40"
                        >
                          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7">
                            <div>
                              <p className="mb-1 text-xs font-semibold text-[#16A34A]">
                                Leave Management
                              </p>
                              <h2
                                id={dialogTitleId}
                                className="text-lg font-bold text-[#365922] sm:text-xl"
                              >
                                Leave Request Details
                              </h2>
                            </div>
                            <button
                              type="button"
                              onClick={(event) =>
                                event.currentTarget.closest("dialog")?.close()
                              }
                              aria-label="Close leave details"
                              className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
                            >
                              <X size={21} />
                            </button>
                          </div>

                          <div className="max-h-[calc(90vh-4.5rem)] overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                            <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Employee Name</dt>
                                <dd className="break-words text-sm font-semibold">{leave?.name || "Not provided"}</dd>
                              </div>

                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Leave Type</dt>
                                <dd className="break-words text-sm font-semibold">{leave?.leaveType || "Not provided"}</dd>
                              </div>
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Status</dt>
                                <dd className="text-sm font-semibold">{leave?.declined ? "Declined" : "Approved"}</dd>
                              </div>
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Designation</dt>
                                <dd className="break-words text-sm font-semibold">{leave?.designation || "Not provided"}</dd>
                              </div>
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Department</dt>
                                <dd className="break-words text-sm font-semibold">{leave?.department || "Not provided"}</dd>
                              </div>
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Leave Starts</dt>
                                <dd className="text-sm font-semibold"><DateFormat date={leave?.leaveDate?.from} /></dd>
                              </div>
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Leave Ends</dt>
                                <dd className="text-sm font-semibold"><DateFormat date={leave?.leaveDate?.to} /></dd>
                              </div>
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Total Days</dt>
                                <dd className="text-sm font-semibold">{leave?.leaveDate?.totalDays ?? "Not provided"}</dd>
                              </div>
                              <div>
                                <dt className="mb-1 text-xs text-gray-400">Applied On</dt>
                                <dd className="text-sm font-semibold"><DateFormat date={leave?.createdAt} /></dd>
                              </div>
                              <div className="sm:col-span-2">
                                <dt className="mb-1 text-xs text-gray-400">Address During Leave</dt>
                                <dd className="whitespace-pre-wrap break-words text-sm font-semibold">{leave?.address || "Not provided"}</dd>
                              </div>
                              <div className="sm:col-span-2">
                                <dt className="mb-1 text-xs text-gray-400">Reason</dt>
                                <dd className="whitespace-pre-wrap break-words text-sm font-semibold">{leave?.leaveReason || "Not provided"}</dd>
                              </div>
                              <div className="sm:col-span-2">
                                <dt className="mb-1 text-xs text-gray-400">HOD Remarks</dt>
                                <dd className="whitespace-pre-wrap break-words text-sm font-semibold">{leave?.hodRemarks || "No remarks"}</dd>
                              </div>
                              <div className="sm:col-span-2">
                                <dt className="mb-1 text-xs text-gray-400">HR Remarks</dt>
                                <dd className="whitespace-pre-wrap break-words text-sm font-semibold">{leave?.hrRemarks || "No remarks"}</dd>
                              </div>
                            </dl>
                          </div>
                        </dialog>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 text-xs text-gray-400">
        Your leave application records and approval decisions are listed here.
      </p>
    </div>
  );
};

export default LeaveHistory;
