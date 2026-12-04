import busDepot from "@/assets/bus-depot-team.jpg.asset.json";
import cityOffice from "@/assets/omer-city-office-portrait.jpg.asset.json";
import classroom from "@/assets/workers-classroom-session.jpg.asset.json";
import dashChange from "@/assets/hr-dashboard-transformation-tracker.jpg.asset.json";
import dashTraining from "@/assets/hr-dashboard-training-impact.jpg.asset.json";
import dashWorkforce from "@/assets/hr-dashboard-workforce-overview.jpg.asset.json";
import strategySession from "@/assets/executive-strategy-session.jpg.asset.json";
import globalAward from "@/assets/global-awards-winner-2026-27.png.asset.json";
import podium from "@/assets/omer-podium-talk.jpg.asset.json";
import safetyHall from "@/assets/safety-hall-session.jpg.asset.json";
import siteGroup from "@/assets/site-team-group-photo.jpg.asset.json";
import siteSession from "@/assets/site-team-session.jpg.asset.json";
import teamPresentation from "@/assets/omer-team-presentation.png.asset.json";
import wfMark from "@/assets/wealth-finance-international-mark.png.asset.json";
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
  strategySession: {
    url: strategySession.url,
    width: 1920,
    height: 1434,
    alt: "Omer Younus Khokhar presenting business strategy to a room of managers in a bright city office",
  },
  safetyHall: {
    url: safetyHall.url,
    width: 1600,
    height: 900,
    alt: "Omer Younus Khokhar addressing a full hall of site workers beneath workplace safety banners",
  },
  classroom: {
    url: classroom.url,
    width: 1600,
    height: 1200,
    alt: "Site workers seated in a training room while Omer Younus Khokhar presents from the front",
  },
  siteSession: {
    url: siteSession.url,
    width: 960,
    height: 1280,
    alt: "Omer Younus Khokhar explaining a point to a mixed Chinese and Pakistani project team in a meeting room",
  },
  siteGroup: {
    url: siteGroup.url,
    width: 1280,
    height: 960,
    alt: "Omer Younus Khokhar with a Chinese and Pakistani project team outside their site office after a session",
  },
  busDepot: {
    url: busDepot.url,
    width: 1600,
    height: 1200,
    alt: "Omer Younus Khokhar in a safety vest with a transport operations team at a bus depot",
  },
  podium: {
    url: podium.url,
    width: 960,
    height: 1280,
    alt: "Omer Younus Khokhar speaking from a podium",
  },
  cityOffice: {
    url: cityOffice.url,
    width: 1024,
    height: 1024,
    alt: "Portrait of Omer Younus Khokhar in a dark suit in a bright office",
  },
  teamPresentation: {
    url: teamPresentation.url,
    width: 313,
    height: 447,
    alt: "Omer Younus Khokhar presenting charts to a team around a table",
  },
  globalAward: {
    url: globalAward.url,
    width: 1722,
    height: 1710,
    alt: "Corporate LiveWire Global Awards 2026/27 winner badge",
  },
  wfMark: {
    url: wfMark.url,
    width: 216,
    height: 107,
    alt: "Wealth & Finance International",
  },
  dashWorkforce: {
    url: dashWorkforce.url,
    width: 1792,
    height: 1008,
    alt: "HR dashboard: workforce overview with headcount by tier, workforce mix and attrition trend",
  },
  dashTraining: {
    url: dashTraining.url,
    width: 1792,
    height: 1008,
    alt: "HR dashboard: training impact with hours by program, sessions per month and language split",
  },
  dashChange: {
    url: dashChange.url,
    width: 1792,
    height: 1008,
    alt: "HR dashboard: transformation tracker with rollout by phase, change readiness and performance ratings",
  },
} satisfies Record<string, SiteImage>;
