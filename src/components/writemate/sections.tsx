"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import { xe, x, Fx, Zx, kj } from "./runtime";
import { AnimatedButton } from "./button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const, delay },
});

const FeatureCard = ({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) => (
  <div className="p-8 border border-white/20 group duration-300 ease-in-out hover:border-white/60 transition-all relative overflow-hidden h-full">
    <div className="relative z-10">
      <div className="mb-6">{icon}</div>
      <h3 className="text-white mb-3 text-2xl -tracking-[1px]">{title}</h3>
      <p className="text-base text-white/80 mb-14">{description}</p>
      <AnimatedButton
        to="/signup"
        text="Try now"
        className="ring px-6 ring-white/40 bg-white/5 transition duration-300 hover:bg-white/10 text-white font-mono w-auto py-3 text-base"
      />
    </div>
    <img
      src="/images/shape-3.png"
      className="absolute -bottom-14 right-0 w-full h-full opacity-0 group-hover:opacity-100 transition duration-300"
      alt="Decorative shape"
    />
  </div>
);

export const Features = () => {
  const items = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <g clipPath="url(#clip0_116_1232)">
            <path d="M17.25 13.75C26.6388 13.75 34.25 21.3612 34.25 30.75C34.25 40.1388 26.6388 47.75 17.25 47.75C7.8612 47.75 0.25 40.1388 0.25 30.75C0.25 21.3612 7.8612 13.75 17.25 13.75ZM47.75 0.25V47.75H34.75V13.25H0.25V0.25H47.75Z" stroke="white" strokeWidth="0.5" />
          </g>
          <defs>
            <clipPath id="clip0_116_1232">
              <rect width="48" height="48" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      title: "AI Blog Writer",
      description: "Fully WCAG 2.0 compliant, made with best a11y practices",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <g clipPath="url(#clip0_118_780)">
            <path d="M5.25 0.25C15.4672 0.25 23.75 8.53282 23.75 18.75H24.25C24.25 8.53282 32.5328 0.25 42.75 0.25H47.75V47.75H0.25V0.25H5.25ZM5.25 24.25C15.4672 24.25 23.75 32.5328 23.75 42.75H24.25C24.25 32.5328 32.5328 24.25 42.75 24.25V23.75H5.25V24.25Z" stroke="white" strokeWidth="0.5" />
          </g>
          <defs>
            <clipPath id="clip0_118_780">
              <rect width="48" height="48" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      title: "Social Post Generator",
      description: "Fully WCAG 2.0 compliant, made with best a11y practices",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <g clipPath="url(#clip0_116_1232)">
            <path d="M17.25 13.75C26.6388 13.75 34.25 21.3612 34.25 30.75C34.25 40.1388 26.6388 47.75 17.25 47.75C7.8612 47.75 0.25 40.1388 0.25 30.75C0.25 21.3612 7.8612 13.75 17.25 13.75ZM47.75 0.25V47.75H34.75V13.25H0.25V0.25H47.75Z" stroke="white" strokeWidth="0.5" />
          </g>
          <defs>
            <clipPath id="clip0_116_1232">
              <rect width="48" height="48" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      title: "SEO Content Writer",
      description: "Fully WCAG 2.0 compliant, made with best a11y practices",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
          <g clipPath="url(#clip0_118_792)">
            <path d="M26.75 47.75H5.77832L26.75 26.7783V47.75ZM47.75 0.25V38.791L37.75 47.4512V10.25H0.543945L9.11523 0.25H47.75ZM16.7217 21.25L0.25 37.7217V21.25H16.7217Z" stroke="white" strokeWidth="0.5" />
          </g>
          <defs>
            <clipPath id="clip0_118_792">
              <rect width="48" height="48" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      title: "Email Writer",
      description: "Fully WCAG 2.0 compliant, made with best a11y practices",
    },
  ];
  const swiperRef = useRef<{
    slidePrev: () => void;
    slideNext: () => void;
  } | null>(null);
  return (
    <section className="border-y border-white/20 mb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-x border-white/20 p-5 lg:p-20">
          <div className="flex flex-col sm:flex-row justify-between gap-5 lg:items-end mb-16">
            <div className="lg:max-w-xl">
              <xe.h2 {...fadeUp()} className="text-3xl sm:text-4xl mb-6 font-medium text-white">
                What You Get
              </xe.h2>
              <xe.p {...fadeUp(0.1)} className="text-base text-white/80">
                Describe your idea — the AI creates pages, layout, copy, images and SEO meta. Edit visually, publish or export clean HTML/CSS.
              </xe.p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="ring size-12 ring-white/40 items-center justify-center cursor-pointer bg-white/5 text-white font-mono flex hover:bg-white/10 transition duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4 11.9966L20.0014 11.9966M9.99599 6L4 11.9998L9.99599 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="ring size-12 ring-white/40 items-center justify-center cursor-pointer bg-white/5 text-white font-mono flex hover:bg-white/10 transition duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20.0014 11.9966L4 11.9966M14.0054 6L20.0014 11.9998L14.0054 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
          <xe.div {...fadeUp(0.2)}>
            <Fx
              modules={[kj]}
              loop={true}
              spaceBetween={8}
              slidesPerView={1}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onSwiper={(s: any) => (swiperRef.current = s)}
              breakpoints={{
                640: { slidesPerView: 1 },
                1024: { slidesPerView: 1.5 },
                1280: { slidesPerView: 3.5 },
              }}
            >
              {items.map((item, i) => (
                <Zx key={i}>
                  <FeatureCard icon={item.icon} title={item.title} description={item.description} />
                </Zx>
              ))}
            </Fx>
          </xe.div>
        </div>
      </div>
    </section>
  );
};

const UseCaseItem = ({ title, description }: { title: string; description: string }) => (
  <div className="lg:px-8 p-5 lg:py-12 hover:bg-white/5 transition duration-300 ease-in-out">
    <h3 className="mb-3 text-2xl -tracking-[1px] text-white">{title}</h3>
    <p className="text-base text-white/80">{description}</p>
  </div>
);

export const UseCases = () => {
  const items = [
    { title: "Innovative product design", description: "Focus on user experience to enhance customer satisfaction." },
    { title: "Data-driven decision making", description: "Leverage analytics to guide your business strategy." },
    { title: "Sustainable business practices", description: "Implement eco-friendly initiatives to attract conscious consumers." },
    { title: "Effective team collaboration", description: "Encourage open communication to boost productivity." },
    { title: "Agile project management", description: "Adopt flexibility to adapt to changing market demands." },
    { title: "Customer-centric approaches", description: "Prioritize customer feedback to improve service offerings." },
  ];
  return (
    <section className="border-y border-white/20 mb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-x border-white/20 py-10 xl:py-20 px-6 xl:px-12">
          <div className="max-w-[590px] mx-auto text-center mb-16">
            <xe.h2 {...fadeUp()} className="text-3xl sm:text-4xl mb-6 font-medium text-white">
              Writemate AI Use Cases
            </xe.h2>
            <xe.p {...fadeUp(0.1)} className="text-base text-white/80">
              Harness AI to effortlessly create stunning content with AI-driven design, copy, images, and SEO optimization. Refine, publish, or export as clean HTML/CSS.
            </xe.p>
          </div>
          <xe.div {...fadeUp(0.2)} className="border border-white/20">
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/20">
              <div className="divide-y divide-white/20">
                <UseCaseItem title={items[0].title} description={items[0].description} />
                <UseCaseItem title={items[1].title} description={items[1].description} />
              </div>
              <div className="divide-y divide-white/20">
                <UseCaseItem title={items[2].title} description={items[2].description} />
                <UseCaseItem title={items[3].title} description={items[3].description} />
              </div>
              <div className="divide-y divide-white/20">
                <UseCaseItem title={items[4].title} description={items[4].description} />
                <UseCaseItem title={items[5].title} description={items[5].description} />
              </div>
            </div>
          </xe.div>
        </div>
      </div>
    </section>
  );
};

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
    <g clipPath="url(#clip0_2001_106)">
      <path d="M14.5339 6.66666C14.8384 8.16086 14.6214 9.71428 13.9192 11.0679C13.2169 12.4214 12.0719 13.4934 10.675 14.1049C9.27803 14.7164 7.7137 14.8305 6.24281 14.4282C4.77193 14.026 3.48341 13.1316 2.59213 11.8943C1.70085 10.657 1.26069 9.15148 1.34505 7.62892C1.42941 6.10635 2.0332 4.65872 3.05571 3.52744C4.07823 2.39616 5.45767 1.64961 6.96399 1.4123C8.47031 1.17498 10.0125 1.46123 11.3333 2.22333M5.99994 7.33333L7.99994 9.33333L14.6666 2.66666" stroke="white" strokeOpacity="0.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="clip0_2001_106">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const PlanCard = ({
  plan,
  price,
  period,
  subtext,
  features,
  featured,
}: {
  plan: string;
  price: number;
  period: string;
  subtext: string;
  features: string[];
  featured: boolean;
}) => (
  <article className="min-h-135 flex flex-col py-8 px-6 border border-white/20 bg-white/3 relative overflow-hidden ">
    {featured && (
      <div className="absolute top-0 right-0">
        <img src="/images/shape-price.png" className="" alt="Decorative shape" />
      </div>
    )}
    {featured && (
      <span className="absolute z-20 top-6 right-6 px-3 py-1 bg-linear-to-b from-white to-transparent border border-white/40 text-theme-dark-500 font-mono  rounded-md  text-sm font-medium">
        Most Popular
      </span>
    )}
    <div className="relative z-10  justify-between ">
      <h3 className="text-xl font-medium text-white">{plan}</h3>
      <p className="text-white/80 text-base">{subtext}</p>
      <div className="py-6 flex items-end gap-1">
        <span className="text-white/80 text-4xl">$</span>
        <h3 className="text-white text-6xl leading-none">{price}</h3>
        <p>
          <span className="text-white block">{period}</span>
          <span className="text-white/60 block">{price === 0 ? "forever" : "billed annually"}</span>
        </p>
      </div>
      <div className="pb-6">
        {featured ? (
          <AnimatedButton
            to="/signup"
            text="Start for free"
            className="bg-white px-6 py-3 text-theme-dark-500 transition-all duration-300 w-full text-base hover:bg-white/90 font-mono"
          />
        ) : (
          <AnimatedButton
            to="/signup"
            text={price === 0 ? "Get Started" : "Contact Us"}
            className="text-white bg-white/5 border py-3 w-full border-white/40 transition-all duration-300 hover:bg-white/10 px-6 text-base font-mono"
          />
        )}
      </div>
      <ul className="space-y-2">
        {features.map((feature, i) => (
          <li className="flex gap-2 items-center text-white/80 text-base" key={i}>
            <CheckIcon />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

const plans = [
  {
    plan: "Starter",
    price: 0,
    period: "free",
    subtext: "For individuals exploring the power of AI-driven content",
    features: ["AI-powered content suggestions", "Basic grammar and spell check", "Standard tone adjustments"],
    featured: false,
  },
  {
    plan: "Plus",
    price: 29,
    period: "per month",
    subtext: "For freelancers and small teams seeking advanced AI tools",
    features: ["AI-powered content suggestions", "Basic grammar and spell check", "Standard tone adjustments", "Priority support"],
    featured: true,
  },
  {
    plan: "Premium",
    price: 99,
    period: "per month",
    subtext: "For large teams and enterprises requiring dedicated support",
    features: ["AI-powered content suggestions"],
    featured: false,
  },
];

export const PricingCards = () => (
  <section className="border-y border-white/20 mb-20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="border-x border-white/20 p-5 lg:p-20">
        <div className="mb-8 lg:mb-16">
          <div className="lg:max-w-xl mx-auto text-center">
            <xe.h2 {...fadeUp()} className="text-3xl sm:text-4xl mb-6 font-medium text-white">
              Plans & Pricing
            </xe.h2>
            <xe.p {...fadeUp(0.1)} className="text-base text-white/80">
              Supercharge your content creation with AI-driven design, copy, images, and SEO optimization. Edit visually, publish, or export clean HTML/CSS.
            </xe.p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 ">
          {plans.map((plan, i) => (
            <xe.div key={i} {...fadeUp(i * 0.1)}>
              <PlanCard {...plan} />
            </xe.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const comparisonPlans = [
  { name: "Free", price: 0, period: "free", subtext: "forever", buttonText: "Get Started", featured: false },
  { name: "Plus", price: 29, period: "per month", subtext: "billed annually", buttonText: "Start Free Trial", featured: true },
  { name: "Pro", price: 99, period: "per month", subtext: "billed annually", buttonText: "Get Started", featured: false },
];

const comparisonRows: { name: string; values: ReactNode[] }[] = [
  {
    name: "AI Model Access",
    values: [
      <x.Fragment key="a">
        Limited Access<br />
        <span className="text-sm text-white/60">(Zephyr, Claude, Llama)</span>
      </x.Fragment>,
      "All Models",
      "All Models",
    ],
  },
  { name: "Words", values: ["5,000", "50,000", "Unlimited"] },
  { name: "Word Limit", values: ["500K / month", "5M", "Unlimited"] },
  { name: "Image Upload", values: ["—", "Unlimited Storage", "Unlimited (100MB)"] },
  { name: "Content History", values: ["14 Days", "180 Days", "365 Days"] },
  { name: "Team Seats", values: ["—", "Up to 15", "Up to 50"] },
  { name: "Shared Folders", values: ["—", "5 Folders", "Unlimited"] },
  { name: "Custom API Key", values: ["—", "—", "Yes"] },
  { name: "Real-Time Data", values: ["—", "Trend Analysis", "Priority (Expert)"] },
  { name: "Generation Speed", values: ["Normal", "Faster", "Instant"] },
  { name: "Monthly Word Limit", values: ["Standard", "5X Word Limit", "Unlimited"] },
  { name: "Customer Service", values: ["Online", "Email (12hr)", "Priority"] },
];

export const PricingTable = () => (
  <section className="border-y border-white/20 mb-20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="border-x border-white/20 py-10 px-5 lg:p-20">
        <div className="max-w-147.5 mx-auto text-center mb-16">
          <xe.h2 {...fadeUp()} className="text-4xl mb-6 font-medium text-white">
            WriteMate AI Pricing
          </xe.h2>
          <xe.p {...fadeUp(0.1)} className="text-base text-white/80">
            Use the power of AI to generate high-quality content for your blog, website, or social media. Create compelling copy, articles, and marketing materials with ease.
          </xe.p>
        </div>
        <xe.div {...fadeUp(0.2)} className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="w-1/4" />
                {comparisonPlans.map((plan, i) => (
                  <th className={`w-1/4 p-6 whitespace-nowrap ${plan.featured ? "bg-white/3" : ""}`} key={i}>
                    <div>
                      <h3 className="text-white text-xl font-normal text-left mb-6">{plan.name}</h3>
                      <div className="py-6 flex items-end gap-1 font-normal">
                        <span className="text-white/80 text-4xl">$</span>
                        <h3 className="text-white text-6xl font-normal leading-none">{plan.price}</h3>
                        <div className="ml-2">
                          <span className="text-white block text-left text-base">{plan.period}</span>
                          <span className="text-white/60 block text-sm">{plan.subtext}</span>
                        </div>
                      </div>
                      <div className="pb-6">
                        <AnimatedButton
                          to="/signup"
                          text={plan.buttonText}
                          className={`font-normal border py-3 w-full transition-all duration-300 px-6 text-base font-mono ${
                            plan.featured
                              ? "text-theme-dark-500 bg-white hover:bg-white/90 border-white/60"
                              : "text-white bg-white/5 border-white/40 hover:bg-white/10"
                          }`}
                        />
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr className="border-t border-white/10" key={i}>
                  <td className="text-white font-medium text-base px-5 lg:px-10 py-5">{row.name}</td>
                  {row.values.map((value, j) => (
                    <td className={`text-white/80 text-base px-5 lg:px-10 py-5 text-center ${j === 1 ? "bg-white/3" : ""}`} key={j}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </xe.div>
      </div>
    </div>
  </section>
);

const TestimonialCard = ({
  avatar,
  name,
  handle,
  quote,
}: {
  avatar: string;
  name: string;
  handle: string;
  quote: string;
}) => (
  <li className="p-6 border border-white/10 bg-white/3 min-w-[420px]">
    <div className="flex gap-3 items-center mb-2">
      <div>
        <img src={avatar} className="size-12 rounded-full" alt={name} />
      </div>
      <div>
        <h4 className="text-xl text-white font-medium">{name}</h4>
        <span className="text-zinc-400 text-base">{handle}</span>
      </div>
    </div>
    <div>
      <p className="text-base text-zinc-400">{quote}</p>
    </div>
  </li>
);

export const Testimonials = () => {
  const row1 = [
    { avatar: "/images/testimonial/avatar-1.png", name: "Lydia Carter", handle: "@lyd_carter21", quote: "Using this AI tool has transformed the way I approach my marketing campaigns. Efficiency has skyrocketed!" },
    { avatar: "/images/testimonial/avatar-2.png", name: "Marcus Thompson", handle: "@m_thompson", quote: "The best investment I've made for my business. The AI generates content that truly resonates with my audience." },
    { avatar: "/images/testimonial/avatar-3.png", name: "Sarah Mitchell", handle: "@sarah_m", quote: "I was skeptical at first, but this tool exceeded all my expectations. My productivity has doubled!" },
    { avatar: "/images/testimonial/avatar-4.png", name: "James Wilson", handle: "@j_wilson", quote: "This AI tool is a game-changer for content creators. Highly recommend for anyone looking to streamline their workflow." },
  ];
  const row2 = [
    { avatar: "/images/testimonial/avatar-3.png", name: "Emily Davis", handle: "@emily_d", quote: "Incredible tool that has saved me countless hours. The AI suggestions are spot-on and very helpful." },
    { avatar: "/images/testimonial/avatar-4.png", name: "David Brown", handle: "@d_brown", quote: "A must-have for anyone in digital marketing. The results speak for themselves!" },
    { avatar: "/images/testimonial/avatar-1.png", name: "Jessica Taylor", handle: "@jess_t", quote: "I love how intuitive this tool is. It has completely changed my content creation process." },
    { avatar: "/images/testimonial/avatar-2.png", name: "Michael Johnson", handle: "@mike_j", quote: "Fantastic AI tool that delivers consistent results. My team productivity has increased significantly." },
  ];
  return (
    <section className="mb-20 border-y border-white/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="py-20">
          <div className="lg:max-w-lg mx-auto text-center mb-16">
            <xe.h2 {...fadeUp()} className="text-3xl sm:text-4xl mb-6 font-medium text-white">
              Hear From Our Community
            </xe.h2>
            <xe.p {...fadeUp(0.1)} className="text-base text-white/80">
              Creators, founders, and teams use our AI Writer to produce clean, consistent content in minutes — not hours.
            </xe.p>
          </div>
          <div className="w-full inline-flex flex-nowrap overflow-hidden mask-[linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-200px),transparent_100%)] mb-6">
            <ul className="flex items-center justify-center md:justify-start [&_li]:mx-3 animate-scroll-left">
              {row1.map((t, i) => (
                <TestimonialCard {...t} key={i} />
              ))}
            </ul>
            <ul className="flex items-center justify-center md:justify-start [&_li]:mx-3 animate-scroll-left" aria-hidden="true">
              {row1.map((t, i) => (
                <TestimonialCard {...t} key={`dup-${i}`} />
              ))}
            </ul>
          </div>
          <div className="w-full inline-flex flex-nowrap overflow-hidden mask-[linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-200px),transparent_100%)]">
            <ul className="flex items-center justify-center md:justify-start [&_li]:mx-3 animate-scroll-right">
              {row2.map((t, i) => (
                <TestimonialCard {...t} key={i} />
              ))}
            </ul>
            <ul className="flex items-center justify-center md:justify-start [&_li]:mx-3 animate-scroll-right" aria-hidden="true">
              {row2.map((t, i) => (
                <TestimonialCard {...t} key={`dup-${i}`} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const FaqItem = ({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) => (
  <div className="py-6 border-b border-white/10">
    <button className="faq-btn flex w-full text-left cursor-pointer items-center justify-between" onClick={onClick}>
      <h3 className="text-lg text-zinc-50 -tracking-[0.18px]">{question}</h3>
      <span className={`text-white/80 transition-transform ${isOpen ? "rotate-180" : ""}`}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5.75 9.625L12 15.875L18.25 9.625" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
    <AnimatePresence>
      {isOpen && (
        <xe.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <p className="mt-4 text-white/80 pb-2">{answer}</p>
        </xe.div>
      )}
    </AnimatePresence>
  </div>
);

export const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = [
    { question: "What is Writemate AI?", answer: "Writemate AI is an advanced writing assistant that uses artificial intelligence to help you create compelling content faster. Whether you need blog posts, emails, social media content, or marketing copy, our AI helps you write better." },
    { question: "How does the AI writing assistant work?", answer: "Our AI analyzes your input and context to generate relevant, high-quality content. Simply provide a prompt or topic, and the AI will create content tailored to your needs, tone, and style preferences." },
    { question: "Can I try Writemate AI for free?", answer: "Yes! We offer a free Starter plan that lets you explore our AI writing capabilities. You can upgrade to Plus or Premium plans for more features and higher usage limits." },
    { question: "What types of content can I create?", answer: "You can create blog posts, social media content, email copy, marketing materials, product descriptions, SEO content, and much more. Our AI is versatile and adapts to various content types." },
    { question: "Is my data secure?", answer: "Yes, we use industry-standard encryption and comply with GDPR and CCPA. Your documents are processed securely and never stored without permission." },
  ];
  return (
    <section className="border-y border-white/20 mb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-x border-white/20 p-5 lg:p-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-28">
            <div className="mb-10 lg:mb-0">
              <xe.h2 {...fadeUp()} className="text-3xl sm:text-4xl mb-6 font-medium text-white">
                Frequently Asked Questions
              </xe.h2>
              <xe.p {...fadeUp(0.1)} className="text-base text-white/80 mb-6">
                Find answers to common questions about Writemate AI. If you can't find what you're looking for, feel free to contact our support team.
              </xe.p>
            </div>
            <div>
              {items.map((item, i) => (
                <xe.div key={i} {...fadeUp(0.2 + i * 0.1)}>
                  <FaqItem
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === i}
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  />
                </xe.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CtaBottom = () => (
  <section className="bg-theme-dark py-20 relative overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-full pointer-events-none">
      <img src="/images/shape-4.png" className="w-full h-full" alt="" />
    </div>
    <div className="max-w-2xl mx-auto relative z-10 px-5">
      <xe.h2 {...fadeUp()} className="text-white text-5xl text-center mb-4">
        Ready to write 10× faster?
      </xe.h2>
      <xe.p {...fadeUp(0.1)} className="mb-8 text-white text-center">
        Create a professional website in minutes — no coding, no hassle.
      </xe.p>
      <xe.div {...fadeUp(0.2)} className="flex flex-col sm:flex-row gap-6 justify-center">
        <AnimatedButton
          to="/signup"
          text="Start for free"
          className="bg-white px-6 py-3 text-theme-dark-500 transition-all duration-300 w-auto text-base hover:bg-white/90 font-mono"
        />
        <AnimatedButton
          to="/pricing"
          text="Explore templates"
          className="text-white bg-white/5 border py-3 border-white/40 transition-all duration-300 hover:bg-white/50 px-6 w-auto text-base"
        />
      </xe.div>
    </div>
  </section>
);
