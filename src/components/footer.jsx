import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#0230a4] py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h4 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-white text-lg mb-4" style={{ fontVariationSettings: "'wdth' 100" }}>
                About MCD HRMS
              </h4>
              <p className="font-['Roboto:Light',sans-serif] text-white/80 text-sm leading-relaxed" style={{ fontVariationSettings: "'wdth' 100" }}>
                The Municipal Corporation of Delhi HRMS Portal streamlines workforce management and employee services across all departments.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-white text-lg mb-4" style={{ fontVariationSettings: "'wdth' 100" }}>
                Quick Links
              </h4>
              <ul className="space-y-2">
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>Employee Portal</a></li>
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>Leave Management</a></li>
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>Payroll Services</a></li>
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>Reports</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-white text-lg mb-4" style={{ fontVariationSettings: "'wdth' 100" }}>
                Resources
              </h4>
              <ul className="space-y-2">
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>Help Center</a></li>
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>User Guide</a></li>
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>FAQs</a></li>
                <li><a href="#" className="font-['Roboto:Light',sans-serif] text-white/80 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>Contact Support</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-white text-lg mb-4" style={{ fontVariationSettings: "'wdth' 100" }}>
                Contact Us
              </h4>
              <ul className="space-y-2">
                <li className="font-['Roboto:Light',sans-serif] text-white/80 text-sm" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Municipal Corporation of Delhi
                </li>
                <li className="font-['Roboto:Light',sans-serif] text-white/80 text-sm" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Email: hrms@mcd.gov.in
                </li>
                <li className="font-['Roboto:Light',sans-serif] text-white/80 text-sm" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Helpline: 1800-XXX-XXXX
                </li>
                <li className="font-['Roboto:Light',sans-serif] text-white/80 text-sm" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Mon-Fri: 9:00 AM - 6:00 PM
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="font-['Roboto:Light',sans-serif] text-white/60 text-sm text-center md:text-left" style={{ fontVariationSettings: "'wdth' 100" }}>
                © 2026 Municipal Corporation of Delhi. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="font-['Roboto:Light',sans-serif] text-white/60 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Privacy Policy
                </a>
                <a href="#" className="font-['Roboto:Light',sans-serif] text-white/60 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Terms of Service
                </a>
                <a href="#" className="font-['Roboto:Light',sans-serif] text-white/60 text-sm hover:text-white transition-colors" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Accessibility
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
