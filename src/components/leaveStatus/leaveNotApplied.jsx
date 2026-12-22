
import React from "react";
import { ClipboardList, PlusCircle } from "lucide-react";

const NoLeaveApplied = () => {
  return (
    <div className="mt-10 w-full min-h-full bg-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md text-center">

        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[#F6F8F6] flex items-center justify-center">
          <ClipboardList
            size={38}
            strokeWidth={1.6}
            className="text-[#365922]"
          />
        </div>

        <h2 className="text-2xl font-bold text-[#365922] mb-3">
          No Leave Request Yet
        </h2>

        <p className="text-sm sm:text-base text-gray-500 leading-7">
          You haven't applied for any leave yet. Once you submit a
          leave request, you can track its approval status here.
        </p>

        <a href="/request_leave" className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">
          <PlusCircle size={18} />
          Apply for Leave
        </a>

        <p className="text-xs text-gray-400 mt-6">
          Your leave activity will appear here.
        </p>

      </div>
    </div>
  );
};

export default NoLeaveApplied;
