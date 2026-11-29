export function unsplash(id: string, width = 2000) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const photos = {
  hero: {
    id: "photo-1611273426858-450d8e3c9fce",
    alt: "A dark-hulled tanker moored at a refinery berth, with steam rising from a stack under a gold and grey sky.",
    caption: "A products tanker at a third-party refinery berth. We nominate into steel we do not own.",
  },
  refinery: {
    id: "photo-1516937941344-00b4e0337589",
    alt: "A refinery complex of distillation towers and pipe racks under a heavy overcast sky.",
    caption: "Refinery gate. Our products book starts where someone else’s unit ends.",
  },
  piping: {
    id: "photo-1513828583688-c52646db42da",
    alt: "Stainless process piping, valves, and a blue industrial fan inside a plant.",
    caption: "Terminal and plant piping. The gas desk sells a scheduled path, not a picture of a pipe.",
  },
  jet: {
    id: "photo-1464037866556-6812c9d1c72e",
    alt: "A commercial jet parked at an airport gate at dusk, with a jet bridge and ground equipment on the apron.",
    caption: "Jet A is sold against a window and an inspector, not against a hopeful ETA.",
  },
  yard: {
    id: "photo-1494412651409-8963ce7935a7",
    alt: "Aerial view of a container terminal yard, with stacked containers in rows between gantry cranes.",
    caption: "Container yard. Our chassis pools sit in the rows behind gates like these.",
  },
  terminal: {
    id: "photo-1578575437130-527eed3abbec",
    alt: "Container ships alongside quay cranes at a harbor terminal, seen across calm water.",
    caption: "Quay cranes and boxes. Intermodal equipment is the other half of the house.",
  },
  ship: {
    id: "photo-1605745341112-85968b19335b",
    alt: "A large container ship with a light blue hull underway on open water under a cloudy sky.",
    caption: "Ocean leg. We arrange the cargo. We do not pretend to be the carrier.",
  },
  trailers: {
    id: "photo-1565793298595-6a879b1d9492",
    alt: "Aerial view of semi-trailers parked in angled rows on a concrete lot beside a highway.",
    caption: "Trailer rows. Dispatch starts from a yard, not from a spreadsheet alone.",
  },
  welder: {
    id: "photo-1504328345606-18bbc8c9d7d1",
    alt: "A welder in a dark helmet and jacket working on metal, with sparks close to the camera.",
    caption: "Bay work at the standard Marcus Chen still signs: an open defect does not roll.",
  },
  construction: {
    id: "photo-1541888946425-d81bb19240f5",
    alt: "Workers in hard hats and high-visibility vests standing on a large construction deck above exposed rebar.",
    caption: "Heavy construction. Bitumen buyers live on calendars like this one, in paving season.",
  },
} as const;
