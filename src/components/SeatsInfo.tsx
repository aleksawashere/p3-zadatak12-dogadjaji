type Props = {
    free: number;
    capacity: number;
};

export default function SeatsInfo({ free, capacity }: Props) {
    if (free === 0) return <p className="mt-4 font-semibold text-red-700">Rasprodato</p>;
    return <p className="mt-4 font-semibold">{`Slobodno mesta: ${free} od ${capacity}`}</p>;
}
