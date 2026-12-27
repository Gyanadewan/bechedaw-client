
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#101827] text-gray-300">
      <div className="pointer-events-none absolute -top-32 left-1/4 h-64 w-64 rounded-full bg-[#16a085]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="text-3xl font-extrabold tracking-tight text-white">
              Beche<span className="text-[#16a085]">Daw</span>.
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Buy and sell anything with ease. BecheDaw connects buyers
              and sellers to make online shopping simple, secure and convenient.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex gap-3">
              {[
                { icon: <FaFacebookF />, href: "#", label: "Facebook" },
                { icon: <FaInstagram />, href: "#", label: "Instagram" },
                { icon: <FaLinkedinIn />, href: "#", label: "LinkedIn" },
                { icon: <FaXTwitter />, href: "#", label: "X" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#16a085] hover:bg-[#16a085] hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">
              {[
                ["Home", "/"],
                ["Browse Listings", "/browse-listings"],
                ["How It Works", "/how-it-works"],
                ["About Us", "/about"],
                ["Contact Us", "/contact"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="inline-flex transition-all duration-300 hover:translate-x-1 hover:text-[#16a085]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Users */}
          <div>
            <h3 className="mb-6 text-base font-bold text-white">
              For Users
            </h3>

            <ul className="space-y-4 text-sm">
              {[
                ["Create Account", "/sign-up"],
                ["Sign In", "/sign-in"],
                ["My Dashboard", "/dashboard"],
                ["Sell an Item", "/dashboard/seller"],
                ["My Profile", "/profile"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="inline-flex transition-all duration-300 hover:translate-x-1 hover:text-[#16a085]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-bold text-white">
              Contact Us
            </h3>

            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <MdLocationOn className="mt-0.5 shrink-0 text-xl text-[#16a085]" />
                <span className="leading-6">Bangladesh</span>
              </li>

              <li className="flex items-center gap-3">
                <MdEmail className="shrink-0 text-xl text-[#16a085]" />
                <span>support@bechedaw.com</span>
              </li>

              <li className="flex items-center gap-3">
                <MdPhone className="shrink-0 text-xl text-[#16a085]" />
                <span>+880 1XXXXXXXXX</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center text-sm sm:flex-row">
          <p className="text-gray-400">
            © {new Date().getFullYear()} BecheDaw. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/privacy" className="transition hover:text-[#16a085]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-[#16a085]">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
