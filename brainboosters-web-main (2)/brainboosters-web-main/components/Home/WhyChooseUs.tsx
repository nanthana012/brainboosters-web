import Image from "next/image";

export default function WhyChooseUs() {
  const features = [
    {
      icon: "/SVG/why1.svg",
      text: "Trusted network of premium coaching centres",
    },
    {
      icon: "/SVG/why2.svg",
      text: "Inclusive pricing for lower-middle-class students",
    },
    {
      icon: "/SVG/why3.svg",
      text: "AI-driven preparation for top-tier MNC interviews",
    },
    {
      icon: "/SVG/why4.svg",
      text: "Continuous feature upgrades based on learner feedback",
    },
  ];

  return (
    <section className="container1 max-w-[140rem] mx-auto">
      <div>
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center gap-3"
            >
              {feature.icon &&
              <Image
              src={feature.icon}
              alt=""
              width={50}
              height={50}
              />}
                
              <p className="text-lg font-medium leading-snug w-4/5">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
