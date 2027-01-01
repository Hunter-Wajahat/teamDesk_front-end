
import React from "react";
import {
  UserRound,
  Building2,
  BriefcaseBusiness,
  History,
  CalendarDays,
  Eye,
  X,
  Clock3,
  MapPin,
  FileText,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

const EmployeeLeaveHistory = () => {
  return (
    <div className="w-full min-h-full bg-white p-5 sm:p-7">

      {/* Employee Information */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-[#365922] mb-2">
          <UserRound size={20} />
          <span className="text-sm font-semibold">Employee Profile</span>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Employee Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-[#F6F8F6] border border-gray-100">
            <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center">
              <UserRound size={21} className="text-[#365922]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Full Name</p>
              <p className="text-sm font-semibold text-gray-800">Ahmed Raza</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-[#F6F8F6] border border-gray-100">
            <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center">
              <Building2 size={21} className="text-[#365922]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Department</p>
              <p className="text-sm font-semibold text-gray-800">IT Department</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-[#F6F8F6] border border-gray-100">
            <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center">
              <BriefcaseBusiness size={21} className="text-[#365922]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Designation</p>
              <p className="text-sm font-semibold text-gray-800">Software Developer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Leave History */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <History size={20} className="text-[#365922]" />
              <h3 className="text-lg font-bold text-gray-800">
                Leave History
              </h3>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Previous leave applications and their approval details.
            </p>
          </div>

          <span className="w-fit px-3 py-2 rounded-lg bg-[#F6F8F6] text-sm font-semibold text-[#365922]">
            03 Records
          </span>
        </div>

        {/* History Rows */}
        <div className="border border-gray-200 rounded-xl overflow-hidden">

          {/* Row 1 */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 border-b border-gray-100 hover:bg-gray-50/70 transition-colors">
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Leave Type</p>
                <p className="text-sm font-semibold text-gray-800">Casual Leave</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Leave Date</p>
                <p className="text-sm text-gray-600">12 Dec, 2026</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Duration</p>
                <p className="text-sm text-gray-600">2 Days</p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-4">
              <span className="px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                Approved
              </span>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#365922] hover:text-[#16A34A]">
                <Eye size={17} />
                View Details
              </button>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 border-b border-gray-100 hover:bg-gray-50/70 transition-colors">
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Leave Type</p>
                <p className="text-sm font-semibold text-gray-800">Sick Leave</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Leave Date</p>
                <p className="text-sm text-gray-600">05 Nov, 2026</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Duration</p>
                <p className="text-sm text-gray-600">1 Day</p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-4">
              <span className="px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
                Declined
              </span>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#365922] hover:text-[#16A34A]">
                <Eye size={17} />
                View Details
              </button>
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 hover:bg-gray-50/70 transition-colors">
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Leave Type</p>
                <p className="text-sm font-semibold text-gray-800">Annual Leave</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Leave Date</p>
                <p className="text-sm text-gray-600">30 Dec, 2026</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Duration</p>
                <p className="text-sm text-gray-600">3 Days</p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-4">
              <span className="px-3 py-1.5 rounded-full bg-yellow-50 text-yellow-700 text-xs font-semibold">
                Pending
              </span>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#365922] hover:text-[#16A34A]">
                <Eye size={17} />
                View Details
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Leave Details Dialog */}
      <dialog
        
        className="fixed top-20 inset-0 m-auto w-[calc(100%-2rem)] max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl p-0 backdrop:bg-black/40 shadow-2xl"
      >
        <div className="bg-white">

          {/* Dialog Header */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-gray-100">
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                Leave Details
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Complete information about this application
              </p>
            </div>

            <button className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200">
              <X size={19} />
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-6">

            {/* Employee */}
            <div>
              <h4 className="text-sm font-bold text-[#365922] mb-3">
                Employee Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Employee Name</p>
                  <p className="text-sm font-semibold text-gray-700">Ahmed Raza</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Department</p>
                  <p className="text-sm font-semibold text-gray-700">IT Department</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Designation</p>
                  <p className="text-sm font-semibold text-gray-700">Software Developer</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100"></div>

            {/* Leave Information */}
            <div>
              <h4 className="text-sm font-bold text-[#365922] mb-3">
                Leave Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Leave Type</p>
                  <p className="text-sm font-semibold text-gray-700">Casual Leave</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Leave Date</p>
                  <p className="text-sm font-semibold text-gray-700">12 Dec, 2026</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Duration</p>
                  <p className="text-sm font-semibold text-gray-700">2 Days</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Status</p>
                  <span className="inline-flex px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                    Approved
                  </span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={16} className="text-[#365922]" />
                <p className="text-xs font-semibold text-gray-500">Leave Address</p>
              </div>
              <p className="text-sm text-gray-700 leading-6">
                House 24, Model Town, Lahore.
              </p>
            </div>

            {/* Reason */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText size={16} className="text-[#365922]" />
                <p className="text-xs font-semibold text-gray-500">Reason for Leave</p>
              </div>
              <p className="text-sm text-gray-700 leading-6">
                I need to attend an important family event and require two days off.
              </p>
            </div>

            <div className="border-t border-gray-100"></div>

            {/* Approval Remarks */}
            <div>
              <h4 className="text-sm font-bold text-[#365922] mb-3">
                Approval Remarks
              </h4>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-[#F6F8F6]">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={16} className="text-green-600" />
                    <p className="text-xs font-semibold text-gray-700">HOD Remarks</p>
                  </div>
                  <p className="text-sm text-gray-600">
                    Leave approved.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#F6F8F6]">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare size={16} className="text-[#365922]" />
                    <p className="text-xs font-semibold text-gray-700">HR Remarks</p>
                  </div>
                  <p className="text-sm text-gray-600">
                    Approved. Enjoy your leave.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Dialog Footer */}
          <div className="px-5 sm:px-6 py-4 border-t border-gray-100 flex justify-end">
            <button className="px-5 py-2.5 rounded-lg bg-[#365922] text-white text-sm font-semibold hover:bg-[#29451A]">
              Close
            </button>
          </div>

        </div>
      </dialog>

    </div>
  );
};

export default EmployeeLeaveHistory;
