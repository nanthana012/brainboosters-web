import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, MapPin } from "lucide-react";

function Footer() {
  return (
    <div className="bg-[#ECF6FC] px-[5%] py-6 md:py-8 flex flex-col gap-4">
      <div className="flex flex-col justify-between items-center md:flex-row">
        <Image
          src="/SVG/BBlogo.svg"
          alt=""
          width={450}
          height={30}
          className="mb-4 md:mb-0"
        />
        <div className="flex flex-col justify-center items-center gap-5">
          <div className="flex justify-between items-center md:w-[485px]">
            <div></div>
            <Image
              src="/SVG/BBLogoMark.svg"
              alt=""
              width={150}
              height={30}
              className="hidden md:block ml-16"
            />
            <div className="flex md:flex-col justify-center items-center gap-5">
              <Link target="_blank" href="#">
                <Facebook
                  width={30}
                  height={30}
                  className="hover:text-[#3da0e1] transition-colors duration-200 ease-in-out text-white 
            bg-[#3da0e1] hover:bg-transparent hover:border hover:border-[#3da0e1] w-10 h-10 p-1.5 rounded"
                />
              </Link>
              <Link target="_blank" href="#">
                <Instagram
                  width={30}
                  height={30}
                  className="hover:text-[#3da0e1] transition-colors duration-200 ease-in-out text-white 
            bg-[#3da0e1] hover:bg-transparent hover:border hover:border-[#3da0e1] w-10 h-10 p-1.5 rounded"
                />
              </Link>
              <Link target="_blank" href="#">
                <Linkedin
                  width={30}
                  height={30}
                  className="hover:text-[#3da0e1] transition-colors duration-200 ease-in-out text-white 
            bg-[#3da0e1] hover:bg-transparent hover:border hover:border-[#3da0e1] w-10 h-10 p-1.5 rounded"
                />
              </Link>
            </div>
          </div>

          <ul className="flex flex-col gap-3 md:gap-5 text-xl text-[#e5a342] font-semibold cursor-pointer md:flex-row items-center justify-end md:w-[485px]">
            <li className="hover:text-[#3da0e1] transition-colors duration-200 ease-in-out text-base">
              <Link href="/#about-us">About</Link>
            </li>
            <li className="hover:text-[#3da0e1] transition-colors duration-200 ease-in-out text-base">
              <Link href="/#testimonials">Testimonials</Link>
            </li>
            <li className="hover:text-[#3da0e1] transition-colors duration-200 ease-in-out text-base">
              <Link href="/founder-s-story">Founder&apos;s Story</Link>
            </li>
            <Link
              href="https://maps.app.goo.gl/GDnpwxLoirsC4ZET7"
              target="_blank"
            >
              <li className="flex gap-1 items-center btn">
                Reach Us
                <MapPin />
              </li>
            </Link>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center md:justify-between border-t border-[#686868] pt-3 gap-4">
        <div>© 2025 Brain Boosters. All rights reserved.</div>
        <div className="flex items-center gap-2">
          <h2>Powered By</h2>
          <Link href={"https://www.zingbizz.com/"} target="_blank">
            <Image
            src="/SVG/ZB-logo.svg"
            alt="ZingBizz"
            height={30}
            width={100}
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Footer;
