export const services = [
  {
    slug: "building-construction",
    title: "Building Construction",
    summary:
      "Construction and rehabilitation for residential, commercial, office, institutional, and industrial buildings.",
    items: [
      "Warehouses and workshops",
      "Site facilities and ancillary structures",
      "Site preparation and foundations",
      "Reinforced concrete and masonry",
      "Structural works, roofing, and finishing",
      "External works and renovation",
    ],
  },
  {
    slug: "bridge-construction",
    title: "Bridge Construction",
    summary:
      "Construction and support works for bridges and related infrastructure.",
    items: [
      "Site preparation and access works",
      "Excavation and foundation works",
      "Abutments, piers, and reinforced concrete",
      "Drainage and culverts",
      "Approach roads, backfilling, and compaction",
      "Temporary access and support works",
    ],
  },
  {
    slug: "road-construction",
    title: "Road Construction and Rehabilitation",
    summary:
      "Road construction, earthworks, drainage, maintenance, and rehabilitation.",
    items: [
      "Clearing, grubbing, and site preparation",
      "Cut-and-fill and embankment construction",
      "Subgrade preparation and soil stabilization",
      "Sub-base, base-course, and pavement preparation",
      "Drainage channels, culverts, and road shoulders",
      "Road maintenance and rehabilitation",
    ],
  },
  {
    slug: "excavation-earthwork",
    title: "Excavation and Earthwork",
    summary:
      "Earthwork planned around site conditions, access, ground stability, drainage, safety, and environmental needs.",
    items: [
      "Bulk, foundation, and basement excavation",
      "Trenching and hard-ground excavation",
      "Cut-and-fill operations",
      "Soil removal and disposal",
      "Backfilling, grading, and compaction",
      "Site formation, hauling, and material transport",
    ],
  },
  {
    slug: "structural-support",
    title: "Structural Support, Shoring, and Temporary Piling",
    summary:
      "Temporary works to support excavation, foundations, and substructure construction, subject to project-specific engineering review.",
    items: [
      "Timber or steel shoring",
      "Soldier piles, sheet piling, and lagging",
      "Braced, raking, or propping systems",
      "Temporary retaining and trench support",
      "Excavation support planning and temporary-works coordination",
      "Protection of adjacent structures and excavation monitoring",
    ],
  },
  {
    slug: "equipment-rental",
    title: "Construction Equipment and Machinery Rental",
    summary:
      "Equipment rental for contractors, developers, public agencies, and project owners, subject to availability.",
    items: [
      "Excavators and wheel loaders",
      "Rollers, compactors, and dump trucks",
      "Cranes and forklifts",
      "Generators and concrete mixers",
      "Vibrators and dewatering pumps",
      "Trucks and transport vehicles",
    ],
  },
] as const;

export const additionalCapability = {
  title: "Construction Trading and Supply",
  summary:
    "Construction-related materials, equipment, and accessories, sourced to meet project specifications and client requirements.",
  items: [
    "Construction materials, reinforcement steel, and structural steel",
    "Cement, aggregates, pipes, and fittings",
    "Safety, formwork, shoring, and piling materials",
    "Hand tools, accessories, and personal protective equipment",
    "General project supplies",
  ],
} as const;

export type Service = (typeof services)[number];
