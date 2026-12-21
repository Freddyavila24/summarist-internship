import { db } from "@/firebase/Configs";
import { addDoc, collection, onSnapshot } from "firebase/firestore";

export async function createCheckoutSession(
  uid: string,
  priceId: string,
  isYearly: boolean,
) {
  const checkoutSessionRef = await addDoc(
    collection(db, "customers", uid, "checkout_sessions"),
    {
      price: priceId,
      mode: "subscription",
      success_url: `${window.location.origin}/for-you`,
      cancel_url: `${window.location.origin}/choose-plan`,
      ...(isYearly && { trial_period_days: 7 }),
    },
  );

  return new Promise<void>((resolve, reject) => {
    const timeout = setTimeout(() => {
      unsubscribe();
      reject(new Error("Checkout session timed out."));
    }, 60000);

    const unsubscribe = onSnapshot(
      checkoutSessionRef,
      (snapshot) => {
        const data = snapshot.data();

        if (data?.error) {
          clearTimeout(timeout);
          unsubscribe();
          reject(new Error(data.error.message));
          return;
        }

        if (data?.url) {
          clearTimeout(timeout);
          unsubscribe();
          window.location.assign(data.url);
          resolve();
        }
      },
      (error) => {
        clearTimeout(timeout);
        unsubscribe();
        reject(error);
      },
    );
  });
}
