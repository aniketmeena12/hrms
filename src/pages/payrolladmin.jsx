import imgPayroll1 from "@/assets/payroll 1.png";
import imgCost1 from "@/assets/cost 1.png";
import imgProtection1 from "@/assets/protection 1.png";
import imgFinancialStatement1 from "@/assets/financial-statement 1.png";
import imgDeduction1 from "@/assets/deduction 1.png";

export function PayrollPage() {
  return (
    <div className="bg-[#ddebfc] select-none min-h-screen w-full">
      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-3 md:px-6 py-3 md:py-4">
        {/* Title Section */}
        <div className="mb-3">
          <h1 className="font-['Roboto'] font-semibold text-[#0230a4] text-2xl md:text-3xl lg:text-4xl leading-tight">
            Payroll Management
          </h1>
          <div className="w-full max-w-[340px] h-[1px] bg-black mt-1" />
        </div>

        {/* Services Section */}
        <div className="grid lg:grid-cols-2 gap-4 mb-4">
          {/* Left: Service Cards */}
          <div className="space-y-2">
            {/* Salary processing */}
            <div className="bg-white border border-black rounded-[8px] px-2 py-2 flex items-center gap-2">
              <img src={imgCost1} alt="" className="w-[24px] h-[24px] md:w-[30px] md:h-[30px]" />
              <p className="font-['Roboto'] font-normal text-black text-sm md:text-base lg:text-lg">
                Salary processing
              </p>
            </div>

            {/* Payslip generation */}
            <div className="bg-white border border-black rounded-[8px] px-2 py-2 flex items-center gap-2">
              <img src={imgProtection1} alt="" className="w-[24px] h-[24px] md:w-[28px] md:h-[28px]" />
              <p className="font-['Roboto'] font-normal text-black text-sm md:text-base lg:text-lg">
                Payslip generation
              </p>
            </div>

            {/* Deductions */}
            <div className="bg-white border border-black rounded-[8px] px-2 py-2 flex items-center gap-2">
              <img src={imgDeduction1} alt="" className="w-[24px] h-[24px] md:w-[26px] md:h-[26px]" />
              <p className="font-['Roboto'] font-normal text-black text-sm md:text-base lg:text-lg">
                Deductions
              </p>
            </div>

            {/* Tax computation */}
            <div className="bg-white border border-black rounded-[8px] px-2 py-2 flex items-center gap-2">
              <img src={imgFinancialStatement1} alt="" className="w-[24px] h-[24px] md:w-[30px] md:h-[30px]" />
              <p className="font-['Roboto'] font-normal text-black text-sm md:text-base lg:text-lg">
                Tax computation
              </p>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="flex justify-center items-start">
            <div className="w-full max-w-[280px] relative overflow-hidden">
              <img 
                src={imgPayroll1} 
                alt="" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Monthly Payroll Overview */}
        <div className="bg-white border-[#0230a4] border-[3px] border-solid rounded-[8px] overflow-hidden">
          {/* Header */}
          <div className="bg-[#0230a4] px-3 py-3">
            <p className="font-['Roboto'] font-semibold text-white text-base md:text-lg lg:text-xl">
              Monthly Payroll Overview
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 p-3">
            {/* Total Employees */}
            <div className="bg-[#fefefe] border border-black h-[100px] md:h-[120px] p-2">
              <p className="font-['Roboto'] font-semibold text-black text-sm md:text-base lg:text-lg">
                Total Employees
              </p>
            </div>

            {/* Salary received */}
            <div className="bg-[#fefefe] border border-black h-[100px] md:h-[120px] p-2">
              <p className="font-['Roboto'] font-semibold text-[#0b090d] text-sm md:text-base lg:text-lg">
                Salary received
              </p>
            </div>

            {/* Deductions */}
            <div className="bg-white border border-black h-[100px] md:h-[120px] p-2 sm:col-span-2 lg:col-span-1">
              <p className="font-['Roboto'] font-semibold text-black text-sm md:text-base lg:text-lg">
                Deductions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}