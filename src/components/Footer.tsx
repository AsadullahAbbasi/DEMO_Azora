import svgPaths from "../imports/svg-yw6h6olomx";

function FacebookIcon() {
    return (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 9 18">
            <path d={svgPaths.p177592f2} />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg className="w-7 h-7" fill="white" viewBox="0 0 26 26">
            <path d={svgPaths.p1d885500} />
        </svg>
    );
}

function TwitterIcon() {
    return (
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="12" fill="#1DA1F2" />
        </svg>
    );
}

function YouTubeIcon() {
    return (
        <svg className="w-7 h-7" fill="white" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="12" fill="#FF0000" />
        </svg>
    );
}

export default function Footer() {
    const productLinks = [
        "Setapp for Mac",
        "Setapp for iOS",
        "Setapp for teams",
        "Pricing",
        "All apps",
        "For vendors",
    ];

    const aboutLinks = [
        "About Setapp",
        "Blog",
        "Press",
        "Partnership",
        "Privacy",
        "Terms",
    ];

    const supportLinks = [
        "Help",
        "Contact",
        "Community",
    ];

    return (
        <footer className="bg-[#26262b] text-white py-16">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Product */}
                    <div>
                        <h3 className="mb-6 text-sm tracking-wider opacity-60">PRODUCT</h3>
                        <ul className="space-y-3">
                            {productLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:opacity-70 transition-opacity">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* About */}
                    <div>
                        <h3 className="mb-6 text-sm tracking-wider opacity-60">ABOUT</h3>
                        <ul className="space-y-3">
                            {aboutLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:opacity-70 transition-opacity">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="mb-6 text-sm tracking-wider opacity-60">SUPPORT</h3>
                        <ul className="space-y-3">
                            {supportLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:opacity-70 transition-opacity">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="mb-6 text-sm tracking-wider opacity-60">NEWSLETTER</h3>
                        <p className="mb-4 opacity-80">
                            Get updates on new apps and exclusive deals
                        </p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="flex-1 px-4 py-2 rounded bg-white/10 border border-white/20 focus:outline-none focus:border-white/40"
                            />
                            <button
                                type="submit"
                                className="px-6 py-2 bg-white text-[#26262b] rounded hover:bg-gray-200 transition-colors"
                            >
                                →
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-6">
                        <span className="opacity-60">© 2025 Setapp</span>
                        <div className="flex items-center gap-4">
                            <a href="#" aria-label="Facebook" className="hover:opacity-70 transition-opacity">
                                <FacebookIcon />
                            </a>
                            <a href="#" aria-label="Instagram" className="hover:opacity-70 transition-opacity">
                                <InstagramIcon />
                            </a>
                            <a href="#" aria-label="Twitter" className="hover:opacity-70 transition-opacity">
                                <TwitterIcon />
                            </a>
                            <a href="#" aria-label="YouTube" className="hover:opacity-70 transition-opacity">
                                <YouTubeIcon />
                            </a>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 opacity-60">
                        <span>English</span>
                        <span>USD</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
