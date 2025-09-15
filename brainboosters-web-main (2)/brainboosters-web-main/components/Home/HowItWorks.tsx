import Image from "next/image";

export default function HowItWorks() {
  const steps = [
    {
      title: "Connect with Coaching Centres",
      desc: "Browse verified coaching institutes across categories like competitive exams, technical skills, soft skills, and more.",
    },
    {
      title: "Learn at Your Pace",
      desc: "Choose flexible online sessions, recorded modules, and personalized learning paths suited to your goals.",
    },
    {
      title: "Skill Up for MNC Jobs",
      desc: "Prepare for interviews with AI-powered resume builders, group discussion simulators, HR Q&A prep, and real-time feedback.",
    },
  ];

  return (
    <section className="container1 max-w-[140rem] mx-auto">
      <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12 items-center justify-center">
        {/* Left: Heading */}
        <div className="md:w-1/2 w-full flex flex-col">
          <div className="blue-clr font-semibold text-sm mb-2 uppercase tracking-wider">Process</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-9">How it Works?</h2>
          <Image
          src='/SVG/BBLogoMark.svg'
          alt=""
          width={250}
          height={250}
          className="self-center md:self-start"
          />
        </div>
        {/* Right: Steps Timeline */}
        <div className="md:w-1/2 w-full flex">
          <ol>
            {steps.map((step, idx) => (
              <li key={idx} className="flex items-start mb-5 last:mb-0 w-full md:w-4/5">
                {/* Step Content */}
                <div>
                  <div className="font-bold mb-1">
                    {idx + 1}. <span className="font-bold">{step.title}</span>
                  </div>
                  <div className="leading-relaxed">{step.desc}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
