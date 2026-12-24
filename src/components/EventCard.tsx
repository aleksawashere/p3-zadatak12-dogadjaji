type Props = {
    title: string;
    startsAt: string;
    venue: string;
    city: string;
    capacity: number;
};

export default function EventCard({ title, startsAt, venue, city, capacity }: Props) {
    return (
        <div className="rounded-lg border p-6 shadow-sm">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="mt-2 text-gray-600">{venue}, {city}</p>
            <p className="text-gray-600">Datum: {new Date(startsAt).toLocaleDateString("sr-RS")}</p>
            <p className="mt-2 font-semibold">Mesta: {capacity}</p>
        </div>
    );
}
