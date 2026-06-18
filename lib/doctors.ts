export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialty: string;
  quote: string;
  image: string;
}

export const doctors: Doctor[] = [
  {
    id: "dr-karun",
    name: "Dr. Karun",
    qualification: "BDS, MDS (Oral & Maxillofacial Surgery)",
    specialty: "Implantology & Smile Design",
    quote: "My mission is to deliver painless, world-class dental care while building a lifetime of healthy smiles.",
    image: "/images/doctors/dr-karun.svg",
  },
];
