import React from 'react'
import { FilePlus2, ClipboardList, History } from "lucide-react";

function Employee_end() {
    return (
        <>
            <ul className="flex flex-col gap-4 font-semibold text-[17px] text-white">

                <a className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-white/10 hover:text-[#00fe5d] hover:translate-x-1 cursor-pointer"
                href='/request_leave'
                >
                    <FilePlus2 size={21} />
                    Request Leave
                </a>

                <a className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-white/10 hover:text-[#00fe5d] hover:translate-x-1 cursor-pointer">
                    <ClipboardList size={21} />
                    Request Status
                </a>

                <a className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-white/10 hover:text-[#00fe5d] hover:translate-x-1 cursor-pointer">
                    <History size={21} />
                    Leave History
                </a>

            </ul>
        </>
    )
}

export default Employee_end