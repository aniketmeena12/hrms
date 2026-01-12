import { useState } from "react";

import imgCamera87754441 from "../assets/camera_8775444 1.png";
import img529Dd82809Fb42D79246Eb309Aac5Ca11 from "../assets/529dd828-09fb-42d7-9246-eb309aac5ca1 1.png";
import imgImage10 from "../assets/image 10.png";
import imgImage11 from "../assets/image 11.png";
// import imgImage14 from "../assets/image 23";
import imgFaq176533241 from "../assets/faq_17653324 1.png";
import imgClient100648361 from "../assets/client_10064836 1.png";
import imgInsurance1 from "../assets/insurance 1.png";

export default function AttendanceUser({
  userName = "Rohit Sharma",
  userRole = "Assistant Engineer",
  userLocation = "Karol Bagh Zone",
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [notifications] = useState(1);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmitAttendance = () => {
    console.log("Submitting attendance with file:", selectedFile);
  };

  return (
    <div className="bg-[#ddebfc] select-none  min-h-screen w-full overflow-x-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* PAGE HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>
            <h2 className="text-[#0230a4] text-4xl md:text-5xl font-semibold mb-2">
              Attendance
            </h2>
            <div className="w-[250px] h-[3px] bg-[#0230a4] mb-6" />
          </div>

          {/* USER CARD */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center gap-4 relative">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-200">
              {/* <img src={imgImage14} alt={userName} className="w-full h-full object-cover" /> */}
            </div>
            <div>
              <p className="font-semibold text-gray-800">{userName}</p>
              <p className="text-sm text-gray-600">{userRole}</p>
              <p className="text-xs text-gray-500">{userLocation}</p>
            </div>
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                {notifications}
              </span>
            )}
          </div>
        </div>

        {/* SUBMIT ATTENDANCE */}
        <div className="bg-white border-2 border-black rounded-xl p-6 mb-8">
          <h3 className="text-[#0230a4] text-2xl md:text-3xl font-semibold mb-6">
            Submit Attendance
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
            {/* UPLOAD */}
            <div className="border-2 border-dashed border-black rounded-xl p-8 flex flex-col items-center justify-center min-h-[280px]">
              <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                <img src={imgCamera87754441} alt="" className="w-20 h-20 mb-4" />
                <p className="text-[#0230a4] text-2xl font-medium mb-2">
                  Click photo & upload
                </p>
                <p className="text-gray-500 mb-4">
                  Upload upto 1 MB (jpeg, png)
                </p>

                {selectedFile && (
                  <p className="text-green-600 text-sm mb-3">
                    Selected: {selectedFile.name}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSubmitAttendance}
                  className="bg-[#0230a4] text-white px-10 py-2 rounded-full text-lg hover:bg-[#012080]"
                >
                  Submit
                </button>
              </label>

              <input
                id="file-upload"
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* ILLUSTRATION */}
            <div className="hidden lg:flex items-center justify-center">
              <img
                src={img529Dd82809Fb42D79246Eb309Aac5Ca11}
                alt=""
                className="max-h-[800px] object-contain"
              />
            </div>
          </div>
        </div>

        {/* CALENDAR + HOLIDAYS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white border-4 border-[#0230a4] rounded-lg p-6">
            <h3 className="text-[#0230a4] text-2xl font-semibold mb-4">
              Attendance Calendar
            </h3>
            <img src={imgImage10} alt="" className="w-full rounded-lg mb-6" />
            <button className="bg-[#0230a4] text-white px-10 py-2 rounded-full text-lg mx-auto block hover:bg-[#012080]">
              See attendance logs
            </button>
          </div>

          <div className="bg-white border-4 border-[#0230a4] rounded-lg p-6">
            <h3 className="text-[#0230a4] text-2xl font-semibold mb-4">
              Upcoming Holidays
            </h3>
            <img src={imgImage11} alt="" className="w-full rounded-lg" />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ActionButton img={imgInsurance1} text="Policies & Guidelines" />
          <ActionButton img={imgClient100648361} text="Help & Support" />
          <ActionButton img={imgFaq176533241} text="FAQs" orange />
        </div>

      </div>
    </div>
  );
}

/* SMALL REUSABLE COMPONENT */
function ActionButton({ img, text, orange }) {
  return (
    <button
      className={`${
        orange ? "bg-[#ed9200]" : "bg-[#0230a4]"
      } rounded-xl p-6 flex items-center gap-4 hover:opacity-90`}
    >
      <img src={img} alt="" className="w-12 h-12" />
      <span className="text-white text-lg font-semibold">{text}</span>
    </button>
  );
}
