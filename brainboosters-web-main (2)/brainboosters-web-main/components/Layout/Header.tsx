"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed bg-white w-full z-50 transition-all duration-300 ${
        isScrolled ? "shadow-md py-2" : "py-1"
      }`}
    >
      <div className="px-4 md:px-20">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/SVG/BBlogo.svg"
                alt={"BRAIN BOOSTERS"}
                width={250}
                height={50}
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/#about-us"
              className="hover:text-[#3DA1E1] 
            transition-colors ease-in-out duration-200"
            >
              About
            </Link>
            <Link
              href="/#testimonials"
              className="hover:text-[#3DA1E1]
             transition-colors ease-in-out duration-200"
            >
              Testimonials
            </Link>
            <Link
              href="/founder-s-story"
              className="hover:text-[#3DA1E1]
             transition-colors ease-in-out duration-200"
            >
              Founder&apos;s Story
            </Link>
            <Link
              href="#"
              className="btn hover:shadow-lg transition-all ease-in-out duration-200"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white absolute top-16 left-0 right-0 shadow-md py-4 px-6">
            <div className="flex flex-col space-y-4">
              <Link
                href="/#about-us"
                className="font-medium hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/#testimonials"
                className="font-medium hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Testimonials
              </Link>
              <Link
                href="/founder-s-story"
                className="font-medium hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Founder&apos;s Story
              </Link>
              <div className="pt-4 border-t border-gray-200">
                <Link
                  href="#"
                  className="block w-full text-center mt-3 btn"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
