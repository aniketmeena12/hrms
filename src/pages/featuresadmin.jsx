import imgFaq176533241 from "@/assets/";
import imgClient100648361 from "@/assets/";
import imgBadReview73315971 from "@/assets/";
import imgDashboard94732731 from "@/assets/";
import imgCosts14582171 from "@/assets/";
import imgLeftRightArrows100681941 from "@/assets/";
import imgCandidate91669601 from "@/assets/";
import imgCalendar176459871 from "@/assets/";
import imgInsurance2 from "@/assets/";

export default function App() {
  const features = [
    {
      title: "Recruitment",
      image: imgCandidate91669601,
      alt: "Recruitment icon",
    },
    {
      title: "Attendance",
      image: imgCalendar176459871,
      alt: "Attendance icon",
    },
    {
      title: "Transfers",
      image: imgLeftRightArrows100681941,
      alt: "Transfers icon",
    },
    {
      title: "Payroll",
      image: imgCosts14582171,
      alt: "Payroll icon",
    },
    {
      title: "Performance",
      image: imgDashboard94732731,
      alt: "Performance icon",
    },
    {
      title: "Grievance",
      image: imgBadReview73315971,
      alt: "Grievance icon",
    },
  ];

  const bottomButtons = [
    {
      title: "Policies & Guidelines",
      icon: imgInsurance2,
      bgColor: "bg-[#0230a4]",
    },
    {
      title: "Help & Support",
      icon: imgClient100648361,
      bgColor: "bg-[#0230a4]",
    },
    {
      title: "FAQs",
      icon: imgFaq176533241,
      bgColor: "bg-[#ed9200]",
    },
  ];

  return (
    <div className="min-h-screen select-none bg-white font-['Roboto',sans-serif]">
      {/* Header */}
      <header className="bg-[#0230a4] text-white px-4 md:px-6 lg:px-12 py-3">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
          <div>
            <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold">
              MCD HRMS Portal
            </h1>
            <p className="text-base md:text-lg lg:text-xl font-light">
              Municipal Corporation of Delhi
            </p>
          </div>
          <nav className="flex gap-3 md:gap-6 self-end md:self-auto">
            <a href="#home" className="text-lg md:text-xl lg:text-2xl font-medium hover:underline">
              Home
            </a>
            <a href="#about" className="text-lg md:text-xl lg:text-2xl font-medium hover:underline">
              About us
            </a>
          </nav>
        </div>
      </header>

      {/* Features Section */}
      <section className="bg-[#ddebfc] px-4 md:px-6 lg:px-12 py-8 md:py-10 lg:py-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0230a4] mb-6 md:mb-8 lg:mb-10">
            Features
          </h2>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border border-black rounded-[10px] overflow-hidden flex flex-col"
              >
                {/* Icon Container */}
                <div className="flex items-center justify-center p-5 md:p-6 lg:p-7 flex-1">
                  <img
                    src={feature.image}
                    alt={feature.alt}
                    className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain"
                  />
                </div>
                {/* Title Bar */}
                <div className="bg-[#0230a4] text-white text-center py-4 md:py-4">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                    {feature.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Buttons Section */}
      <section className="px-4 md:px-6 lg:px-12 py-8 md:py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {bottomButtons.map((button, index) => (
            <button
              key={index}
              className={`${button.bgColor} text-white rounded-[20px] py-4 md:py-5 px-4 flex items-center justify-center gap-3 hover:opacity-90 transition-opacity`}
            >
              <img
                src={button.icon}
                alt={button.title}
                className="w-10 h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 object-contain"
              />
              <span className="text-lg md:text-xl lg:text-2xl font-semibold">
                {button.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0230a4] h-40 md:h-48 lg:h-64"></footer>
    </div>
  );
}