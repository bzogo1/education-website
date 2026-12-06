"use client";

import { motion } from "motion/react";
import { AnimatedButton } from "./button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" as const, delay },
});

export function SupportContent() {
  return (
    <section className="border-y border-white/20 mb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="px-8 py-10 lg:p-20 border-x border-white/20">
          <div className="">
            <div className="max-w-xl mx-auto text-center mb-16">
              <motion.h2 {...fadeUp()} className="mb-6 text-4xl text-white font-medium">
                WriteMate AI Support
              </motion.h2>
              <motion.p {...fadeUp(0.1)} className="text-theme-dark-50">
                Supercharge your content creation with AI-driven design, copy, images, and SEO optimization. Edit visually, publish, or export clean HTML/CSS.
              </motion.p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.div {...fadeUp(0.2)} className="sm:w-5/12">
                <div className="border border-white/20 py-8 px-6 relative">
                  <div className="absolute top-0 pointer-events-none">
                    <img src="/images/shape-5.png" className="" alt="" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-white font-medium text-lg mb-1">Get Quick Answer</h3>
                    <p className="text-base text-white/80 mb-8">For teams seeking advanced AI support features</p>
                    <AnimatedButton
                      to="#"
                      text="Browse FAQs"
                      className="text-white bg-white/5 border py-3 border-white/40 transition-all hover:bg-white/10 px-6 inline-flex font-mono items-center justify-center text-base"
                    />
                  </div>
                </div>
              </motion.div>
              <motion.div {...fadeUp(0.3)} className="sm:w-7/12">
                <div className="border border-white/20 py-8 px-6 relative">
                  <div className="mb-6">
                    <h2 className="text-xl mb-1 font-medium text-white">Contact Support</h2>
                    <p className="text-base text-white/80">Get personalized assistance from our expert support team.</p>
                  </div>
                  <form action="#">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <div>
                        <input type="text" placeholder="Name*" className="h-12 border bg-white/5 w-full placeholder:text-white/80 p-5 border-white/20 focus:outline-0 text-white focus:border-white/50" />
                      </div>
                      <div>
                        <input type="text" placeholder="Email*" className="h-12 border bg-white/5 w-full placeholder:text-white/80 p-5 border-white/20 focus:outline-0 text-white focus:border-white/50" />
                      </div>
                      <div className="col-span-full">
                        <input type="text" placeholder="Subject*" className="h-12 border bg-white/5 w-full placeholder:text-white/80 p-5 border-white/20 focus:outline-0 text-white focus:border-white/50" />
                      </div>
                      <div className="col-span-full">
                        <textarea
                          name="message"
                          className="h-32 py-3 px-5 border bg-white/5 w-full placeholder:text-white/80 p-5 border-white/20 focus:outline-0 text-white focus:border-white/50"
                          id=""
                          placeholder="Describe your issue*"
                        />
                      </div>
                    </div>
                    <div className="mt-6">
                      <AnimatedButton
                        text="Send Message"
                        className="bg-white px-6 cursor-pointer py-3 text-theme-dark-500 transition-all w-full inline-flex items-center justify-center text-base hover:bg-white/90 font-mono"
                      />
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
