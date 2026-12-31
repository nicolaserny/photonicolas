import type { ImageMetadata } from "astro";

export type GallerySlug = "travel" | "journey-into-nature";

export interface Photo {
  id: string;
  gallery: GallerySlug;
  title: string;
  place: string;
  country: string;
  /** ISO year-month, from the EXIF capture date */
  date: string;
  /** Decimal degrees north, from the EXIF GPS data */
  lat: number;
  /** True when the file has no GPS data and the latitude is that of the city */
  latApprox?: boolean;
  alt: string;
  /** Nicolas' own caption, from the IPTC metadata */
  note?: string;
  /** Colour taken from the photograph, used as the viewer background */
  room: string;
  /** Set when `room` is light and needs dark text */
  light?: boolean;
  image: ImageMetadata;
}

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.jpg", { eager: true });

const entries: Omit<Photo, "image" | "gallery">[] = [
  {
    id: "travel-01",
    title: "Notre-Dame at sunset",
    place: "Paris",
    country: "France",
    date: "2016-10",
    lat: 48.851,
    alt: "Notre-Dame cathedral and its spire at sunset, seen from under a stone bridge on the bank of the Seine.",
    note: "I went to downtown Paris to take some photos. I tried to capture some shots of Notre-Dame at sunset.",
    room: "#1b1a33",
  },
  {
    id: "travel-02",
    title: "Light over Manhattan",
    place: "New York",
    country: "United States",
    date: "2016-05",
    lat: 40.759,
    alt: "Black and white view over Midtown Manhattan skyscrapers, with rays of light breaking through heavy clouds.",
    note: "I took this shot at the Top of the Rock. I was very lucky because light conditions were just amazing!",
    room: "#161718",
  },
  {
    id: "travel-03",
    title: "Lower Manhattan across the water",
    place: "New York",
    country: "United States",
    date: "2016-05",
    lat: 40.7,
    latApprox: true,
    alt: "Black and white photograph of a coin-operated viewer in front of a calm bay, with the Lower Manhattan skyline in the mist.",
    room: "#d3d5d6",
    light: true,
  },
  {
    id: "travel-04",
    title: "From the Empire State Building",
    place: "New York",
    country: "United States",
    date: "2016-05",
    lat: 40.748,
    alt: "Panorama of Lower Manhattan and the Hudson River at dusk, with a pink glow in the clouds.",
    room: "#1c2033",
  },
  {
    id: "travel-05",
    title: "The valley at Stalheim",
    place: "Stalheim",
    country: "Norway",
    date: "2016-08",
    lat: 60.835,
    alt: "Deep green valley between steep rock walls, a river winding far below and a rowan tree with red berries in front.",
    note: "I took this shot at the Stalheim hotel. The view was just breathtaking!",
    room: "#1a2417",
  },
  {
    id: "travel-06",
    title: "Cairns above Trollstigen",
    place: "Trollstigen",
    country: "Norway",
    date: "2016-08",
    lat: 62.456,
    alt: "Small stone cairns on a rock ledge above a misty green valley crossed by a winding road.",
    note: "You can find cairns everywhere…",
    room: "#2b261c",
  },
  {
    id: "travel-07",
    title: "The river at Olden",
    place: "Olden",
    country: "Norway",
    date: "2016-08",
    lat: 61.83,
    alt: "Fast river blurred by a long exposure, below a forest and a mountain lit by the sun.",
    note: "It’s a lovely little town. You just have to walk around to discover amazing landscapes.",
    room: "#14271f",
  },
  {
    id: "travel-08",
    title: "Þingvellir national park",
    place: "Þingvellir",
    country: "Iceland",
    date: "2015-09",
    lat: 64.256,
    alt: "Panorama of a still blue lake with green islets and small trees reflected in the water.",
    note: "A piece of paradise.",
    room: "#0f2138",
  },
  {
    id: "travel-09",
    title: "The church at Hellnar",
    place: "Hellnar",
    country: "Iceland",
    date: "2015-09",
    lat: 64.747,
    alt: "White church with a dark red roof and steeple, alone in dry grass by the sea under a purple cloudy sky.",
    note: "What a lovely Icelandic place!",
    room: "#cfc7d6",
    light: true,
  },
  {
    id: "travel-10",
    title: "Autumn at Charance",
    place: "Gap",
    country: "France",
    date: "2016-12",
    lat: 44.581,
    alt: "Meadow in golden light, bare trees and an orange autumn forest below a rocky mountain ridge.",
    note: "Photo taken at Charance last fall.",
    room: "#3a1c07",
  },
  {
    id: "travel-11",
    title: "Forest path at Charance",
    place: "Gap",
    country: "France",
    date: "2016-12",
    lat: 44.58,
    alt: "Forest path covered with orange leaves, long shadows and a low sun shining between bare trees.",
    note: "Having a walk last fall.",
    room: "#33170a",
  },
  {
    id: "travel-12",
    title: "Bench in the snow",
    place: "Montréal",
    country: "Canada",
    date: "2017-01",
    lat: 45.556,
    alt: "Red wooden bench half buried in fresh snow under evergreen branches.",
    note: "Winter is just amazing at the botanical garden of Montréal. It was snowing when I took this shot.",
    room: "#e3e4e4",
    light: true,
  },
  {
    id: "travel-13",
    title: "The botanical garden in winter",
    place: "Montréal",
    country: "Canada",
    date: "2017-01",
    lat: 45.556,
    alt: "Black and white photograph of three round basins covered with snow in front of a dark wooden footbridge.",
    room: "#dedfe0",
    light: true,
  },
  {
    id: "travel-14",
    title: "Skiing on Mont Royal",
    place: "Montréal",
    country: "Canada",
    date: "2017-01",
    lat: 45.504,
    alt: "Black and white photograph of a lone skier on a snowy track, disappearing in the fog between dark trees.",
    note: "Skiing at Mont Royal park.",
    room: "#d6d7d8",
    light: true,
  },
  {
    id: "journey-into-nature-01",
    title: "Bergen from Mount Fløyen",
    place: "Bergen",
    country: "Norway",
    date: "2016-08",
    lat: 60.402,
    alt: "Black and white view of an empty bench on a hilltop above dark forest, with Bergen and its fjord beyond.",
    note: "Just enjoy the view of Bergen.",
    room: "#17191a",
  },
  {
    id: "journey-into-nature-02",
    title: "The fjord at Gudvangen",
    place: "Gudvangen",
    country: "Norway",
    date: "2016-08",
    lat: 60.881,
    alt: "Dark still fjord between two steep cliffs, with a thin waterfall on the left and heavy clouds above.",
    note: "A lovely piece of paradise.",
    room: "#1c1f1b",
  },
  {
    id: "journey-into-nature-03",
    title: "Waterfall near Briksdalsbreen",
    place: "Briksdal",
    country: "Norway",
    date: "2016-08",
    lat: 61.665,
    alt: "White waterfall blurred by a long exposure, falling over black rocks covered with yellow and green moss.",
    note: "I took a photo of this waterfall on my way to Briksdal glacier. I love the colour of the moss on this shot!",
    room: "#1b2210",
  },
  {
    id: "journey-into-nature-04",
    title: "The road near Hekla",
    place: "Hekla",
    country: "Iceland",
    date: "2015-09",
    lat: 63.886,
    alt: "Panorama of a dirt track curving through mossy lava fields towards low volcanic hills.",
    room: "#2a2430",
  },
  {
    id: "journey-into-nature-05",
    title: "River below Hekla",
    place: "Hekla",
    country: "Iceland",
    date: "2015-09",
    lat: 63.929,
    alt: "River winding through bright yellow-green grass, with the snow-streaked Hekla volcano on the horizon.",
    room: "#1f2836",
  },
  {
    id: "journey-into-nature-06",
    title: "Hut on Mount Fløyen",
    place: "Bergen",
    country: "Norway",
    date: "2016-08",
    lat: 60.402,
    alt: "White wooden hut alone in tall golden grass under a dark rainy sky.",
    note: "We were hiking at Mount Fløyen and I found this lovely hut. Bergen and its surroundings are full of surprises!",
    room: "#30230f",
  },
  {
    id: "journey-into-nature-07",
    title: "The road to Mývatn",
    place: "Mývatn",
    country: "Iceland",
    date: "2015-09",
    lat: 65.463,
    alt: "Panorama of a single white truck on a straight road across a black lava desert, with grey mountains behind.",
    room: "#26272a",
  },
  {
    id: "journey-into-nature-08",
    title: "Black beach in the rain",
    place: "East of Höfn",
    country: "Iceland",
    date: "2015-09",
    lat: 64.58,
    alt: "Black and white view from above of a black sand beach and white surf fading into the rain.",
    note: "On the road from Höfn to Egilsstaðir.",
    room: "#1b1c1d",
  },
  {
    id: "journey-into-nature-09",
    title: "Sunset at Höfn",
    place: "Höfn",
    country: "Iceland",
    date: "2015-09",
    lat: 64.249,
    alt: "Magenta and violet sunset over a still bay, with a dark headland reflected in the water.",
    note: "We were very lucky to capture a stunning and colourful sunset. Iceland is full of beauty!",
    room: "#1e1138",
  },
  {
    id: "journey-into-nature-10",
    title: "The shore at Arnarstapi",
    place: "Arnarstapi",
    country: "Iceland",
    date: "2015-09",
    lat: 64.767,
    alt: "Basalt sea stacks and rock pools in calm water, seen from a grassy cliff.",
    room: "#2a2119",
  },
  {
    id: "journey-into-nature-11",
    title: "Goðafoss",
    place: "Goðafoss",
    country: "Iceland",
    date: "2015-09",
    lat: 65.682,
    alt: "Panorama of the wide Goðafoss waterfall, with a tiny figure in yellow standing on the cliff at the right.",
    room: "#20251f",
  },
  {
    id: "journey-into-nature-12",
    title: "Blue ice at Jökulsárlón",
    place: "Jökulsárlón",
    country: "Iceland",
    date: "2015-09",
    lat: 64.043,
    alt: "Blocks of clear blue ice on a black sand beach, with a wave breaking over them at dusk.",
    note: "What an amazing and beautiful place!",
    room: "#18233d",
  },
  {
    id: "journey-into-nature-13",
    title: "Sea spray",
    place: "Vancouver",
    country: "Canada",
    date: "2013-09",
    lat: 49.3,
    latApprox: true,
    alt: "Drops of sea spray in sharp focus in front of a blurred rocky shore with pine trees and a red-roofed house.",
    room: "#c3cede",
    light: true,
  },
  {
    id: "journey-into-nature-14",
    title: "Bergen harbour",
    place: "Bergen",
    country: "Norway",
    date: "2016-08",
    lat: 60.411,
    alt: "White sailboat in Bergen harbour, in front of a row of red, yellow and white wooden houses.",
    note: "The colours of the houses are just amazing. What a lovely place!",
    room: "#20262c",
  },
];

export const photos: Photo[] = entries.map((entry) => ({
  ...entry,
  gallery: entry.id.startsWith("travel") ? "travel" : "journey-into-nature",
  image: files[`../assets/photos/${entry.id}.jpg`].default,
}));

export const galleries: { slug: GallerySlug; title: string; description: string; cover: string }[] = [
  {
    slug: "travel",
    title: "Travel",
    description:
      "Travel photographs by Nicolas Erny: Paris, New York, Montréal, the French Alps, Norway and Iceland.",
    cover: "travel-01",
  },
  {
    slug: "journey-into-nature",
    title: "Journey into nature",
    description:
      "Landscape photographs by Nicolas Erny: the waterfalls, lava fields and shores of Iceland, and the fjords of Norway.",
    cover: "journey-into-nature-09",
  },
];

export function photo(id: string): Photo {
  const found = photos.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown photo: ${id}`);
  return found;
}

export function inGallery(slug: GallerySlug): Photo[] {
  return photos.filter((p) => p.gallery === slug);
}

export function ratio(p: Photo): number {
  return p.image.width / p.image.height;
}

export function formatDate(date: string): string {
  return new Date(`${date}-15T12:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatLat(p: Photo): string {
  const degrees = Math.floor(p.lat);
  if (p.latApprox) return `${degrees}° N`;
  const minutes = Math.floor((p.lat - degrees) * 60);
  return `${degrees}°${String(minutes).padStart(2, "0")}′ N`;
}
