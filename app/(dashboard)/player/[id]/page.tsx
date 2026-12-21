import AudioPlayer from "@/components/AudioPlayer";

interface PlayerPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PlayerPage({
  params,
}: PlayerPageProps) {
  const { id } = await params;

  return <AudioPlayer key={id} id={id} />;
}