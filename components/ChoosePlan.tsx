import Image from "next/image";
import { FaFileAlt, FaSeedling, FaHandshake } from "react-icons/fa";

import PricingImage from "@/public/assets/pricing-top.png";
import PricingPlans from "@/components/PricingPlans";
import PricingFAQ from "@/components/PricingFAQ";
import Footer from "@/components/Footer";

export default function ChoosePlan() {
  return (
    <main className="choose-plan">
      {/* Hero section */}
      <section className="pricing-hero">
        <h1 className="pricing-hero__title">
          Get unlimited access to many amazing books to read
        </h1>

        <p className="pricing-hero__subtitle">
          Turn ordinary moments into amazing learning opportunities
        </p>

        <figure className="pricing-hero__image">
          <Image
            src={PricingImage}
            alt="Subscription plan illustration"
            priority
          />
        </figure>
      </section>

      {/* Premium benefits */}
      <section className="pricing-benefits">
        <div className="pricing-benefits__item">
          <FaFileAlt />

          <p>
            <strong>Key ideas in few min</strong> with many books to read
          </p>
        </div>

        <div className="pricing-benefits__item">
          <FaSeedling />

          <p>
            <strong>3 million people</strong> growing with Summarist everyday
          </p>
        </div>

        <div className="pricing-benefits__item">
          <FaHandshake />

          <p>
            <strong>Precise recommendations</strong> and collections curated by
            experts
          </p>
        </div>
      </section>

      {/* Subscription options */}
      <PricingPlans />

      {/* Frequently asked questions */}
      <PricingFAQ />

      {/* Existing footer */}
      <Footer />
    </main>
  );
}
