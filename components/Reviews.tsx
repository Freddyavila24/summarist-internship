"use client";
import { BsStarFill } from "react-icons/bs";
import { useAppDispatch } from "@/redux/hooks";
import { openModal } from "@/redux/slices/modalSlice";
const reviews = [
  {
    id: 1,
    name: "Hanna M.",
    rating: 5,
    body: (
      <>
        This app has been a <b>game-changer</b> for me! It&apos;s saved me so
        much time and effort in reading and comprehending books. Highly
        recommend it to all book lovers.
      </>
    ),
  },
  {
    id: 2,
    name: "David B.",
    rating: 5,
    body: (
      <>
        I love this app! It provides <b>concise and accurate summaries</b> of
        books in a way that is easy to understand. It&apos;s also very
        user-friendly and intuitive.
      </>
    ),
  },
  {
    id: 3,
    name: "Nathan S.",
    rating: 5,
    body: (
      <>
        This app is a great way to get the main takeaways from a book without
        having to read the entire thing.{" "}
        <b>The summaries are well-written and informative.</b> Definitely worth
        downloading.
      </>
    ),
  },
  {
    id: 4,
    name: "Ryan R.",
    rating: 5,
    body: (
      <>
        If you&apos;re a busy person who{" "}
        <b>loves reading but doesn&apos;t have the time</b> to read every book
        in full, this app is for you! The summaries are thorough and provide a
        great overview of the book&apos;s content.
      </>
    ),
  },
];

export default function Reviews() {
  const dispatch = useAppDispatch();
  return (
    <section id="reviews">
      <div className="row">
        <div className="container">
          <div className="section__title">What our members say</div>

          <div className="reviews__wrapper">
            {reviews.map((review) => (
              <div className="review" key={review.id}>
                <div className="review__header">
                  <div className="review__name">{review.name}</div>

                  <div className="review__stars">
                    {Array.from({ length: review.rating }, (_, index) => (
                      <BsStarFill key={index} />
                    ))}
                  </div>
                </div>

                <div className="review__body">{review.body}</div>
              </div>
            ))}
          </div>

          <div className="reviews__btn--wrapper">
            <button className="btn home__cta--btn" onClick={() => dispatch(openModal())}>
              Login
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
