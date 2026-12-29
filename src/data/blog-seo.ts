export type BlogSeoInput = {
  slug: string;
  title: string;
  description: string;
  category: string;
  contentHtml: string;
};

const blogSeo: Record<string, { title: string; description: string; keywords: string[] }> = {
  "arcade-machine-pre-shipment-inspection-checklist": {
    title: "Arcade Machine Pre-Shipment Inspection Checklist | Ele-Amuse",
    description: "Check arcade machine configuration, function, workmanship, documents and packing before dispatch with this practical buyer inspection checklist.",
    keywords: ["arcade machine inspection", "pre-shipment inspection", "arcade machine quality control", "factory acceptance test", "arcade machine checklist"]
  },
  "arcade-machine-spare-parts-after-sales-guide": {
    title: "Arcade Machine Spare Parts & After-Sales Guide | Ele-Amuse",
    description: "Plan model-specific spare parts, warranty scope, remote troubleshooting and service workflows before buying commercial arcade machines.",
    keywords: ["arcade machine spare parts", "arcade machine after sales", "arcade machine warranty", "arcade machine maintenance", "arcade equipment service"]
  },
  "ce-rohs-ul-certification-checklist": {
    title: "Arcade Machine Import Compliance: CE, RoHS & US | Ele-Amuse",
    description: "Understand CE declarations, RoHS scope, FCC equipment authorization and US NRTL requirements before importing arcade machines.",
    keywords: ["arcade machine compliance", "CE declaration of conformity", "RoHS arcade machine", "FCC equipment authorization", "NRTL certification"]
  },

  "family-entertainment-center-equipment-list": {
    "title": "FEC Equipment List & Buying Plan | Ele-Amuse",
    "description": "Build an FEC equipment list by audience, floor space and operating model. Plan arcade categories, technical requirements and procurement priorities.",
    "keywords": [
      "family entertainment center equipment list",
      "FEC equipment",
      "family entertainment center arcade machines",
      "FEC equipment package",
      "arcade equipment for FEC"
    ]
  },

  "arcade-machine-wholesale-bulk-order-guide": {
    "title": "Arcade Machine Wholesale Guide | Ele-Amuse",
    "description": "Plan bulk arcade machine orders with guidance on MOQ, mixed models, container loading, spare parts and comparable wholesale quotations.",
    "keywords": [
      "arcade machine wholesale",
      "arcade machines wholesale",
      "bulk arcade machine order",
      "arcade machine MOQ",
      "mixed container arcade machines",
      "commercial arcade equipment"
    ]
  },

  "how-to-evaluate-arcade-machine-supplier": {
    "title": "Arcade Machine Supplier Checklist | Ele-Amuse",
    "description": "Assess arcade machine suppliers with this B2B checklist for specifications, quality control, spare parts, shipping terms and after-sales support.",
    "keywords": [
      "arcade machine supplier",
      "commercial arcade equipment supplier",
      "arcade game machine manufacturer",
      "arcade machine quality control",
      "arcade machine spare parts",
      "arcade machine wholesale"
    ]
  },
  "indoor-playground-equipment-guide": {
    "title": "Indoor Playground Equipment Guide for Operators | Ele-Amuse",
    "description": "Plan an indoor play center equipment mix with kiddie rides, interactive games, redemption machines and vending. Compare age zones, floor space and safety needs.",
    "keywords": [
      "indoor playground equipment",
      "indoor play center",
      "kiddie rides",
      "redemption games",
      "family entertainment"
    ]
  },
  "arcade-machines-for-sale-buyers-guide": {
    "title": "Arcade Machines for Sale: Commercial Buyer's Guide | Ele-Amuse",
    "description": "Compare commercial arcade machines by venue, budget, specifications and certifications. Learn MOQ, shipping terms and what to confirm before ordering.",
    "keywords": [
      "arcade machines for sale",
      "commercial arcade equipment",
      "arcade machine supplier",
      "MOQ",
      "shipping"
    ]
  },
  "how-to-start-a-family-entertainment-center": {
    "title": "How to Start a Family Entertainment Center | Ele-Amuse",
    "description": "Plan a family entertainment center with startup budget, floor layout, equipment mix and realistic ROI assumptions. A practical guide for new operators.",
    "keywords": [
      "how to start a family entertainment center",
      "FEC startup",
      "amusement equipment",
      "FEC budget",
      "arcade ROI"
    ]
  },
  "how-to-choose-kids-arcade-machines": {
    "title": "How to Choose Kids Arcade Machines for FECs | Ele-Amuse",
    "description": "Choose kids arcade machines by age group, floor space and payback. Compare kiddie rides, claw machines and redemption games for family entertainment centers.",
    "keywords": [
      "kids arcade machines",
      "kiddie rides",
      "family entertainment center",
      "claw machines",
      "redemption games"
    ]
  },
  "vr-simulator-motion-arcade-machines-guide": {
    "title": "VR Simulator Arcade Buying Guide: Space & Power | Ele-Amuse",
    "description": "Compare VR simulator player capacity, floor footprint, power draw and cycle time before buying motion arcade machines for your entertainment venue.",
    "keywords": [
      "VR simulator",
      "motion arcade machine",
      "VR arcade equipment",
      "player capacity",
      "power requirements"
    ]
  },
  "importing-arcade-machines-from-china": {
    "title": "Importing Arcade Machines from China: MOQ & Shipping | Ele-Amuse",
    "description": "Understand arcade machine MOQ, FOB vs CIF pricing, container loading and production lead times before importing commercial amusement equipment.",
    "keywords": [
      "importing arcade machines from China",
      "arcade machine MOQ",
      "FOB vs CIF",
      "amusement equipment shipping",
      "factory sourcing"
    ]
  },
  "arcade-industry-glossary": {
    "title": "Arcade Industry Glossary: MOQ, Redemption & Incoterms | Ele-Amuse",
    "description": "Learn the key terms arcade buyers use, from redemption games and kiddie rides to MOQ, FOB, CIF and Incoterms, with links to equipment examples.",
    "keywords": [
      "arcade industry glossary",
      "redemption game",
      "kiddie ride",
      "MOQ",
      "Incoterms"
    ]
  },
  "redemption-games-vs-prize-machines": {
    "title": "Redemption Games vs Prize Machines: Operator Guide | Ele-Amuse",
    "description": "Learn how ticket redemption games differ from direct prize machines, what each adds to an arcade floor and how operators should compare revenue models.",
    "keywords": [
      "redemption games vs prize machines",
      "ticket redemption game",
      "prize machine",
      "arcade operator",
      "arcade revenue"
    ]
  },
  "ce-rohs-ul-certification-checklist": {
    "title": "Arcade Machine Import Certifications: CE, RoHS & UL | Ele-Amuse",
    "description": "Check CE, RoHS, FCC and UL documentation before importing arcade machines. Learn what to verify in a factory certificate pack for your destination market.",
    "keywords": [
      "arcade machine certification",
      "CE",
      "RoHS",
      "UL",
      "FCC",
      "import compliance"
    ]
  },
  "southeast-asia-amusement-market-2026": {
    "title": "Southeast Asia Amusement Market & Sourcing Guide 2026 | Ele-Amuse",
    "description": "Explore Southeast Asia's amusement market outlook, arcade machine import demand and sourcing considerations for tropical entertainment venues.",
    "keywords": [
      "Southeast Asia amusement market",
      "arcade machine sourcing",
      "amusement equipment",
      "Southeast Asia imports",
      "tropical venues"
    ]
  }
};

export function getBlogSeo(post: BlogSeoInput) {
  return blogSeo[post.slug] || {
    title: `${post.title} | Ele-Amuse`,
    description: post.description,
    keywords: [post.category.replaceAll("-", " "), "arcade equipment", "amusement equipment"],
  };
}
