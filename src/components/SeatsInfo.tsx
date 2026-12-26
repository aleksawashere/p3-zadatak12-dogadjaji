type Props = {
    // ZAHTEV 8: props za slobodna i ukupna mesta
    free: number;
    capacity: number;
};

export default function SeatsInfo(props: Props) {
    return (
        <p className="mt-4 font-semibold">
            {/* ZAHTEV 8: broj slobodnih mesta, ili tekst kada ih nema */}
            {props.free === 0 ? "Rasprodato" : `Slobodno mesta: ${props.free} od ${props.capacity}`}
        </p>
    );
}
