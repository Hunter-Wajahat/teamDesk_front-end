
import React from "react";
import { Hourglass, ClipboardList } from "lucide-react";

const LeavePending = () => {
  return (
    <div className="w-full min-h-full bg-white flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-lg text-center">

        {/* Waiting Icon */}
        <div className="w-24 h-24 mx-auto mb-7 rounded-full bg-[#F6F8F6] border border-[#365922]/10 flex items-center justify-center">
          <Hourglass
            size={42}
            strokeWidth={1.6}
            className="text-[#365922]"
          />
        </div>

        {/* Status */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-[#365922] text-sm font-semibold mb-5">
          <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
          Request Pending
        </div>

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#365922] mb-4">
          Please Wait!
        </h1>

        {/* Description */}
        <p className="text-gray-500 text-sm sm:text-base leading-7 max-w-md mx-auto">
          You already have a leave request that is currently active.
          Please wait until your existing leave request is closed
          before submitting another one.
        </p>

        {/* Information */}
        <div className="mt-8 bg-[#F6F8F6] border border-gray-200 rounded-xl p-5 text-left">

          <div className="flex items-center gap-3 mb-3">
            <ClipboardList
              size={21}
              className="text-[#16A34A]"
            />

            <h3 className="font-semibold text-[#365922]">
              What happens next?
            </h3>
          </div>

          <p className="text-sm text-gray-500 leading-6 pl-8">
            Your existing leave application is awaiting closure.
            Once it is closed, you will be able to submit a new
            leave request.
          </p>

        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-8">
          Thank you for your patience.
          <br />
          TeamDesk Employee Management System
        </p>

      </div>

    </div>
  );
};

export default LeavePending;
