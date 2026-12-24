import Link from "next/link";

export default async function Home() {
    const res = await fetch(`${process.env.API_URL}/api/events`, { cache: "no-store" });
    const events = (await res.json()) as { id: string; title: string }[];

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="mb-4 text-2xl font-bold">Događaji</h1>
            <ul className="flex flex-col gap-1">
                {events.map((e) => (
                    <li key={e.id}><Link href={`/dogadjaji/${e.id}`} className="text-indigo-600 hover:underline">{e.title}</Link></li>
                ))}
            </ul>
        </main>
    );
}
