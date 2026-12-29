
import React from "react";
import {
  ClipboardCheck,
  History,
  ArrowRight,
} from "lucide-react";

const NoLeaveApplied = () => {
  return (
    <div className="w-full min-h-full bg-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md text-center">

        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#F6F8F6] flex items-center justify-center">
          <ClipboardCheck
            size={38}
            strokeWidth={1.6}
            className="text-[#365922]"
          />
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold mb-4">
          <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
          All Caught Up
        </span>

        <h2 className="text-2xl font-bold text-[#365922] mb-3">
          No Pending Leave Requests
        </h2>

        <p className="text-sm sm:text-base text-gray-500 leading-7">
          You don't have any active leave requests at the moment.
          Visit your leave history to check your previous applications
          and their approval status.
        </p>

        <a href="leave_history" className="cursor-pointer mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#365922] text-white text-sm font-semibold">
          <History size={18} />
          View Leave History
          <ArrowRight size={16} />
        </a>

        <p className="text-xs text-gray-400 mt-6">
          Your previous leave records are available in Leave History.
        </p>

      </div>
    </div>
  );
};

export default NoLeaveApplied;
