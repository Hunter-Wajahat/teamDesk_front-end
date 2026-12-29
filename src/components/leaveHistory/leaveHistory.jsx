
import React from "react";
import { History, CalendarDays, Eye } from "lucide-react";

const LeaveHistory = () => {
  return (
    <div className="w-full min-h-full bg-white p-5 sm:p-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
        <div>
          <div className="flex items-center gap-2 text-[#365922] mb-2">
            <History size={20} />
            <span className="text-sm font-semibold">Employee Records</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            Leave History
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Review your previous leave applications and their status.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#F6F8F6] border border-gray-100 rounded-lg px-4 py-3">
          <CalendarDays size={19} className="text-[#365922]" />
          <span className="text-sm font-medium text-gray-600">
            Total Records: <span className="font-bold text-[#365922]">03</span>
          </span>
        </div>
      </div>

      {/* History Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#F6F8F6]">
              <tr className="text-xs uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4 font-semibold">Leave Type</th>
                <th className="px-5 py-4 font-semibold">Leave Date</th>
                <th className="px-5 py-4 font-semibold">Applied On</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold text-right">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50/70">
                <td className="px-5 py-5">
                  <p className="font-semibold text-gray-800">Casual Leave</p>
                  <p className="text-xs text-gray-400 mt-1">Personal work</p>
                </td>
                <td className="px-5 py-5 text-sm text-gray-600">
                  12 Dec, 2026
                </td>
                <td className="px-5 py-5 text-sm text-gray-600">
                  08 Dec, 2026
                </td>
                <td className="px-5 py-5">
                  <span className="inline-flex px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                    Approved
                  </span>
                </td>
                <td className="px-5 py-5 text-right">
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#365922] hover:text-[#16A34A]">
                    <Eye size={17} />
                    View
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-gray-50/70">
                <td className="px-5 py-5">
                  <p className="font-semibold text-gray-800">Sick Leave</p>
                  <p className="text-xs text-gray-400 mt-1">Medical reasons</p>
                </td>
                <td className="px-5 py-5 text-sm text-gray-600">
                  05 Nov, 2026
                </td>
                <td className="px-5 py-5 text-sm text-gray-600">
                  04 Nov, 2026
                </td>
                <td className="px-5 py-5">
                  <span className="inline-flex px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
                    Declined
                  </span>
                </td>
                <td className="px-5 py-5 text-right">
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#365922] hover:text-[#16A34A]">
                    <Eye size={17} />
                    View
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-gray-50/70">
                <td className="px-5 py-5">
                  <p className="font-semibold text-gray-800">Annual Leave</p>
                  <p className="text-xs text-gray-400 mt-1">Family event</p>
                </td>
                <td className="px-5 py-5 text-sm text-gray-600">
                  30 Dec, 2026
                </td>
                <td className="px-5 py-5 text-sm text-gray-600">
                  26 Dec, 2026
                </td>
                <td className="px-5 py-5">
                  <span className="inline-flex px-3 py-1.5 rounded-full bg-yellow-50 text-yellow-700 text-xs font-semibold">
                    Pending
                  </span>
                </td>
                <td className="px-5 py-5 text-right">
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#365922] hover:text-[#16A34A]">
                    <Eye size={17} />
                    View
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-xs text-gray-400 mt-4">
        Your leave application records and approval decisions are listed here.
      </p>
    </div>
  );
};

export default LeaveHistory;
