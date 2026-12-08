/** Calendrier officiel du Tour 2027 (affiche « Tour 2027 »). */
export type Tour2027Stop = {
  ville: string;
  /** Lignes sous la ville (nom de l'événement, thème…). */
  details?: string[];
  /** Dates affichées telles que sur l'affiche. */
  dates: string;
  /** Bornes pour calculer « prochaine étape / passée » (absentes = date à préciser). */
  debut?: string;
  fin?: string;
  /** Marché où l'on peut réserver un stand. */
  stand: boolean;
  phare?: boolean;
};

export const TOUR_2027: Tour2027Stop[] = [
  { ville: "Bohicon", dates: "11 au 17 Janvier", debut: "2027-01-11", fin: "2027-01-17", stand: true },
  { ville: "Lokossa", dates: "25 au 28 Février", debut: "2027-02-25", fin: "2027-02-28", stand: true },
  { ville: "Porto-Novo", dates: "25 au 28 Mars", debut: "2027-03-25", fin: "2027-03-28", stand: true },
  { ville: "Ouidah", dates: "29 Avril au 02 Mai", debut: "2027-04-29", fin: "2027-05-02", stand: true },
  {
    ville: "Cotonou",
    details: ["Gala des FenouLoves Éd.4", "Thème : Mariage coutumier"],
    dates: "05 Juin",
    debut: "2027-06-05",
    fin: "2027-06-05",
    stand: false,
  },
  { ville: "Abomey", dates: "08 au 11 Juillet", debut: "2027-07-08", fin: "2027-07-11", stand: true },
  {
    ville: "Cotonou",
    details: ["GRAND FENOU HIGBÉ Éd. 5"],
    dates: "24 au 29 Août",
    debut: "2027-08-24",
    fin: "2027-08-29",
    stand: true,
    phare: true,
  },
  { ville: "Consommons local", dates: "Octobre", stand: true },
  { ville: "Sèmè", dates: "22 au 26 Décembre", debut: "2027-12-22", fin: "2027-12-26", stand: true },
];
