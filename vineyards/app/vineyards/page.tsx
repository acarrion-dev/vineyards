import prisma from "@/lib/prisma";

export default async function VineyardsPage() {
  const vineyards = await prisma.vineyard.findMany({
    orderBy: { name: "asc" },
  });

  type VineyardItem = Awaited<ReturnType<typeof prisma.vineyard.findMany>>[number];

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold mb-4">Vineyards</h1>
      {vineyards.length === 0 ? (
        <p className="text-sm text-gray-500">No vineyards found.</p>
      ) : (
        <ul className="space-y-2">
          {vineyards.map((v: VineyardItem) => (
            <li key={v.id} className="rounded border p-3">
              <div className="font-medium">{v.name}</div>
              <div className="text-sm text-gray-600">{v.region}</div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
