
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
    <footer className="bg-[#101827] text-gray-300">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="text-3xl font-extrabold text-white">
              Beche<span className="text-[#16a085]">Daw</span>.
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Buy and sell anything with ease. BecheDaw connects buyers
              and sellers to make online shopping simple, secure and convenient.
            </p>

            <div className="mt-6 flex gap-3">
              {[
                { icon: <FaFacebookF />, href: "#" },
                { icon: <FaInstagram />, href: "#" },
                { icon: <FaLinkedinIn />, href: "#" },
                { icon: <FaXTwitter />, href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#16a085]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-4 text-sm">
              {[
                ["Home", "/"],
                ["Browse Listings", "/browse-listings"],
                ["Categories", "/categories"],
                ["About Us", "/about"],
                ["Contact Us", "/contact"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="transition hover:pl-1 hover:text-[#16a085]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Users */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              For Users
            </h3>
            <ul className="space-y-4 text-sm">
              {[
                ["Create Account", "/register"],
                ["Sign In", "/login"],
                ["My Dashboard", "/dashboard"],
                ["Sell an Item", "/dashboard/seller"],
                ["My Profile", "/profile"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="transition hover:pl-1 hover:text-[#16a085]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Contact Us
            </h3>

            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <MdLocationOn className="mt-1 shrink-0 text-xl text-[#16a085]" />
                <span>Bangladesh</span>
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
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-sm sm:flex-row">
          <p className="text-gray-400">
            © {new Date().getFullYear()} BecheDaw. All rights reserved.
          </p>

          <div className="flex gap-6">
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
