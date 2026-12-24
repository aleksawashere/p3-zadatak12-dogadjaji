// oblici podataka koje vraćaju rute – koriste ih i rute i stranice
export type EventDto = {
    id: string;
    title: string;
    startsAt: string;
    capacity: number;
    venue: string;
    city: string;
};

export type SeatsDto = {
    capacity: number; // ukupno mesta
    reserved: number; // zbir rezervisanih mesta
    free: number; // slobodna mesta
};
