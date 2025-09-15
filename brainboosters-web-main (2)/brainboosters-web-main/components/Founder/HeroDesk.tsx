import React from "react";
import Image from "next/image";
import { Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

function HeroDesk() {
  return (
    <div className="hidden md:block">
      <div className="min-h-[100vh] container1 flex flex-col-reverse md:flex-row">
        <div className="mt-28 w-full md:w-3/5">
          <h1 className="text-2xl md:text-3xl lg:text-5xl blue-clr font-semibold leading-16">
            Hi, I&apos;m Muthumanickam.
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-[200] leading-16">
            I&apos;m a creator, volunteer
            <br /> and the founder of <br />
            Brain Boosters
          </h2>
        </div>
        <div className="w-full md:w-2/5 flex justify-end mt-[17vh]">
          <Image
            src="/Founder/founder.webp"
            alt={""}
            width={450}
            height={660}
          />
        </div>
      </div>
      <div className="container1 bg-[#ECF6FC] h-[55vh] -mt-[50vh]">
        <div className="flex gap-3 items-center mb-5">
          <Linkedin
            fill="#A27979"
            className="text-[#A27979] w-11 h-11 border-4 ml-0.5 p-1 border-[#A27979] rounded-lg"
          />
          <Link href="#" target="_blank" className="text-lg text-black">
            @MuthuManickamNatarajan
          </Link>
        </div>
        <div className="flex gap-3 items-center">
          <Instagram className="text-[#A27979] w-12 h-12" />
          <Link href="#" target="_blank" className="text-lg text-black">
            @MuthuManickam
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HeroDesk;
