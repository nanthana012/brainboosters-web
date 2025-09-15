import React from 'react'
import Image from "next/image";
import { Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

function HeroPhone() {
  return (
    <div className="md:hidden">
        <div className="container1">
          <div className="w-full mt-12 mb-4">
            <h1 className="text-2xl blue-clr font-semibold leading-10">
              Hi, I&apos;m Muthumanickam.
            </h1>
            <h2 className="text-2xl font-[200] leading-8">
              I&apos;m a creator, volunteer
              <br /> and the founder of <br />
              Brain Boosters
            </h2>
          </div>
          <div className="w-full">
            <Image
              src="/Founder/founder.webp"
              alt={""}
              width={450}
              height={660}
            />
          </div>
        </div>
        <div className="container1 bg-[#ECF6FC] py-12 -mt-64">
          <div className="flex gap-3 items-center mb-5 mt-56">
            <Linkedin
              fill="#A27979"
              className="text-[#A27979] w-11 h-11 border-4 ml-0.5 p-1 border-[#A27979] rounded-lg"
            />
            <Link href="#" className="text-lg text-black">
              @MuthuManickamNatarajan
            </Link>
          </div>
          <div className="flex gap-3 items-center">
            <Instagram className="text-[#A27979] w-12 h-12" />
            <Link href="#" className="text-lg text-black">
              @MuthuManickam
            </Link>
          </div>
        </div>
      </div>
  )
}

export default HeroPhone
