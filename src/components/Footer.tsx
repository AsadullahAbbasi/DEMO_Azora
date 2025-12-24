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
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function YouTubeIcon() {
    return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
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

                        </form>
                    </div>
                </div>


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
