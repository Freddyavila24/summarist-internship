import Features from "@/components/features";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Numbers from "@/components/Numbers";
import Reviews from "@/components/Reviews";
import Landing from "./Landing";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Landing />
        <Features />
        <Reviews />
        <Numbers />
      </main>
      <Footer />
    </div>
  );
}
