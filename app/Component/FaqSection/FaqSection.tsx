"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

interface Faq {
  question: string;
  answer: string;
}

const faqs: Faq[] = [
  {
    question:
      "What makes OneZero different from other digital marketing agencies?",
    answer:
      "We’re obsessed with real results, not just flashy metrics. We treat your brand like it's our own, diving deep to understand what makes your products special and how to communicate that value to your ideal customers. Our approach combines data-driven strategies with creative execution, all delivered with personal attention and rapid response times.",
  },
  {
    question: "Do you work with businesses of all sizes?",
    answer:
      "Yes, but we're selective about our partnerships. As a boutique agency, we maintain limited client spots to ensure each brand receives our full attention and expertise. We typically focus on established e-commerce businesses generating at least $50,000 in monthly revenue, where our strategies can make a significant impact on growth. This approach allows us to deliver the personalized service and rapid response times that have become our hallmark.",
  },
  {
    question: "How long does it typically take to see results?",
    answer:
      "It depends on your starting point and what's been implemented before. In some cases, we've delivered measurable improvements within 24 hours of making strategic changes. However, most clients see significant growth indicators after the first 30 days of our partnership. This timeline allows us to implement key optimizations, gather meaningful data, and refine our approach based on your specific audience behavior. Our focus is always on building sustainable growth rather than temporary spikes.",
  },
  {
    question: "What is the best part about working with OneZero?",
    answer:
      "Our passion for helping businesses grow is what fuels us every day. We don't just execute tasks—we become an integrated part of your marketing team, speaking your language and understanding your unique challenges. We treat each business owner individually, taking the time to learn what matters most to you and your customers. This personalized approach creates not just better results, but a more enjoyable partnership. It's why so many of our clients consider us an extension of their internal team rather than just another agency.",
  },
  {
    question: "What if I'm not 100% satisfied with the service?",
    answer:
      "We have a straightforward 100% money-back guarantee. If we don't deliver on our promises, you simply don't pay. This policy reflects our confidence in our ability to drive results and our commitment to true partnerships. We believe in earning your business every month through performance, not locking you into agreements that don't serve your growth goals.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#0b0b0b] text-white py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light mb-12">FAQ</h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={index}
                className="border-t border-gray-700 pt-6 first:border-t-0"
              >
                {/* Question */}
                <button
                  onClick={() => setActiveIndex(isActive ? null : index)}
                  className="flex justify-between items-center w-full text-left group"
                >
                  <span className="text-lg md:text-xl font-medium group-hover:text-lime-400 transition-colors duration-300">
                    {faq.question}
                  </span>
                  {isActive ? (
                    <X
                      size={20}
                      className="text-lime-400 transition-transform duration-300"
                    />
                  ) : (
                    <Plus
                      size={20}
                      className="text-lime-400 group-hover:rotate-90 transition-transform duration-300"
                    />
                  )}
                </button>

                {/* Answer (animated open/close) */}
                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100 mt-4"
                      : "grid-rows-[0fr] opacity-0 mt-0"
                  }`}
                >
                  <div className="overflow-hidden text-gray-400 text-base leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
