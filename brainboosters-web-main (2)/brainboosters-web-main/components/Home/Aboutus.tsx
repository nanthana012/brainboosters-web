import Image from "next/image";

export const metadata = {
  title: "About | BrainBoosters",
  alternates: {
    canonical: "https://www.brainboosterz.com/#about-us",
  },
};

const AboutUs = () => {
  return (
    <section id="about-us" className="container1 max-w-[140rem] mx-auto">
      <div
        className="flex flex-col md:flex-row md:justify-between items-center gap-12
       bg-white p-10 rounded-2xl shadow-[0px_0px_15px_rgba(0,0,0,0.30)]"
      >
        {/* Left Content */}
        <div className="md:w-[55%] w-full ">
          <p className="blue-clr font-semibold uppercase tracking-wide mb-2">
            About Us
          </p>
          <h2 className="text-4xl font-bold mb-6">Our Vision & Mission</h2>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Our Vision</h3>
            <p className="leading-relaxed text-black font-light md:pr-16">
              To create an inclusive, technology-driven educational ecosystem
              where every student, regardless of their location or financial
              background, can access world-class coaching, build critical
              skills, and unlock opportunities at leading global companies.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Our Mission</h3>
            <p className="leading-relaxed text-black font-light md:pr-16">
              To empower students from rural and underserved communities by
              providing affordable access to top coaching centres,
              career-readiness resources, and AI-driven tools — enabling them to
              learn, grow, and compete in the global job market with confidence.
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-[45%] w-full rounded-2xl  ">
          <Image
            src="/Home/about.webp"
            alt="About Us"
            height={500}
            width={500}
            className="rounded-2xl h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
