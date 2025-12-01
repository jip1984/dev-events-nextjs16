// Centralized events data for use across the app
// Images are located in /public/images

export type EventItem = {
  title: string;
  image: string; // path under /public
  slug: string;
  location: string;
  date: string; // e.g., "2026-03-18"
  time: string; // e.g., "09:00"
};

export const events: EventItem[] = [
  {
    title: "React Summit 2026",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Amsterdam, NL",
    date: "2026-06-12",
    time: "09:00",
  },
  {
    title: "JSConf EU 2026",
    image: "/images/event2.png",
    slug: "jsconf-eu-2026",
    location: "Berlin, DE",
    date: "2026-05-22",
    time: "10:00",
  },
  {
    title: "Next.js Conf 2026",
    image: "/images/event3.png",
    slug: "nextjs-conf-2026",
    location: "San Francisco, USA",
    date: "2026-10-07",
    time: "09:30",
  },
  {
    title: "PyCon 2026",
    image: "/images/event4.png",
    slug: "pycon-2026",
    location: "Portland, USA",
    date: "2026-04-18",
    time: "08:30",
  },
  {
    title: "Hack The North 2026",
    image: "/images/event5.png",
    slug: "hack-the-north-2026",
    location: "Waterloo, Canada",
    date: "2026-09-11",
    time: "18:00",
  },
  {
    title: "AWS re:Invent 2026",
    image: "/images/event6.png",
    slug: "aws-reinvent-2026",
    location: "Las Vegas, USA",
    date: "2026-12-01",
    time: "09:00",
  },
];
