export interface Project {
  slug: string;
  name: string;
  /** Street, then the locality after the last comma. */
  location: string;
  rooms: "2BHK" | "3BHK" | "4BHK";
  units: number;
  /** Dictionary key of the one-line description. */
  about: string;
  /** Missing until the client sends a photo of the actual house. */
  image?: string;
}

/**
 * A showcase of past work, not listings (owner, 2026-12-29): no prices, no "available" or "sold".
 * Approval type (RERA/CMDA/Panchayat) is never shown either, on the client's instruction.
 */
export const projects: Project[] = [
  {
    slug: "subam-house",
    name: "Subam House",
    location: "BV Nagar 3rd Main Rd, Moovarasampet",
    rooms: "3BHK",
    units: 6,
    about: "aboutSubam",
    image: "/images/projects/subam-house.webp",
  },
  {
    slug: "vk-maruthi",
    name: "VK Maruthi",
    location: "Neru High Rd, Moovarasampet",
    rooms: "2BHK",
    units: 5,
    about: "aboutMaruthi",
    image: "/images/projects/vk-maruthi.webp",
  },
  {
    slug: "kundrathur-villa",
    name: "Kundrathur Villa",
    location: "Priya Nagar, Kundrathur",
    rooms: "4BHK",
    units: 1,
    about: "aboutKundrathur",
  },
];

export const locality = (p: Project) => p.location.split(",").pop()!.trim();
