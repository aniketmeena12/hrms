import clsx from "clsx";
import imgArrow50495811 from "@/assets/arrow_5049581 3.png";
import img463060301C6C45F980Fb51C8600Ba4311 from "@/assets/46306030-1c6c-45f9-80fb-51c8600ba431 1 (1).png";
// import imgImage15 from "figma:asset/020f16e4208cde1525e1a105c2f1be587e76b21a.png";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function TransferUserArrowImage({ additionalClassNames = "" }) {
    return (
        <div className={clsx("size-6", additionalClassNames)}>
            <img
                src={imgArrow50495811}
                alt=""
                aria-hidden="true"
                className="size-full object-cover pointer-events-none"
            />
        </div>
    );
}
const Transferuser = () => {
    return (
        <div className="select-none">
            <div className="bg-[#ddebfc] px-4 sm:px-8 py-6">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h1
                            className="font-['Roboto:SemiBold',sans-serif] font-semibold text-4xl sm:text-5xl md:text-6xl text-[#0230a4]"
                            style={{ fontVariationSettings: "'wdth' 100" }}
                        >
                            Transfer
                        </h1>
                        <div className="w-[250px] h-[3px] bg-[#0230a4] mb-6" />
                    </div>
                </div>
            </div>
            <div className="bg-[#ddebfc] flex-1 px-4 sm:px-8 pb-8">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white border border-black rounded-xl p-4 sm:p-6 md:p-8 relative overflow-hidden">
                        <h2 className="font-['Roboto:SemiBold',sans-serif] font-semibold text-2xl sm:text-3xl text-[#0230a4] mb-6" style={{ fontVariationSettings: "'wdth' 100" }}>
                            Request Transfer
                        </h2>

                        {/* Illustration */}
                        <div className="hidden md:block absolute right-0 top-5   w-[1000px] max-w-[620px] opacity-80 pointer-events-none">
                                    <img alt="" className="w-full h-auto" src={img463060301C6C45F980Fb51C8600Ba4311} />
                                </div>
                        <div className="grid grid-cols-1  md:grid-cols-2 gap-4 sm:gap-6 relative z-10">
                            {/* Transfer Type */}
                            <div className="col-span-1 md:col-span-2">
                                <label className="font-['Roboto:SemiBold',sans-serif] font-semibold text-lg sm:text-xl text-[#0230a4] mb-2 block" style={{ fontVariationSettings: "'wdth' 100" }}>
                                    Transfer Type
                                </label>
                                <Select>
                                    <SelectTrigger className="w-2/4 cursor-pointer bg-white border border-black rounded-lg px-4 h-auto py-2.5 font-['Roboto:Regular',sans-serif] text-[#8b8c90] text-base sm:text-lg [&>svg]:hidden" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        <SelectValue placeholder="Regular transfer" />
                                        <TransferUserArrowImage additionalClassNames="ml-auto" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="regular">Regular transfer</SelectItem>
                                        <SelectItem value="medical">Medical transfer</SelectItem>
                                        <SelectItem value="administrative">Administrative transfer</SelectItem>
                                        <SelectItem value="promotion">Promotion transfer</SelectItem>
                                    </SelectContent>
                                </Select>
                                
                            </div>

                            {/* Current Zone */}
                            <div className="col-span-1 md:col-span-1">
                                <label className="font-['Roboto:SemiBold',sans-serif] font-semibold text-lg sm:text-xl text-[#0230a4] mb-2 block" style={{ fontVariationSettings: "'wdth' 100" }}>
                                    Current Zone
                                </label>
                                <Select>
                                    <SelectTrigger className="w-full cursor-pointer bg-white border border-black rounded-lg px-4 h-auto py-2.5 font-['Roboto:Regular',sans-serif] text-[#8b8c90] text-base sm:text-lg [&>svg]:hidden" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        <SelectValue placeholder="Karol Bagh zone" />
                                        <TransferUserArrowImage additionalClassNames="ml-auto" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="karol-bagh">Karol Bagh zone</SelectItem>
                                        <SelectItem value="rohini">Rohini zone</SelectItem>
                                        <SelectItem value="najafgarh">Najafgarh zone</SelectItem>
                                        <SelectItem value="central">Central zone</SelectItem>
                                        <SelectItem value="south">South zone</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Desired Zone */}
                            <div>

                            </div>
                            {/* Reason for Transfer */}
                           
                            <div className="col-span-1 md:col-span-1">
                                <label className="font-['Roboto:SemiBold',sans-serif] font-semibold text-lg sm:text-xl text-[#0230a4] mb-2 block" style={{ fontVariationSettings: "'wdth' 100" }}>
                                    Desired Zone
                                </label>
                                <Select>
                                    <SelectTrigger className="w-full cursor-pointer bg-white border border-black rounded-lg px-4 h-auto py-2.5 font-['Roboto:Regular',sans-serif] text-[#8b8c90] text-base sm:text-lg [&>svg]:hidden" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        <SelectValue placeholder="Nirman Vihar zone" />
                                        <TransferUserArrowImage additionalClassNames="ml-auto" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="nirman-vihar">Nirman Vihar zone</SelectItem>
                                        <SelectItem value="karol-bagh">Karol Bagh zone</SelectItem>
                                        <SelectItem value="rohini">Rohini zone</SelectItem>
                                        <SelectItem value="najafgarh">Najafgarh zone</SelectItem>
                                        <SelectItem value="central">Central zone</SelectItem>
                                        <SelectItem value="south">South zone</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="col-span-1 md:col-span-1">
                                <label className="font-['Roboto:SemiBold',sans-serif] font-semibold text-lg sm:text-xl text-[#0230a4] mb-2 block" style={{ fontVariationSettings: "'wdth' 100" }}>
                                    Reason for Transfer
                                </label>
                                <Select>
                                    <SelectTrigger className="w-full cursor-pointer bg-white border border-black rounded-lg px-4 h-auto py-2.5 font-['Roboto:Regular',sans-serif] text-[#8b8c90] text-base sm:text-lg [&>svg]:hidden" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        <SelectValue placeholder="Select Reason" />
                                        <TransferUserArrowImage additionalClassNames="ml-auto" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="personal">Personal reasons</SelectItem>
                                        <SelectItem value="health">Health reasons</SelectItem>
                                        <SelectItem value="family">Family circumstances</SelectItem>
                                        <SelectItem value="career">Career development</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {/* Empty space for alignment */}
                            <div className="hidden md:block col-span-1"></div>

                            {/* Additional Details */}
                            <div className="col-span-1 md:col-span-2">
                                <label className="font-['Roboto:SemiBold',sans-serif] font-semibold text-lg sm:text-xl text-[#0230a4] mb-2 block" style={{ fontVariationSettings: "'wdth' 100" }}>
                                    Additional Details
                                </label>
                                <input
                                    type="text"
                                    placeholder="Provide any additional information here..."
                                    className="w-full bg-white border border-black rounded-lg px-4 py-2.5 font-['Roboto:Regular',sans-serif] text-[#8b8c90] text-base sm:text-lg"
                                    style={{ fontVariationSettings: "'wdth' 100" }}
                                />
                            </div>

                            {/* Attach Document */}
                            <div className="col-span-1 md:col-span-2">
                                <div className="bg-white border border-black rounded-lg p-4">
                                    <label className="font-['Roboto:SemiBold',sans-serif] font-semibold text-lg sm:text-xl text-[#0230a4] mb-1 block" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        Attach Document (Optional)
                                    </label>
                                    <p className="font-['Roboto:Regular',sans-serif] font-normal text-sm sm:text-base text-[#8b8c90]" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        Upload upto 5 MB (pdf, doc)
                                    </p>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="col-span-1 md:col-span-2 flex justify-end">
                                <button className="bg-[#0230a4] rounded-2xl px-8 py-3 hover:bg-[#0230a4]/90 transition-colors">
                                    <p className="font-['Roboto:SemiBold',sans-serif] font-semibold text-xl sm:text-2xl text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
                                        Submit request
                                    </p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Transferuser
