export type LandmarkIcon = "wall" | "palace" | "market" | "dye" | "museum" | "university";

export interface Landmark {
  id: string;
  name: string;
  description: string;
  icon: LandmarkIcon;
}

export interface Era {
  id: string;
  title: string;
  text: string;
  highlight?: boolean;
}

export interface Step {
  id: string;
  title: string;
  text: string;
}

export const landmarks: Landmark[] = [
  {
    id: "walls",
    name: "Kano City Walls",
    description:
      "The ancient ramparts and gates that once defined the city's limits. Today the city has long grown past them.",
    icon: "wall",
  },
  {
    id: "palace",
    name: "Gidan Rumfa",
    description:
      "The Emir's Palace and the historic heart of Kano, surrounded by the old city's lanes and living quarters.",
    icon: "palace",
  },
  {
    id: "kurmi",
    name: "Kurmi Market",
    description:
      "One of West Africa's oldest markets, a trading hub that has drawn merchants, workers and new residents to Kano for generations.",
    icon: "market",
  },
  {
    id: "dye",
    name: "Kofar Mata Dye Pits",
    description:
      "Kano's centuries-old indigo dye pits, a living craft tradition that still anchors the city's identity.",
    icon: "dye",
  },
  {
    id: "makama",
    name: "Gidan Makama Museum",
    description:
      "A historic residence turned museum, keeping the story of Kano's rulers, crafts and daily life.",
    icon: "museum",
  },
  {
    id: "buk",
    name: "Bayero University Kano",
    description:
      "The modern face of Kano's growth, drawing thousands of students who need homes in the neighbourhoods around campus.",
    icon: "university",
  },
];

export const eras: Era[] = [
  {
    id: "walled",
    title: "01 · The walled city",
    text: "Life gathers around the palace, the market and the walls. Housing is dense and inherited.",
  },
  {
    id: "trading",
    title: "02 · The trading capital",
    text: "Commerce pulls in newcomers, and new neighbourhoods spread beyond the old gates.",
  },
  {
    id: "modern",
    title: "03 · The modern city",
    text: "Universities, businesses and young families reach every corner of Kano. Good rentals are harder to find than ever.",
  },
  {
    id: "crest",
    title: "04 · Crest",
    text: "One place to see what is available, where, and on what terms.",
    highlight: true,
  },
];

export const areas: string[] = [
  "Nasarawa",
  "Sabon Gari",
  "Gwale",
  "Fagge",
  "Tarauni",
  "Near campus",
];

export const steps: Step[] = [
  {
    id: "search",
    title: "Search",
    text: "Filter by area, price, property type and rooms to see homes that fit.",
  },
  {
    id: "compare",
    title: "Compare terms",
    text: "See the price and how flexible the landlord is, before you make contact.",
  },
  {
    id: "reach",
    title: "Reach the landlord",
    text: "Send an inquiry directly. No commission on bookings.",
  },
];
