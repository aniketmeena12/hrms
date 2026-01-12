import { useState } from "react";
import svgPaths from "@/lib/svgpaths.js";
import img59F2A539223C4AfdB391D7Af424A01281 from "@/assets/59f2a539-223c-4afd-b391-d7af424a0128 1.png";
import imgComplaints116717061 from "@/assets/complaints_11671706 1.png";
import imgProblemSolving130976961 from "@/assets/problem-solving_13097696 1.png";
import img5Fabd60E9D2D4456A0AaC5238F954A711 from "@/assets/5fabd60e-9d2d-4456-a0aa-c5238f954a71 1.png";

export function CitizenCornerPage() {
  const [activeSection, setActiveSection] = useState("submit");
  const [formData, setFormData] = useState({
    grievanceType: "",
    subject: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting grievance:", formData);

    setFormData({
      grievanceType: "",
      subject: "",
      description: "",
    });
  };

  return (
    <div className="bg-white select-none min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-white overflow-hidden">
        <div className="absolute right-0 top-0 w-full h-[120px] hidden lg:block">
          <svg
            className="block size-full ml-auto w-[1430px]"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 1430 162"
          >
            <path d={svgPaths.p1f55e720} fill="#0230A4" />
          </svg>
        </div>

        <div className="relative max-w-[1440px] mx-auto px-4 lg:px-10 py-6 lg:py-0">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <img
                src={img59F2A539223C4AfdB391D7Af424A01281}
                alt="Grievance Illustration"
                className="w-full max-w-[400px] mx-auto"
              />
            </div>

            <div className="w-full lg:w-1/2 text-center lg:text-right order-1 lg:order-2 pt-6 lg:pt-16">
              <h1 className="font-semibold text-white text-[36px] lg:text-[56px] mb-3 drop-shadow-lg leading-normal">
                Grievance Readressal
              </h1>
              <p className="font-medium text-black text-[20px] lg:text-[32px] leading-tight">
                Transparent, Timely, and Accountable Grievance Resolution
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-[#ddebfc] py-6 lg:py-8">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Submit */}
            <button
              onClick={() => setActiveSection("submit")}
              className={`bg-[#fefefe] border border-black rounded-lg p-4 hover:shadow-lg transition-all ${
                activeSection === "submit" ? "ring-4 ring-[#0230a4]" : ""
              }`}
            >
              <div className="flex justify-center mb-3">
                <img
                  src={img5Fabd60E9D2D4456A0AaC5238F954A711}
                  alt="Submit Grievance"
                  className="w-20 lg:w-24"
                />
              </div>
              <p className="font-semibold text-[#0230a4] text-[18px] lg:text-[28px] text-center">
                Submit your grievance
              </p>
            </button>

            {/* Complaints */}
            <button
              onClick={() => setActiveSection("complaints")}
              className={`bg-[#fefefe] border border-black rounded-lg p-4 hover:shadow-lg transition-all ${
                activeSection === "complaints" ? "ring-4 ring-[#0230a4]" : ""
              }`}
            >
              <div className="flex justify-center mb-3">
                <img
                  src={imgComplaints116717061}
                  alt="My Complaints"
                  className="w-20 lg:w-24"
                />
              </div>
              <p className="font-semibold text-[#0230a4] text-[18px] lg:text-[28px] text-center">
                My complaints
              </p>
            </button>

            {/* Status */}
            <button
              onClick={() => setActiveSection("status")}
              className={`bg-[#fefefe] border border-black rounded-lg p-4 hover:shadow-lg transition-all ${
                activeSection === "status" ? "ring-4 ring-[#0230a4]" : ""
              }`}
            >
              <div className="flex justify-center mb-3">
                <img
                  src={imgProblemSolving130976961}
                  alt="Resolution Status"
                  className="w-20 lg:w-24"
                />
              </div>
              <p className="font-semibold text-[#0230a4] text-[18px] lg:text-[28px] text-center">
                Resolution status
              </p>
            </button>
          </div>

          {/* Submit Form */}
          {activeSection === "submit" && (
            <div className="bg-[#fefefe] border border-black rounded-lg p-4 lg:p-8">
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="font-semibold text-[#0230a4] text-[18px] lg:text-[24px] block mb-2">
                    Grievance Type
                  </label>
                  <input
                    value={formData.grievanceType}
                    onChange={(e) =>
                      setFormData({ ...formData, grievanceType: e.target.value })
                    }
                    className="w-full border border-black rounded-[10px] h-[40px] px-3"
                    placeholder="Select grievance type"
                  />
                </div>

                <div className="mb-4">
                  <label className="font-semibold text-[#0230a4] text-[18px] lg:text-[24px] block mb-2">
                    Subject
                  </label>
                  <input
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full border border-black rounded-[10px] h-[40px] px-3"
                    placeholder="Enter subject"
                  />
                </div>

                <div className="mb-6">
                  <label className="font-semibold text-[#0230a4] text-[18px] lg:text-[24px] block mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    className="w-full border border-black rounded-[10px] h-[80px] px-3 py-2 resize-none"
                    placeholder="Describe your grievance"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-[#0230a4] rounded-[20px] h-[45px] px-8 lg:px-12 font-semibold text-white hover:scale-105 transition"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeSection === "complaints" && (
            <div className="bg-[#fefefe] border border-black rounded-lg p-8 text-center">
              <h3 className="text-[#0230a4] text-[24px] lg:text-[32px] font-semibold mb-4">
                My Complaints
              </h3>
              <p className="text-gray-600">
                No complaints found. Submit a grievance to get started.
              </p>
            </div>
          )}

          {activeSection === "status" && (
            <div className="bg-[#fefefe] border border-black rounded-lg p-8 text-center">
              <h3 className="text-[#0230a4] text-[24px] lg:text-[32px] font-semibold mb-4">
                Resolution Status
              </h3>
              <p className="text-gray-600">
                Track the status of your submitted grievances here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
