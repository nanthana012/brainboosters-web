import Image from "next/image";
import Link from "next/link";

export default function CTASection() {
  return (
    <>
      <section className="bg-gray-200 py-20 lg:py-28 relative overflow-hidden">
        {/* Background laptop image */}
        <div className="absolute left-0 top-0">
          <Image
            height={500}
            width={500}
            src="/CTA/laptop-top-view.png"
            alt="Laptop"
            className="w-28 h-32 md:w-40 md:h-50 lg:w-80 lg:h-60 object-cover "
          />
        </div>

        {/* Background plant decoration */}
        <div className="absolute right-0 bottom-0">
          <Image
            height={500}
            width={500}
            src="/CTA/plant-top-view.png"
            alt="Plant decoration"
            className="w-30 h-40 md:w-80 md:h-60 object-cover"
          />
        </div>

        <div className="container mx-auto px-6 lg:px-8 text-center relative z-10 ">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-2xl md:text-5xl font-bold leading-relaxed">
              Ready to take the next step?
            </h2>
            <p className="text-lg  ">
              Find coaching centers near you and gain skills
              <br className="hidden md:block" />
              from the comfort of your home.
            </p>
            <Link
              href="#"
              className="mt-2 bg-[#3da1e1] hover:shadow-lg hover:bg-[#47b8ff] text-white px-8 py-4 rounded-xl text-2xl font-semibold transition-all ease-in-out duration-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
      <Banner />
    </>
  );
}

function Banner() {
  return (
    <section className="bg-[#3da1e1] py-3 ">
      <div className="mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 max-w-[140rem] mx-auto">
          <p className="text-white text-md text-center lg:text-xl font-medium">
            Running a coaching center? Reach more learners on Brain Boosters.
          </p>
          <Link
            href="#"
            className="border-2 border-white text-white hover:bg-white hover:text-[#3da1e1] px-8 py-2 rounded-2xl text-lg font-light bg-transparent transition-all ease-in-out duration-200"
          >
            Teach on Brain Boosters
          </Link>
        </div>
      </div>
    </section>
  );
}
