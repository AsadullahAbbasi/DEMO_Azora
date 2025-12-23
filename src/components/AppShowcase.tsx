import imgIconCmmPng from "figma:asset/2ea3dc225416273459df81ca06ad426d29a3cb56.png";
import imgCmmBig2XPng from "figma:asset/8a5203ae86e579ee7c833ad32903a8952c6f32f6.png";
import imgCoderunner2XPng from "figma:asset/5ecec2c860e197b0c252693fa559e428bb28dd4a.png";
import imgIconCoderunnerPng from "figma:asset/5c27d428a3e97ddc13f8ebcef94454f36d2aab18.png";
import imgIconMeeterPng from "figma:asset/daecfd6fc447d2a6b62fc72cbb5af2c7ac6bee48.png";
import imgMeeter2XPng from "figma:asset/bbd80a807180e55dbcc9d6024b7149e4b93f276f.png";

interface AppCardProps {
  icon: string;
  title: string;
  description: string;
  screenshot: string;
  bgColor: string;
}

function AppCard({ icon, title, description, screenshot, bgColor }: AppCardProps) {
  return (
    <div className={`${bgColor} rounded-2xl overflow-hidden flex flex-col`}>
      <div className="p-12 md:p-16">
        <img src={icon} alt="" className="w-20 h-20 mb-6" />
        <h3 className="mb-3">{title}</h3>
        <p className="text-lg opacity-90">{description}</p>
      </div>
      <div className="mt-auto">
        <img src={screenshot} alt={title} className="w-full" />
      </div>
    </div>
  );
}

export default function AppShowcase() {
  const apps: AppCardProps[] = [
    {
      icon: imgIconCmmPng,
      title: "Keep your Mac clean",
      description: "Fast and safe cleaning. All in one app that just works.",
      screenshot: imgCmmBig2XPng,
      bgColor: "bg-[#df96ae]",
    },
    {
      icon: imgIconCoderunnerPng,
      title: "Write code in a click",
      description: "Edit and run code in multiple languages without losing focus",
      screenshot: imgCoderunner2XPng,
      bgColor: "bg-[#384c75]",
    },
    {
      icon: imgIconMeeterPng,
      title: "Join meetings in a click",
      description: "Quickly access links to your meetings from menu bar",
      screenshot: imgMeeter2XPng,
      bgColor: "bg-[#384c75]",
    },
  ];

  return (
    <section className="bg-[#26262b] text-white py-20 border-t border-[#e5e5e5]/20">
      <div className="max-w-[1200px] mx-auto px-5">
        {/* Large featured app */}
        <div className="mb-5">
          <AppCard {...apps[0]} />
        </div>

        {/* Two column grid */}
        <div className="grid md:grid-cols-2 gap-5">
          <AppCard {...apps[1]} />
          <AppCard {...apps[2]} />
        </div>

        {/* View all button */}
        <div className="flex justify-center mt-16">
          <button className="flex items-center gap-3 text-white hover:opacity-80 transition-opacity">
            <svg className="w-7 h-5" fill="none" viewBox="0 0 27 21">
              <path d="M1.5 10.5H25.5M25.5 10.5L15.75 1.5M25.5 10.5L15.75 19.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-xl tracking-wider">View all superpowers</span>
          </button>
        </div>
      </div>
    </section>
  );
}
