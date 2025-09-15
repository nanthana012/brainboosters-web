import Image from "next/image";

export default function KeyFeatures() {
  const features = [
    {
      title: "Affordable Learning from Top Coaches",
      svgsrc: "/SVG/key1.svg",
    },
    {
      title: "Access from Anywhere, Anytime",
      svgsrc: "/SVG/key2.svg",
    },
    {
      title: "AI Tools for Resume, English, and Aptitude",
      svgsrc: "/SVG/key3.svg",
    },
  ];

  const features1 = [
    {
      title: "Live Chat, Doubt Solving & Peer Interaction",
      svgsrc: "/SVG/key4.svg",
    },
    {
      title: "Track Progress and Career Readiness",
      svgsrc: "/SVG/key5.svg",
    },
  ];

  return (
    <section className="w-full bg-[#ECF6FC] py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col gap-2">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
          Key Features
        </h2>
        {/* 1st row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-2 
             bg-white border-2 border-[#EAEAEA] rounded-2xl mb-0 md:mb-6 min-h-56 justify-center p-5">
              {feature.svgsrc && (
                <Image
                  src={feature.svgsrc}
                  alt={feature.title}
                  width={50}
                  height={50}
                />
              )}
              <div className="mt-4 text-2xl font-semibold w-full md:w-4/5">{feature.title}</div>
            </div>
          ))}
        </div>
        {/* 2nd row */}
        <div className="grid grid-cols-1 md:flex gap-2 md:gap-6 md:items-center md:justify-center">
          {features1.map((feature1, index) => (
            <div key={index} className="flex flex-col items-center text-center md:w-[33.3%] w-full gap-2
            bg-white border-2 border-[#EAEAEA] rounded-2xl min-h-56 justify-center p-5">
              {feature1.svgsrc && (
                <Image
                  src={feature1.svgsrc}
                  alt=''
                  width={50}
                  height={50}
                />
              )}
              <div className="mt-4 text-2xl font-semibold w-full md:w-4/5">{feature1.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
