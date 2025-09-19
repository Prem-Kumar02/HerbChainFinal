import { notFound } from "next/navigation";

interface BatchPageProps {
  params: { batchId: string };
}

export default async function BatchPage({ params }: BatchPageProps) {
  const { batchId } = params;

  // Call your backend API to fetch batch data
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/verify/${batchId}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return notFound();
  }

  const batch = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Batch Details</h1>
      <p>
        <strong>ID:</strong> {batch.id}
      </p>
      <p>
        <strong>Crop:</strong> {batch.herb_name}
      </p>
      <p>
        <strong>Date:</strong> {batch.createdAt}
      </p>
      {/* add more fields as needed */}
    </div>
  );
}
