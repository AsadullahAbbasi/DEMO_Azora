import svgPaths from "../imports/svg-yw6h6olomx";

interface TestimonialCardProps {
  quote: string;
  author: string;
  handle: string;
  bgColor: string;
}

function TestimonialCard({ quote, author, handle, bgColor }: TestimonialCardProps) {
  return (
    <div className={`${bgColor} rounded-2xl p-8 md:p-10 min-h-[320px] flex flex-col justify-between text-white`}>
      <blockquote className="text-xl md:text-2xl mb-8">{quote}</blockquote>
      <div>
        <div className="mb-1">{author}</div>
        <div className="opacity-60">{handle}</div>
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <div className="w-12 h-12 opacity-90">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <path clipRule="evenodd" d={svgPaths.p27d8b2f0} fill="#D41792" fillRule="evenodd" />
      </svg>
    </div>
  );
}

export default function TestimonialsSection() {
  const testimonials: TestimonialCardProps[] = [
    {
      quote: "Setapp is an App Store on steroids. You have access to all those paid apps but with just one subscription!",
      author: "John Smith",
      handle: "@johnsmith",
      bgColor: "bg-[#384c75]",
    },
    {
      quote: "I love how easy it is to discover new apps that actually solve my problems. Best investment for my Mac!",
      author: "Sarah Johnson",
      handle: "@sarahj",
      bgColor: "bg-[#c49a6c]",
    },
    {
      quote: "As a developer, having instant access to all these professional tools without managing licenses is amazing.",
      author: "Mike Chen",
      handle: "@mikechen",
      bgColor: "bg-[#844461]",
    },
  ];

  return (
    <section className="bg-[#f5f5f7] text-[#1a1a1f] py-20 pb-48">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="mb-12">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold">Setapp in your words.</h2>
          <div className="flex items-center gap-3">
            <p className="text-lg text-[#1a1a1f]/80">Share your story and tag us</p>
            <InstagramIcon />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-12">
          {[...Array(5)].map((_, i) => (
            <button
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${i === 0 ? "bg-[#1a1a1f] w-8" : "bg-[#1a1a1f]/30"
                }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
