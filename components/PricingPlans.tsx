"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openModal } from "@/redux/slices/modalSlice";
import { createCheckoutSession } from "@/lib/stripe";

type Plan = "yearly" | "monthly";

const PLANS = [
  {
    id: "yearly",
    name: "Premium Plus Yearly",
    price: "$99.00/year",
    description: "7-day free trial included",
  },
  {
    id: "monthly",
    name: "Premium Monthly",
    price: "$9.99/month",
    description: "No trial included",
  },
] as const;

export default function PricingPlans() {
  const [selectedPlan, setSelectedPlan] = useState<Plan>("monthly");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const authLoading = useAppSelector((state) => state.auth.loading);

  async function handleCheckout() {
    if (authLoading || loading) return;

    setMessage("");

    if (!user) {
      dispatch(openModal());
      return;
    }

    const isYearly = selectedPlan === "yearly";

    const priceId = isYearly
      ? process.env.NEXT_PUBLIC_STRIPE_YEARLY_PRICE_ID
      : process.env.NEXT_PUBLIC_STRIPE_MONTHLY_PRICE_ID;

    if (!priceId) {
      setMessage("Subscription price is not configured.");
      return;
    }

    setLoading(true);

    try {
      await createCheckoutSession(user.uid, priceId, isYearly);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to start checkout. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="pricing-plans">
      <h2 className="pricing-plans__title">Choose the plan that fits you</h2>

      <fieldset className="pricing-plans__options" disabled={loading}>
        <legend className="pricing-plans__sr-only">
          Select your subscription plan
        </legend>

        {PLANS.map((plan, index) => (
          <div key={plan.id}>
            {index === 1 && (
              <div className="pricing-plans__separator">
                <span />
                or
                <span />
              </div>
            )}

            <label
              className={`pricing-plan ${
                selectedPlan === plan.id ? "pricing-plan--active" : ""
              }`}
            >
              <input
                type="radio"
                name="subscription"
                value={plan.id}
                checked={selectedPlan === plan.id}
                onChange={() => {
                  setSelectedPlan(plan.id);
                  setMessage("");
                }}
                className="pricing-plan__radio"
              />

              <div className="pricing-plan__details">
                <h3 className="pricing-plan__name">{plan.name}</h3>

                <div className="pricing-plan__price">{plan.price}</div>

                <p className="pricing-plan__description">{plan.description}</p>
              </div>
            </label>
          </div>
        ))}
      </fieldset>

      <div className="pricing-checkout">
        <button
          type="button"
          className="btn pricing-checkout__btn"
          onClick={handleCheckout}
          disabled={authLoading || loading}
          aria-busy={loading}
        >
          {loading
            ? "Redirecting to checkout..."
            : selectedPlan === "yearly"
              ? "Start your free 7-day trial"
              : "Start your first month"}
        </button>

        <p className="pricing-checkout__guarantee">
          30-day money back guarantee, no questions asked.
        </p>

        {message && (
          <p className="pricing-checkout__message" role="alert">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
