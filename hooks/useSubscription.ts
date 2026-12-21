"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";

import { db } from "@/firebase/Configs";
import { useAppSelector } from "@/redux/hooks";

type SubscriptionPlan = "basic" | "premium" | "premium-plus";

const MONTHLY_PRICE_ID = process.env.NEXT_PUBLIC_STRIPE_MONTHLY_PRICE_ID;

const YEARLY_PRICE_ID = process.env.NEXT_PUBLIC_STRIPE_YEARLY_PRICE_ID;

export default function useSubscription() {
  const user = useAppSelector((state) => state.auth.user);
  const authLoading = useAppSelector((state) => state.auth.loading);

  const [plan, setPlan] = useState<SubscriptionPlan>("basic");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [verifiedUid, setVerifiedUid] = useState<string | null>(null);

  const uid = user?.uid;

  useEffect(() => {
    setPlan("basic");
    setError("");
    setVerifiedUid(null);

    // Wait for Firebase authentication
    if (authLoading) {
      setLoading(true);
      return;
    }

    // Logged-out user
    if (!uid) {
      setLoading(false);
      return;
    }

    // Verify Stripe configuration
    if (!MONTHLY_PRICE_ID || !YEARLY_PRICE_ID) {
      setError("Stripe price IDs are missing.");
      setLoading(false);
      return;
    }

    setLoading(true);

    const subscriptionsRef = collection(db, "customers", uid, "subscriptions");

    // Only active subscriptions and free trials
    const subscriptionsQuery = query(
      subscriptionsRef,
      where("status", "in", ["active", "trialing"]),
    );

    const unsubscribe = onSnapshot(
      subscriptionsQuery,
      (snapshot) => {
        let currentPlan: SubscriptionPlan = "basic";

        snapshot.forEach((document) => {
          const subscription = document.data();

          // Support multiple Stripe price formats
          const priceIds = [
            typeof subscription.price === "string"
              ? subscription.price
              : subscription.price?.id,

            ...(Array.isArray(subscription.prices)
              ? subscription.prices.map((price) =>
                  typeof price === "string" ? price : price?.id,
                )
              : []),

            ...(Array.isArray(subscription.items)
              ? subscription.items.map((item) => item.price?.id)
              : []),
          ];

          // Temporary debugging
          console.log("Subscription detected:", {
            status: subscription.status,
            priceIds,
          });

          // Yearly subscription
          if (priceIds.includes(YEARLY_PRICE_ID)) {
            currentPlan = "premium-plus";
          }

          // Monthly subscription
          else if (
            priceIds.includes(MONTHLY_PRICE_ID) &&
            currentPlan !== "premium-plus"
          ) {
            currentPlan = "premium";
          }
        });

        console.log("Subscription result:", {
          plan: currentPlan,
          isPremium: currentPlan !== "basic",
          subscriptionsFound: snapshot.size,
        });

        setPlan(currentPlan);
        setVerifiedUid(uid);
        setError("");
        setLoading(false);
      },
      (firebaseError) => {
        console.error("Subscription verification failed:", firebaseError);

        setPlan("basic");
        setVerifiedUid(null);
        setError("Unable to load subscription.");
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [uid, authLoading]);

  const subscriptionLoading =
    authLoading || loading || (Boolean(uid) && verifiedUid !== uid && !error);

  const isPremium =
    Boolean(uid) &&
    verifiedUid === uid &&
    !subscriptionLoading &&
    !error &&
    (plan === "premium" || plan === "premium-plus");

  return {
    plan,
    isPremium,
    loading: subscriptionLoading,
    error,
  };
}
