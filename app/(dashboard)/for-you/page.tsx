import SelectedBook from "@/components/SelectedBook";
import RecommendedBooks from "@/components/RecommendedBooks";
import SuggestedBooks from "@/components/SuggestedBooks";

export default function ForYouPage() {
  return (
    <main className="for-you">
      <SelectedBook />

      <RecommendedBooks />

      <SuggestedBooks />
    </main>
  );
}
