import { useState } from "react";
import img463060301C6C45F980Fb51C8600Ba4311 from "@/assets/46306030-1c6c-45f9-80fb-51c8600ba431 1 (1).png";
import imgImage21 from "@/assets/image 21.png";
import img59F2A539223C4AfdB391D7Af424A01281 from "@/assets/59f2a539-223c-4afd-b391-d7af424a0128 1.png";
import imgImage22 from "@/assets/image 22.png";

export function TransferAdminPage() {
    const [transfers, setTransfers] = useState([
        {
            id: 1,
            name: "Rohit Sharma",
            date: "10-01-2026",
            currentZone: "karol bagh",
            reason: "Family Relocation",
            status: "pending",
        },
    ]);

    const [grievances, setGrievances] = useState([
        {
            id: 1,
            name: "Rohit Sharma",
            submittedDate: "10-01-2026",
            department: "Operations",
            issue: "Uncomfortable working conditions and improper hygiene",
            status: "pending",
        },
    ]);

    const [notes, setNotes] = useState("");

    const handleApproveTransfer = (id) => {
        setTransfers(
            transfers.map((t) =>
                t.id === id ? { ...t, status: "approved" } : t
            )
        );
    };

    const handleRejectTransfer = (id) => {
        setTransfers(
            transfers.map((t) =>
                t.id === id ? { ...t, status: "rejected" } : t
            )
        );
    };

    const handleCloseGrievance = (id) => {
        setGrievances(
            grievances.map((g) =>
                g.id === id ? { ...g, status: "closed" } : g
            )
        );
    };

    return (
        <div className="bg-white select-none min-h-screen">
            {/* Transfers Section */}
            <div className="bg-[#ddebfc] py-4 lg:py-8">
                <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
                    <h1 className="font-semibold text-[#0230a4] text-[36px] lg:text-[64px] leading-normal">
                        Transfers
                    </h1>
                    <div className="h-[2px] bg-black w-full lg:w-[420px] mb-6" />

                    {/* Transfer Request Card */}
                    <div className="bg-white border border-black rounded-[10px] p-4 lg:p-8 mb-6">
                        <h2 className="font-semibold text-[#0230a4] text-[24px] lg:text-[32px] mb-6 leading-normal">
                            Review and Approve requests
                        </h2>

                        {transfers.map((transfer) => (
                            <div key={transfer.id} className="mb-6">
                                <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mb-4">
                                    {/* Profile Image */}
                                    <div className="w-full lg:w-[140px] h-[180px] bg-[#d9d9d9] flex-shrink-0" />

                                    {/* Details */}
                                    <div className="flex-1">
                                        <p className="font-semibold text-black text-[20px] lg:text-[26px] mb-2 leading-normal">
                                            {transfer.name}
                                        </p>
                                        <p className="font-normal text-black text-[16px] lg:text-[22px] mb-1 leading-normal">
                                            Date: {transfer.date}
                                        </p>
                                        <p className="font-normal text-black text-[16px] lg:text-[22px] mb-3 leading-normal">
                                            Current zone: {transfer.currentZone}
                                        </p>

                                        {/* Transfer Reason */}
                                        <div className="mb-3">
                                            <label className="font-semibold text-[#0230a4] text-[18px] lg:text-[24px] block mb-2 leading-normal">
                                                Transfer Reason
                                            </label>
                                            <div className="bg-white border border-black rounded-[10px] h-[50px] px-3 flex items-center">
                                                <p className="text-[#5f6062] text-[18px] lg:text-[28px] leading-normal">
                                                    {transfer.reason}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-3 mt-4">
                                            <button className="bg-[#0230a4] hover:bg-[#0230a4]/90 rounded-[20px] h-[50px] px-5 lg:px-6 font-semibold text-[18px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal">
                                                View Document
                                            </button>
                                            <button className="bg-[#0230a4] hover:bg-[#0230a4]/90 rounded-[20px] h-[50px] px-5 lg:px-6 font-semibold text-[18px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal">
                                                Schedule a meeting
                                            </button>
                                        </div>
                                    </div>

                                    {/* Illustration */}
                                    <div className="hidden xl:block w-[300px] flex-shrink-0">
                                        <img
                                            src={img463060301C6C45F980Fb51C8600Ba4311}
                                            alt="Transfer Illustration"
                                            className="w-full h-auto"
                                        />
                                    </div>
                                </div>

                                {/* Approve/Reject Buttons */}
                                <div className="flex justify-end gap-3 mt-4">
                                    <button
                                        onClick={() => handleRejectTransfer(transfer.id)}
                                        disabled={transfer.status !== 'pending'}
                                        className="bg-[#ff2525] hover:bg-[#ff2525]/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-[20px] h-[50px] px-6 lg:px-10 font-semibold text-[20px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal"
                                    >
                                        Reject
                                    </button>
                                    <button
                                        onClick={() => handleApproveTransfer(transfer.id)}
                                        disabled={transfer.status !== 'pending'}
                                        className="bg-[#1d5a5e] hover:bg-[#1d5a5e]/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-[20px] h-[50px] px-6 lg:px-10 font-semibold text-[20px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal"
                                    >
                                        Approve
                                    </button>
                                </div>
                            </div>
                        ))}

                        {/* Transfer History */}
                        <div className="mt-8">
                            <h3 className="font-semibold text-[#0230a4] text-[24px] lg:text-[32px] mb-4 leading-normal">
                                Transfer History
                            </h3>
                            <img
                                src={imgImage21}
                                alt="Transfer History Table"
                                className="w-full rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Grievance Section */}
            <div className="bg-[#ddebfc] py-4 lg:py-8">
                <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
                    <h1 className="font-semibold text-[#0230a4] text-[36px] lg:text-[64px] leading-normal">
                        Grievance
                    </h1>

                    {/* Grievance Review Card */}
                    <div className="bg-white border border-black rounded-[10px] p-4 lg:p-8">
                        <h2 className="font-semibold text-[#0230a4] text-[24px] lg:text-[32px] mb-6 leading-normal">
                            Review grievances
                        </h2>

                        {grievances.map((grievance) => (
                            <div key={grievance.id} className="mb-6">
                                <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mb-4">
                                    {/* Profile Image */}
                                    <div className="w-full lg:w-[140px] h-[180px] bg-[#d9d9d9] flex-shrink-0" />

                                    {/* Details */}
                                    <div className="flex-1">
                                        <p className="font-semibold text-black text-[20px] lg:text-[26px] mb-2 leading-normal">
                                            {grievance.name}
                                        </p>
                                        <p className="font-normal text-black text-[16px] lg:text-[22px] mb-1 leading-normal">
                                            Submitted on: {grievance.submittedDate}
                                        </p>
                                        <p className="font-normal text-black text-[16px] lg:text-[22px] mb-3 leading-normal">
                                            {grievance.department}
                                        </p>

                                        {/* Issue Description */}
                                        <p className="font-normal text-[#0230a4] text-[16px] lg:text-[24px] mb-4 leading-normal">
                                            {grievance.issue}
                                        </p>

                                        {/* Notes */}
                                        <div className="mb-4">
                                            <input
                                                type="text"
                                                value={notes}
                                                onChange={(e) => setNotes(e.target.value)}
                                                className="w-full bg-white border border-black rounded-[10px] h-[50px] px-3 text-[18px] lg:text-[28px] text-[#5f6062] focus:outline-none focus:ring-2 focus:ring-[#0230a4]"
                                                placeholder="Enter notes here"
                                            />
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-3">
                                            <button className="bg-[#0230a4] hover:bg-[#0230a4]/90 rounded-[20px] h-[50px] px-5 lg:px-6 font-semibold text-[18px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal">
                                                View Document
                                            </button>
                                            <button className="bg-[#0230a4] hover:bg-[#0230a4]/90 rounded-[20px] h-[50px] px-5 lg:px-6 font-semibold text-[18px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal">
                                                Schedule a meeting
                                            </button>
                                        </div>
                                    </div>

                                    {/* Illustration */}
                                    <div className="hidden xl:block w-[300px] flex-shrink-0">
                                        <img
                                            src={img59F2A539223C4AfdB391D7Af424A01281}
                                            alt="Grievance Illustration"
                                            className="w-full h-auto"
                                        />
                                    </div>
                                </div>

                                {/* Grievance List/Table */}
                                <div className="mt-6 mb-4">
                                    <img
                                        src={imgImage22}
                                        alt="Grievance List"
                                        className="w-full rounded-lg"
                                    />
                                </div>

                                {/* Close Grievance Button */}
                                <div className="flex justify-end">
                                    <button
                                        onClick={() => handleCloseGrievance(grievance.id)}
                                        disabled={grievance.status === 'closed'}
                                        className="bg-[#0230a4] hover:bg-[#0230a4]/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-[20px] h-[50px] px-6 lg:px-10 font-semibold text-[20px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal"
                                    >
                                        Close Grievance
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
