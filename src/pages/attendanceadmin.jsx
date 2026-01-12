import img9Ff5C69A58414E9ABd16Aa2760A86Bdf1 from "@/assets/9ff5c69a-5841-4e9a-bd16-aa2760a86bdf 1.png";
import imgLocation1 from "@/assets/location 1.png";
import imgImage19 from "@/assets/image 19.png";
import imgArrow50495815 from "@/assets/arrow_5049581 3.png";

export function AttendancePage() {
  return (
    <div className="bg-[#ddebfc] select-none min-h-screen w-full">
      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-3 md:px-6 py-3 md:py-4">
        {/* Title Section */}
        <div className="mb-3">
          <h1 className="font-['Roboto'] font-semibold text-[#0230a4] text-2xl md:text-3xl lg:text-4xl leading-tight">
            Attendance
          </h1>
          <div className="w-full max-w-[200px] h-[1px] bg-black mt-1" />
        </div>

        {/* White Container */}
        <div className="bg-white border border-black rounded-[8px] p-3 md:p-4">
          {/* Top Section with Controls and Image */}
          <div className="grid lg:grid-cols-2 gap-4 mb-4">
            {/* Left: Controls and Stats */}
            <div className="space-y-3">
              {/* Location and Date Selectors */}
              <div className="flex flex-col sm:flex-row gap-2">
                {/* Location Selector */}
                <div className="bg-white border border-black rounded-[8px] px-2 py-2 flex items-center gap-2 flex-1">
                  <img src={imgLocation1} alt="" className="w-[20px] h-[20px] md:w-[24px] md:h-[24px]" />
                  <p className="font-['Roboto'] font-normal text-[#5f6062] text-sm md:text-base lg:text-lg flex-1">
                    Karol Bagh zone
                  </p>
                  <img src={imgArrow50495815} alt="" className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" />
                </div>

                {/* Date Selector */}
                <div className="bg-white border border-black rounded-[8px] px-2 py-2 flex items-center gap-2 flex-1">
                  <p className="font-['Roboto'] font-normal text-[#5f6062] text-sm md:text-base lg:text-lg flex-1">
                    January 2026
                  </p>
                  <img src={imgArrow50495815} alt="" className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" />
                </div>
              </div>

              {/* Stats Box */}
              <div className="bg-white border border-black rounded-[8px] p-3">
                <div className="grid grid-cols-3 gap-2">
                  {/* Present */}
                  <div>
                    <p className="font-['Roboto'] font-semibold text-[rgba(7,103,65,0.91)] text-sm md:text-base lg:text-lg mb-1">
                      Present
                    </p>
                    <p className="font-['Roboto'] font-semibold text-[rgba(7,103,65,0.91)] text-2xl md:text-3xl lg:text-4xl">
                      430
                    </p>
                  </div>

                  {/* Absent */}
                  <div>
                    <p className="font-['Roboto'] font-semibold text-[#ff2525] text-sm md:text-base lg:text-lg mb-1">
                      Absent
                    </p>
                    <p className="font-['Roboto'] font-semibold text-[#ff2525] text-2xl md:text-3xl lg:text-4xl">
                      42
                    </p>
                  </div>

                  {/* Late */}
                  <div>
                    <p className="font-['Roboto'] font-semibold text-[#000002] text-sm md:text-base lg:text-lg mb-1">
                      Late
                    </p>
                    <p className="font-['Roboto'] font-semibold text-black text-2xl md:text-3xl lg:text-4xl">
                      15
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Illustration */}
            <div className="flex justify-center items-start">
              <div className="w-full max-w-[250px] relative overflow-hidden">
                <img 
                  src={img9Ff5C69A58414E9ABd16Aa2760A86Bdf1} 
                  alt="" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Employee Table */}
          <div className="mb-3">
            <img 
              src={imgImage19} 
              alt="" 
              className="w-full h-auto"
            />
          </div>

          {/* Download Button */}
          <div className="flex justify-end">
            <div className="bg-[#0230a4] rounded-[15px] px-4 py-2 cursor-pointer hover:opacity-90 transition-opacity">
              <p className="font-['Roboto'] font-semibold text-white text-sm md:text-base lg:text-lg">
                Download report
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}