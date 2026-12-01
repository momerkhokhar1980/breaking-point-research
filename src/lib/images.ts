import award from "@/assets/south-asia-award-2026.jpg.asset.json";
import conference from "@/assets/omer-conference-room.png.asset.json";
import crew from "@/assets/crew-briefing-session.jpg.asset.json";
import driver from "@/assets/driver-safety-session.jpg.asset.json";
import hall from "@/assets/workforce-hall-session.jpg.asset.json";
import logo from "@/assets/hro-centra-logo.jpg.asset.json";
import office from "@/assets/omer-executive-office.jpg.asset.json";
import plaques from "@/assets/omer-office-plaques.jpg.asset.json";

export type SiteImage = { url: string; width: number; height: number; alt: string };

export const IMAGES = {
  logo: {
    url: logo.url,
    width: 318,
    height: 318,
    alt: "HRO Centra logo: Center Of Workforce Excellence",
  },
  office: {
    url: office.url,
    width: 1280,
    height: 1920,
    alt: "Omer Younus Khokhar standing at his desk in the HRO Centra office",
  },
  conference: {
    url: conference.url,
    width: 313,
    height: 594,
    alt: "Omer Younus Khokhar presenting in a conference room",
  },
  plaques: {
    url: plaques.url,
    width: 960,
    height: 1280,
    alt: "Omer Younus Khokhar seated in his office beside a wall of plaques and awards",
  },
  award: {
    url: award.url,
    width: 1024,
    height: 572,
    alt: "2026 South Asia award announcement from Wealth & Finance International for HRO Centra",
  },
  crew: {
    url: crew.url,
    width: 1021,
    height: 959,
    alt: "Omer Younus Khokhar briefing a Unilever Magnum distribution crew around a table with Urdu safety posters",
  },
  driver: {
    url: driver.url,
    width: 998,
    height: 557,
    alt: "Omer Younus Khokhar pointing at a screen during a driver safety session at the Sherry Associates kick-off",
  },
  hall: {
    url: hall.url,
    width: 1600,
    height: 900,
    alt: "A full training hall of site workers listening to Omer Younus Khokhar",
  },
} satisfies Record<string, SiteImage>;
