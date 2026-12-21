import BookDetails from "@/components/BookDetails";

interface BookPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BookPage({
  params,
}: BookPageProps) {
  const { id } = await params;

  return <BookDetails id={id} />;
}