import imgD3D398B2Fdcb455D94A676A0F7E3E1D91 from "@/assets/d3d398b2-fdcb-455d-94a6-76a0f7e3e1d9 1.png";
import imgP from "@/assets/p.png";

export function PerformancePage() {
  return (
    <div className="bg-[#ddebfc] select-none min-h-screen w-full">
      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-3 md:px-6 py-3 md:py-4">
        {/* Title Section */}
        <div className="mb-3">
          <h1 className="font-['Roboto'] font-semibold text-[#0230a4] text-2xl md:text-3xl lg:text-4xl leading-tight">
            Performance Tracking
          </h1>
          <div className="w-full max-w-[360px] h-[1px] bg-black mt-1" />
        </div>

        {/* White Container */}
        <div className="bg-white border border-black rounded-[8px] p-3 md:p-4 mb-3">
          {/* Top Section with Search and Image */}
          <div className="grid lg:grid-cols-2 gap-4 mb-4">
            {/* Left: Search Section */}
            <div>
              <h2 className="font-['Roboto'] font-semibold text-[#0230a4] text-base md:text-lg lg:text-xl mb-2">
                Review & Manage Employee
              </h2>
              <div className="bg-white border border-black rounded-[8px] px-3 py-3">
                <p className="font-['Roboto'] font-normal text-[#8b8c90] text-sm md:text-base lg:text-lg">
                  Enter employee ID or your Query
                </p>
              </div>
            </div>

            {/* Right: Illustration */}
            <div className="flex justify-center items-start">
              <div className="w-full max-w-[250px] relative overflow-hidden">
                <img 
                  src={imgD3D398B2Fdcb455D94A676A0F7E3E1D91} 
                  alt="" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Four Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div className="bg-white border border-black rounded-[8px] h-[100px] md:h-[120px] lg:h-[140px]" />
            <div className="bg-white border border-black rounded-[8px] h-[100px] md:h-[120px] lg:h-[140px]" />
            <div className="bg-white border border-black rounded-[8px] h-[100px] md:h-[120px] lg:h-[140px]" />
            <div className="bg-white border border-black rounded-[8px] h-[100px] md:h-[120px] lg:h-[140px]" />
          </div>
        </div>

        {/* Performance Table */}
        <div className="bg-white rounded-[8px] overflow-hidden">
          <img 
            src={imgP} 
            alt="" 
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
}