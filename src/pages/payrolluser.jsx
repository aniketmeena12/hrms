
import imgImage13 from "../assets/image 13.png";
import imgE3F9130C8Ed2432AA30F0809E263B1A31 from "../assets/e3f9130c-8ed2-432a-a30f-0809e263b1a3 1.png";
const Payroll = () => {
  return (
    <div className="select-none">
         <div className="bg-[#ddebfc] px-4 sm:px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-4xl sm:text-5xl md:text-6xl text-[#0230a4]" style={{ fontVariationSettings: "'wdth' 100" }}>
              Payroll
            </h1>
            <div className="w-[200px] h-[3px] bg-[#0230a4] mb-6" />
          </div>
          </div>
          </div>
      <div className="bg-[#ddebfc] flex-1 px-4 sm:px-8 pb-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Your Next Salary Card */}
          <div className="bg-white border border-black rounded-xl p-4 sm:p-6 md:p-8 relative overflow-hidden">
            <h2 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-2xl sm:text-3xl text-[#0230a4] mb-4" style={{ fontVariationSettings: "'wdth' 100" }}>
              Your Next Salary
            </h2>

            {/* Illustration */}
            <div className="hidden lg:block absolute right-0 top-0 w-[700] max-w-[700px] opacity-90 pointer-events-none">
              <img alt="" className="w-full h-auto" src={imgE3F9130C8Ed2432AA30F0809E263B1A31} />
            </div>

            <div className="relative z-10 max-w-lg">
              <div className="mb-6">
                <p className="font-['Roboto:Regular',sans-serif] font-normal text-lg sm:text-xl text-[#5f6062] mb-1" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Pay Date
                </p>
                <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-3xl sm:text-4xl text-[#0230a4]" style={{ fontVariationSettings: "'wdth' 100" }}>
                  May 07, 2026
                </p>
              </div>

              <div className="mb-6">
                <p className="font-['Roboto:Regular',sans-serif] font-normal text-lg sm:text-xl text-[#5f6062] mb-1" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Estimated Amount
                </p>
                <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-3xl sm:text-4xl text-[#0230a4]" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Rs. 60,000
                </p>
              </div>

              <button className="bg-[#0230a4] rounded-2xl px-8 py-3 hover:bg-[#0230a4]/90 transition-colors">
                <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-xl sm:text-2xl text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
                  View Payroll
                </p>
              </button>
            </div>
          </div>

          {/* Payroll History Card */}
          <div className="bg-white border border-black rounded-xl p-4 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
              <h2 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-2xl sm:text-3xl text-[#0230a4]" style={{ fontVariationSettings: "'wdth' 100" }}>
                Payroll History
              </h2>
              <input
                type="text"
                placeholder="Search"
                className="w-full sm:w-48 bg-white border border-black rounded-md px-3 py-2 text-sm"
              />
            </div>

            {/* History Table/Image */}
            <div className="mb-6">
              <img alt="Payroll history table" className="w-full h-auto object-contain" src={imgImage13} />
            </div>

            <div className="flex justify-end">
              <button className="bg-[#0230a4] rounded-2xl px-6 sm:px-8 py-3 hover:bg-[#0230a4]/90 transition-colors">
                <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-lg sm:text-xl text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
                  See all Transactions
                </p>
              </button>
            </div>
          </div>
        </div>
        </div>
    </div>
  )
}

export default Payroll
