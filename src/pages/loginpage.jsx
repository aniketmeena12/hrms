import imgFaq176533241 from "../assets/faq_17653324 1.png";
import imgClient100648361 from "../assets/client_10064836 1.png";
import imgInsurance2 from "../assets/insurance 1.png";
import imgImage23 from "../assets/image 23.png";
import imgImage24 from "../assets/employee1.png";
import { useState } from "react";
import { ChevronDown, Lock, Shield, User, Users } from "lucide-react";

export default function LoginPage({ onNavigateHome }) {
    const [loginType, setLoginType] = useState("employee");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        console.log("Login attempt:", { loginType, username, password });
    };

    return (
        <div className="bg-white min-h-screen w-full select-none overflow-x-hidden">
            {/* Login Section */}
            <section className="relative min-h-[700px] flex items-center justify-center">
                <img src={imgImage23} className="absolute inset-0 w-full h-full object-cover" />

                <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
                    <div className="flex justify-center mb-6">
                        <img src={imgImage24} className="w-36 h-28 rounded-full" />
                    </div>

                    <h2 className="text-center text-2xl font-semibold text-gray-700 mb-6">
                        Select Login Option
                    </h2>

                    <form onSubmit={handleLogin} className="space-y-4">
                        {/* Login Type */}
                        {/* Login Type Dropdown */}
                        <div className="relative mb-4">
                            <button
                                type="button"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 flex items-center justify-between hover:bg-gray-100 transition"
                            >
                                <div className="flex items-center gap-2">
                                    {loginType === "employee" ? <Users size={18} /> : <Shield size={18} />}
                                    {loginType === "employee" ? "Employee Login" : "Admin Login"}
                                </div>
                                <ChevronDown size={18} />
                            </button>

                            {/* Dropdown Menu */}
                            <div
                                className={`overflow-hidden transition-all duration-200
      ${isDropdownOpen ? "max-h-40 mt-2" : "max-h-0"}
    `}
                            >
                                <div className="bg-white border border-gray-200 rounded-lg shadow">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setLoginType("employee");
                                            setIsDropdownOpen(false);
                                        }}
                                        className="w-full px-4 py-3 flex items-center gap-2 hover:bg-blue-50 text-left"
                                    >
                                        <Users size={18} /> Employee Login
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setLoginType("admin");
                                            setIsDropdownOpen(false);
                                        }}
                                        className="w-full px-4 py-3 flex items-center gap-2 hover:bg-blue-50 text-left"
                                    >
                                        <Shield size={18} /> Admin Login
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Username */}
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                            <input
                                type="text"
                                placeholder="ID / Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full border rounded-lg pl-10 pr-4 py-3"
                            />
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border rounded-lg pl-10 pr-4 py-3"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold"
                        >
                            Login
                        </button>

                        <div className="text-center">
                            <a href="#" className="text-blue-500 hover:underline">
                                Forgot Password?
                            </a>
                        </div>
                    </form>
                </div>
            </section>

            {/* Action Buttons */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
                    <button className="bg-[#0230a4] p-6 rounded-xl flex gap-4 items-center text-white">
                        <img src={imgInsurance2} className="w-12 h-12" />
                        Policies & Guidelines
                    </button>

                    <button className="bg-[#0230a4] p-6 rounded-xl flex gap-4 items-center text-white">
                        <img src={imgClient100648361} className="w-12 h-12" />
                        Help & Support
                    </button>

                    <button className="bg-[#ed9200] p-6 rounded-xl flex gap-4 items-center text-white">
                        <img src={imgFaq176533241} className="w-12 h-12" />
                        FAQs
                    </button>
                </div>
            </section>
        </div>
    );
}
