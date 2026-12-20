
import React from "react";
import { ClipboardCheck, ArrowLeft, AlertCircle } from "lucide-react";

const LeaveConflict = () => {
  return (
    <div className="w-full min-h-full bg-white flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-lg text-center">

        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-6">
          <ClipboardCheck
            size={38}
            className="text-orange-500"
          />
        </div>

        {/* Error Code */}
        <p className="text-sm font-bold text-orange-500 tracking-widest mb-3">
          ERROR 409
        </p>

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#365922] mb-4">
          Leave Already Requested
        </h1>

        {/* Description */}
        <p className="text-gray-500 text-sm sm:text-base leading-7 max-w-md mx-auto mb-6">
          You have already submitted a leave request for this date.
          Please check your leave request status before submitting
          another application.
        </p>

        {/* Notice */}
        <div className="flex items-start gap-3 text-left bg-orange-50 border border-orange-100 rounded-xl p-4 mb-8">
          <AlertCircle
            size={20}
            className="text-orange-500 shrink-0 mt-0.5"
          />

          <p className="text-sm text-orange-800 leading-6">
            Duplicate leave requests are not allowed. Your existing
            application is already in the system.
          </p>
        </div>

        {/* Action */}
        <a
          href="/"
          className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#365922] hover:bg-[#16A34A] text-white font-semibold rounded-lg transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </a>

        <p className="text-xs text-gray-400 mt-8">
          TeamDesk Employee Management System
        </p>

      </div>

    </div>
  );
};

export default LeaveConflict;
