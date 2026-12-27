import { FilePlus2, ClipboardList, History } from "lucide-react";
import { Link } from 'react-router'

function Employee_end() {
    return (
        <ul className="flex w-full flex-col gap-2 text-[15px] font-medium text-white">
            <li>
                <Link
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                    to="/request_leave"
                >
                    <FilePlus2 size={20} className="shrink-0" />
                    <span>Request Leave</span>
                </Link>
            </li>
            <li>
                <Link
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                    to="/leave_status"
                >
                    <ClipboardList size={20} className="shrink-0" />
                    <span>Request Status</span>
                </Link>
            </li>
            <li>
                <Link to="/leave_history" className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200">
                    <History size={20} className="shrink-0" />
                    <span>Leave History</span>
                </Link>
            </li>
        </ul>
    )
}

export default Employee_end