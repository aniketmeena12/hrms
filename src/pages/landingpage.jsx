import imgFaq176533241 from "../assets/faq_17653324 1.png";
import imgClient100648361 from "../assets/client_10064836 1.png";
import imgChatGptImageJan62026030523Pm1 from "../assets/ChatGPT Image Jan 6, 2026, 03_05_23 PM 1.png";
// import imgChatGptImageJan62026044443Pm1 from "../assets/ChatGPT Image Jan 6, 2026, 04_44_43 PM 1.png";
import imgInsurance1 from "../assets/insurance 1.png";

export default function LandingPage({ onNavigateLogin }) {
  return (
    <div>
      <section className="relative overflow-hidden select-none bg-gradient-to-r from-[#eaf2ff] via-white to-[#f5f9ff]">
        {/* Right Illustration */}
        <div className="absolute top-0 right-0 h-full w-full pointer-events-none hidden sm:flex items-center justify-end">
          <img
            src={imgChatGptImageJan62026030523Pm1}
            alt="Employees Illustration"
            className="h-full max-h-[90%] w-auto object-contain"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h2 className="font-semibold text-[#0230a4] text-3xl md:text-5xl mb-4">
              Welcome to MCD HRMS Portal
            </h2>

            <div className="w-[700px] h-[3px] bg-[#0230a4] mb-6" />

            <p className="font-medium text-black text-xl md:text-3xl">
              Streamlining Workforce Management for Delhi Municipal Corporation
            </p>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-[120px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0,64L60,69.3C120,75,240,85,360,90.7C480,96,600,96,720,85.3C840,75,960,53,1080,42.7C1200,32,1320,32,1380,32L1440,32L1440,120L0,120Z"
              fill="#ddebfc"
            />
          </svg>
        </div>
      </section>


      {/* Updates & Announcements */}
      <section className="bg-[#ddebfc] py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-md">
            <h3 className="font-semibold text-[#0230a4] text-3xl mb-4">
              Latest Updates
            </h3>
            <div className="w-full h-px bg-black mb-6" />
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-md">
            <h3 className="font-semibold text-[#0230a4] text-3xl mb-4">
              Announcements
            </h3>
            <div className="w-full h-px bg-black mb-6" />
          </div>
        </div>
      </section>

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
  );
}