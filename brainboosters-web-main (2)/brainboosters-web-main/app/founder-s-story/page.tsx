import HeroDesk from "@/components/Founder/HeroDesk";
import HeroPhone from "@/components/Founder/HeroPhone";
import React from "react";


function page() {
  return (
    <div>
      {/* hero */}
      <HeroDesk/>
      <HeroPhone/>
      {/* sec-2 */}
      <div className="container1 flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-1/2">
          <h1 className="font-semibold text-2xl md:text-3xl lg:text-5xl">
            Founder&apos;s Story
          </h1>
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <p className="text-justify text-sm md:text-lg text-black">
            N. Muthumanickam, the visionary behind BRAIN BOOSTERS, hails from a
            small town with big dreams. He completed his higher secondary
            education at Sowdambikaa Matric Higher Secondary School, Thuraiyur,
            and went on to earn a Bachelor&apos;s degree in Computer Applications
            (BCA) from National College, Trichy. He further pursued his Master&apos;s
            in Business Administration (MBA) at CARE College of Engineering,
            Trichy.
          </p>
          <p className="text-justify text-sm md:text-lg text-black">
            The idea for BRAIN BOOSTERS was born out of a personal experience.
            While attending an AWS coaching program at one of Trichy&apos;s top
            institutions, he faced a financial setback that forced him to
            discontinue the course. The high fees — ranging from ₹20,000 to
            ₹30,000 — made it unaffordable, revealing a deep divide between
            privileged learners and those from financially constrained
            backgrounds.
          </p>
          <p className="text-justify text-sm md:text-lg text-black">
            This experience ignited a powerful idea: What if there was a
            platform that could bridge the skill development gap between
            students in rural areas and top-tier coaching centers — at an
            affordable price?
          </p>
          <p className="text-justify text-sm md:text-lg text-black">
            With this vision, BRAIN BOOSTERS was created — a platform designed
            to make high-quality education and career guidance accessible to
            students in remote and rural areas. The goal is simple yet
            impactful: to eliminate the barriers of distance and affordability,
            allowing students to learn anytime, anywhere without burdening their
            families financially.
          </p>
          <p className="text-justify text-sm md:text-lg text-black">
            Muthumanickam believes that talent is everywhere, but opportunity is
            not. Through BRAIN BOOSTERS, he is committed to democratizing access
            to skill development, empowering the youth from underserved
            communities, and nurturing the next generation of skilled
            professionals across Tamil Nadu and beyond.
          </p>
        </div>
      </div>
    </div>
  );
}

export default page;
