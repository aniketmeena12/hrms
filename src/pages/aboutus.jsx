import imgBgLeft from "../assets/pic1.png";
import imgBgRight from "../assets/pic2.png";
// import imgHero from "../assets/ChatGPT Image Jan 6, 2026, 04_44_43 PM 1.png";

const teamMembers = [
    { name: "Devika Jain", role: "Product Designer" },
    { name: "Aryan Jain", role: "AI/ML Engineer" },
    { name: "Aniket Meena", role: "Full Stack Developer" },
    { name: "Kushagra Mathur", role: "AI/ML Engineer" },
    { name: "Tanish Anand", role: "Frontend Developer" },
];

export default function Aboutus() {
    return (
        <div className="bg-white select-none font-['Roboto',sans-serif]">

            {/* ================= HERO SECTION ================= */}
            <section className="relative overflow-hidden bg-white">
                {/* Decorative backgrounds */}
                <img
                    src={imgBgLeft}
                    alt=""
                    className="absolute
    left-[681px]
    top-[-199px]
    w-[759px]
    h-[1139px]
    object-cover
    opacity-100
    pointer-events-none
    select-none"
                />

                <img
                    src={imgBgRight}
                    alt=""
                    className="absolute right-[-27px] top-0 w-full h-[1308px] object-cover opacity-20 pointer-events-none"
                />

                {/* CONTENT */}
                <div className="relative z-10 max-w-[1200px] mx-auto px-8 min-h-[520px] grid grid-cols-2 items-center">

                    {/* LEFT TEXT */}
                    <div>
                        <h1 className="text-[52px] font-semibold text-[#0230a4] mb-4">
                            About Us
                        </h1>

                        <div className="w-[250px] h-[3px] bg-[#0230a4] mb-6" />

                        <p className="text-[22px] leading-relaxed max-w-[620px]">
                            The MCD Human Resource Management System (HRMS) is a centralized
                            digital platform designed to manage and streamline employee
                            operations across the Municipal Corporation of Delhi. It integrates
                            recruitment, attendance, payroll, transfers, and grievance redressal
                            into a transparent and efficient system, enabling better workforce
                            management and accountable governance.
                        </p>
                    </div>

                    {/* RIGHT ILLUSTRATION */}
                    {/* <div className="relative flex justify-end">
                        <img
                            src={imgHero}
                            alt="MCD Employees"
                            className="w-[520px] object-contain"
                        />
                    </div> */}

                </div>

                {/* Bottom wave */}
                <div className="absolute bottom-0 left-0 w-full">
                    <svg viewBox="0 0 1440 120" className="w-full">
                        <path
                            fill="#2f6fed"
                            fillOpacity="1"
                            d="M0,64L120,74.7C240,85,480,107,720,96C960,85,1200,43,1320,21.3L1440,0L1440,120L0,120Z"
                        />
                    </svg>
                </div>
            </section>

            {/* ================= MISSION & VISION ================= */}
            <section className="max-w-[1200px] mx-auto px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20">

                    {/* Mission */}
                    <div className="border border-black rounded-[18px] p-10 bg-white">
                        <h2 className="text-[48px] font-semibold text-[#0230a4] mb-6">
                            Our Mission
                        </h2>
                        <p className="text-[26px] leading-relaxed">
                            To transform human resource management within the Municipal
                            Corporation of Delhi by digitizing and integrating all core HR
                            processes into a single, reliable platform. Our mission is to
                            enhance transparency, reduce administrative delays, eliminate
                            manual inefficiencies, and empower employees and administrators
                            through data-driven decision-making.
                        </p>
                    </div>

                    {/* Vision */}
                    <div className="border border-black rounded-[18px] p-10 bg-white">
                        <h2 className="text-[48px] font-semibold text-[#0230a4] mb-6">
                            Our Vision
                        </h2>
                        <p className="text-[26px] leading-relaxed">
                            To establish a future-ready, intelligent HR ecosystem that supports
                            the Municipal Corporation of Delhi in building a skilled,
                            motivated, and well-managed workforce. We envision a transparent,
                            technology-enabled system that fosters efficiency, trust, and
                            operational excellence.
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= TEAM ================= */}
            <section className="max-w-[1200px] mx-auto px-8 py-14">
                <div className="border-[4px] border-[#0230a4] rounded-xl px-10 py-12 bg-white">
                    <h2 className="text-[52px] font-semibold text-[#0230a4] text-center mb-14">
                        Meet our Team
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-16 gap-x-24 place-items-center">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <div className="w-[160px] h-[160px] rounded-full bg-[#D9D9D9] mb-4" />
                                <h4 className="text-[30px] font-semibold text-[#0230a4] text-center">
                                    {member.name}
                                </h4>
                                <p className="text-[26px] text-[#325dcb] text-center">
                                    {member.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= TECHNOLOGIES ================= */}
            <section className="bg-[#ddebfc] py-16">
                <div className="max-w-[1200px] mx-auto px-8">
                    <h2 className="text-[52px] font-semibold text-[#0230a4] text-center mb-12">
                        Technologies Used
                    </h2>

                    <div className="h-[300px] flex items-center justify-center text-gray-500 text-xl">
                        {/* Add tech logos here */}
                        Coming Soon
                    </div>
                </div>
            </section>

        </div>
    );
}
