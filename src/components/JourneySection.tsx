import imgImage67 from "figma:asset/21a6be253fb14ba0748b3310c64b39b8ff20bbf9.png";

export default function JourneySection() {
    return (
        <section className="bg-[#26262b] text-white py-20 border-t border-[#e5e5e5]/20">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="mb-12">
                    <h2 className="mb-4">Your Setapp journey.</h2>
                    <p className="text-lg opacity-90">
                        Type in your task into Setapp search and get instant app<br />
                        recommendations.
                    </p>
                </div>

                <div className="bg-[#844461] rounded-2xl overflow-hidden">
                    <div className="relative aspect-[16/9] md:aspect-[21/9]">
                        <img
                            src={imgImage67}
                            alt="Setapp journey testimonial"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
