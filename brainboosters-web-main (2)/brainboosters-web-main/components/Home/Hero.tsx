"use client";

import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="container1 max-w-[140rem] mx-auto">
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-12 mt-10 md:mt-8">
        {/* Left Side: Text Content */}
        <div className="flex-1 text-center md:text-left md:w-1/2 space-y-8">
          <h1 className="text-3xl pt-4 md:text-5xl font-bold leading-relaxed">
            Empowering Students.
            <br />
            Anywhere. Anytime.
          </h1>
          {/* for mobile */}
          <div className="flex gap-4 md:hidden w-screen justify-center">
            <Image
              src="/Home/hero-image.png"
              alt="Students"
              width={500}
              height={500}
              className="px-4"
            />
          </div>
          <p className="text-lg max-w-xl mx-auto md:mx-0 px-4">
            Bridging the gap between ambition and opportunity by connecting
            students with India&apos;s best coaching centres,
            <span className="blue-clr font-semibold"> affordably</span> and
            <span className="blue-clr font-semibold"> accessibly</span>.
          </p>
          <div className="flex md:gap-12 gap-8 items-center justify-center md:justify-normal">
              <Link href="#get-started" className="btn hover:shadow-lg hover:bg-blue-500 transition-all ease-in-out duration-200">
                Get Started
              </Link>
            <Link href="#" className="text-black">
              Partner with Us
            </Link>
          </div>
        </div>

        {/* Right Side: Image Stack */}
        <div className="hidden md:flex justify-center items-center md:justify-end md:items-end">
          <div className="flex gap-4 md:w-full">
            <Image
              src="/Home/hero-image.png"
              alt="Students"
              width={500}
              height={500}
              className="mt-20 md:h-[50vh] md:w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
