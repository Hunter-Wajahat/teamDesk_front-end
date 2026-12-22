import { FilePlus2, ClipboardList, History } from "lucide-react";

function Employee_end() {
    return (
        <ul className="flex w-full flex-col gap-2 text-[15px] font-medium text-white">
            <li>
                <a
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                    href="/request_leave"
                >
                    <FilePlus2 size={20} className="shrink-0" />
                    <span>Request Leave</span>
                </a>
            </li>
            <li>
                <a
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                    href="/leave_status"
                >
                    <ClipboardList size={20} className="shrink-0" />
                    <span>Request Status</span>
                </a>
            </li>
            <li>
                <a className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200">
                    <History size={20} className="shrink-0" />
                    <span>Leave History</span>
                </a>
            </li>
        </ul>
    )
}

export default Employee_end