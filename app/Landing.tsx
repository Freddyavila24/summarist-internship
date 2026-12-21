"use client";

import NextImage from "next/image";
import LandingImage from "@/public/assets/landing.png";
import { openModal } from "@/redux/slices/modalSlice";
import { useAppDispatch } from "@/redux/hooks";

export default function Landing() {
  const dispatch = useAppDispatch();

  // Open the login modal
  function handleLogin() {
    dispatch(openModal());
  }

  return (
    <section id="landing">
      <div className="container">
        <div className="row">
          <div className="landing__wrapper">
            <div className="landing__content">
              <div className="landing__content__title">
                Gain more knowledge <br className="remove--tablet" />
                in less time
              </div>

              <div className="landing__content__subtitle">
                Great summaries for busy people,
                <br className="remove--tablet" />
                individuals who barely have time to read,
                <br className="remove--tablet" />
                and even people who don’t like to read.
              </div>

              <button
                type="button"
                className="btn home__cta--btn"
                onClick={handleLogin}
              >
                Login
              </button>
            </div>

            <figure className="landing__image--mask">
              <NextImage
                src={LandingImage}
                alt="Summarist landing illustration"
                priority
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
