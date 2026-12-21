"use client";

import { useState } from "react";
import { AiOutlineDown, AiOutlineUp } from "react-icons/ai";

const FAQS = [
  {
    question: "How does the free 7-day trial work?",
    answer:
      "Begin your complimentary 7-day trial with a Summarist annual membership. You are under no obligation to continue your subscription, and you will only be billed when the trial period expires. With Premium access, you can learn at your own pace and as frequently as you desire, and you may terminate your subscription prior to the conclusion of the 7-day free trial.",
  },
  {
    question:
      "Can I switch subscriptions from monthly to yearly, or yearly to monthly?",
    answer:
      "You can manage your subscription and change your membership plan through your billing settings.",
  },
  {
    question: "What's included in the Premium plan?",
    answer:
      "Premium gives you unlimited access to our collection of book summaries in both audio and text formats, allowing you to learn anytime and anywhere.",
  },
  {
    question: "Can I cancel during my trial or subscription?",
    answer:
      "You can cancel your subscription through your billing settings. Cancel before your free trial ends to avoid being charged.",
  },
];

export default function PricingFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  function toggleFAQ(index: number) {
    setActiveIndex((previous) => (previous === index ? null : index));
  }

  return (
    <section className="pricing-faq" aria-label="Frequently asked questions">
      {FAQS.map((faq, index) => (
        <div className="pricing-faq__item" key={index}>
          <h2>
            <button
              id={`faq-button-${index}`}
              className="pricing-faq__question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              <span>{faq.question}</span>

              {activeIndex === index ? <AiOutlineUp /> : <AiOutlineDown />}
            </button>
          </h2>

          <div
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-button-${index}`}
            className="pricing-faq__answer"
            hidden={activeIndex !== index}
          >
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
