import { useState } from "react";
import imgVacancyEdited1 from "../assets/vacancy - Edited 1.png";
import { Edit2, Trash2, MoreVertical } from "lucide-react";

export function RecruitmentPage() {
  const [jobOpenings, setJobOpenings] = useState([
    {
      id: 1,
      title: "Junior Engineer",
      department: "Engineering",
      applicants: 16,
      status: "Hiring",
    },
    {
      id: 2,
      title: "HR Assistant",
      department: "Human Resources",
      applicants: 12,
      status: "Interviewing",
    },
    {
      id: 3,
      title: "Field Officer",
      department: "Operations",
      applicants: 9,
      status: "Closed",
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Hiring":
        return "bg-[#FFD700] text-black";
      case "Interviewing":
        return "bg-[#4CAF50] text-white";
      case "Closed":
        return "bg-[#FF6B6B] text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  const handleDelete = (id) => {
    setJobOpenings(jobOpenings.filter((job) => job.id !== id));
  };

  return (
    <div className="bg-[#ddebfc] select-none min-h-screen py-4 lg:py-0">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
        {/* Page Title */}
        <h1 className="font-semibold text-[#0230a4] text-[36px] lg:text-[64px] pt-4 lg:pt-8 leading-normal">
          Recruitment
        </h1>

        {/* Underline */}
        <div className="h-[2px] bg-black w-full lg:w-[420px] mb-6" />

        {/* Main Content Card */}
        <div className="bg-white border border-black rounded-[10px] p-4 lg:p-10 mb-6">
          {/* Create Job Opening Section */}
          <h2 className="font-semibold text-[#0230a4] text-[24px] lg:text-[32px] mb-4 leading-normal">
            Create Job Opening
          </h2>

          {/* Form Card */}
          <div className="bg-white border border-black rounded-[10px] p-4 mb-6 max-w-[450px]">
            <p className="font-normal text-[#8b8c90] text-[16px] lg:text-[22px] mb-3 leading-normal">
              Provide all the necessary information here
            </p>
            <div className="flex justify-center opacity-80">
              <img
                src={imgVacancyEdited1}
                alt="Job Opening"
                className="w-full max-w-[200px]"
              />
            </div>
          </div>

          {/* Active Job Openings Table Image */}
          {/* Interactive Table */}
          <div className="bg-white rounded-lg overflow-hidden border border-gray-300 mb-4">
            <div className="bg-[#f5f5f5] px-4 py-2">
              <h3 className="font-semibold text-[#5a5c63] text-[20px] lg:text-[24px] leading-normal">
                Active Job Openings
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#f8f9fa] border-b border-gray-200">
                  <tr>
                    <th className="px-3 lg:px-5 py-2 text-left font-semibold text-[#5a5c63] text-[14px] lg:text-[16px]">
                      Job Title
                    </th>
                    <th className="px-3 lg:px-5 py-2 text-left font-semibold text-[#5a5c63] text-[14px] lg:text-[16px]">
                      Department
                    </th>
                    <th className="px-3 lg:px-5 py-2 text-left font-semibold text-[#5a5c63] text-[14px] lg:text-[16px]">
                      Applicants
                    </th>
                    <th className="px-3 lg:px-5 py-2 text-left font-semibold text-[#5a5c63] text-[14px] lg:text-[16px]">
                      Status
                    </th>
                    <th className="px-3 lg:px-5 py-2 text-left font-semibold text-[#5a5c63] text-[14px] lg:text-[16px]">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {jobOpenings.map((job) => (
                    <tr
                      key={job.id}
                      className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-3 lg:px-5 py-2 text-[#3a3c43] text-[12px] lg:text-[15px]">
                        {job.title}
                      </td>
                      <td className="px-3 lg:px-5 py-2 text-[#3a3c43] text-[12px] lg:text-[15px]">
                        {job.department}
                      </td>
                      <td className="px-3 lg:px-5 py-2 text-[#3a3c43] text-[12px] lg:text-[15px]">
                        {job.applicants} Applications
                      </td>
                      <td className="px-3 lg:px-5 py-2">
                        <span
                          className={`${getStatusColor(
                            job.status
                          )} px-2 py-1 rounded-full text-[10px] lg:text-[13px] font-semibold inline-block`}
                        >
                          {job.status}
                        </span>
                      </td>
                      <td className="px-3 lg:px-5 py-2">
                        <div className="flex items-center gap-1">
                          <button
                            className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#0230a4]" />
                          </button>
                          <button
                            onClick={() => handleDelete(job.id)}
                            className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-red-500" />
                          </button>
                          <button
                            className="p-1.5 hover:bg-gray-200 rounded-full transition-colors"
                            title="More"
                          >
                            <MoreVertical className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Post Job Opening Button */}
          <div className="flex justify-end">
            <button className="bg-[#0230a4] hover:bg-[#0230a4]/90 rounded-[20px] h-[50px] px-6 lg:px-10 font-semibold text-[20px] lg:text-[28px] text-white transition-all hover:scale-105 leading-normal">
              Post job opening
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
