import imgFaq176533241 from "../assets/faq_17653324 1.png";
import imgClient100648361 from "../assets/client_10064836 1.png";
import imgCosts14582171 from "../assets/costs_1458217 1.png";
import imgLeftRightArrows100681941 from "../assets/left-right-arrows_10068194 1.png";
import imgCalendar176459871 from "../assets/calendar_17645987 1.png";
import imgInsurance1 from "../assets/insurance 1.png";
import { Link } from "react-router-dom";
const Featureuser = () => {
    return (
        <div className="select-none">
            <div className="bg-[#ddebfc] flex-1 px-4 sm:px-8 py-8 sm:py-12">
                <div className="max-w-6xl mx-auto">
                    <h1 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-4xl sm:text-5xl md:text-6xl text-[#0230a4] mb-8 sm:mb-12" style={{ fontVariationSettings: "'wdth' 100" }}>
                        Features
                    </h1>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {/* Payroll Card */}
                        <Link to='/payrolluser'>
                            <div className="bg-white border border-black rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="p-6 sm:p-8 flex items-center justify-center min-h-[160px]">
                                    <img alt="Payroll" className="w-24 h-24 sm:w-32 sm:h-32 object-contain" src={imgCosts14582171} />
                                </div>
                                <div className="bg-[#0230a4] py-4 sm:py-5">
                                    <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-2xl sm:text-3xl text-white text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        Payroll
                                    </p>
                                </div>
                            </div>
                        </Link>
                        {/* Attendance Card */}
                        <Link to='/Attendanceuser'>
                        <div className="bg-white border border-black rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="p-6 sm:p-8 flex items-center justify-center min-h-[160px]">
                                <img alt="Attendance" className="w-24 h-24 sm:w-32 sm:h-32 object-contain" src={imgCalendar176459871} />
                            </div>
                            <div className="bg-[#0230a4] py-4 sm:py-5">
                                <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-2xl sm:text-3xl text-white text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
                                    Attendance
                                </p>
                            </div>
                        </div>
                        </Link>
                        {/* Transfers Card */}
                        <Link to='/transferuser'>
                        <div className="bg-white border border-black rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="p-6 sm:p-8 flex items-center justify-center min-h-[160px]">
                                <img alt="Transfers" className="w-24 h-24 sm:w-32 sm:h-32 object-contain" src={imgLeftRightArrows100681941} />
                            </div>
                            <div className="bg-[#0230a4] py-4 sm:py-5">
                                <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-2xl sm:text-3xl text-white text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
                                    Transfers
                                </p>
                            </div>
                        </div>
                        </Link>
                    </div>
                </div>
            </div>
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <button className="bg-[#0230a4] hover:bg-[#ed9200] transition-colors duration-300 ease-in-out cursor-pointer rounded-2xl p-6 flex items-center gap-4">
                        <img src={imgInsurance1} className="w-12 h-12" />
                        <span className="font-semibold text-white text-lg">
                            Policies & Guidelines
                        </span>
                    </button>

                    <button className="bg-[#0230a4] hover:bg-[#ed9200] transition-colors duration-300 ease-in-out rounded-2xl cursor-pointer p-6 flex items-center gap-4">
                        <img src={imgClient100648361} className="w-12 h-12" />
                        <span className="font-semibold text-white text-lg">
                            Help & Support
                        </span>
                    </button>

                    <button className="bg-[#0230a4] hover:bg-[#ed9200] transition-colors duration-300 ease-in-out cursor-pointer  rounded-2xl p-6 flex items-center gap-4">
                        <img src={imgFaq176533241} className="w-12 h-12" />
                        <span className="font-semibold text-white text-lg">
                            FAQs
                        </span>
                    </button>
                </div>
            </section>

        </div>
    )
}

export default Featureuser
