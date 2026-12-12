/**
 * Single source of truth for all Vishnu Infra content.
 * Only company-supplied information is stored here.
 * Add new projects / machinery / gallery images by extending these arrays.
 */

import heroHighway from "@/assets/hero-highway.jpg";
import aboutRoad from "@/assets/about-road.jpg";
import machineryFleet from "@/assets/machinery-fleet.jpg";
import projectExpressway from "@/assets/project-expressway.jpg";
import projectBridge from "@/assets/project-bridge.jpg";
import projectEarthwork from "@/assets/project-earthwork.jpg";
import projectNight from "@/assets/project-night.jpg";
import whyChoose from "@/assets/why-choose.jpg";
import nagarjunaSagarDam from "@/assets/nagarjuna-sagar-dam.jpg";
import varanasiKolkataSector3 from "@/assets/varanasi-kolkata-sector3.jpg";
import varanasiKolkataSector6 from "@/assets/varanasi-kolkata-sector6.jpg";
import bhanpuraCanal from "@/assets/bhanpura-canal.jpg";
import bhanpuraCanalReal from "@/assets/bhanpura-canal-real.jpg";
import delhiMumbaiExpressway from "@/assets/delhi-mumbai-expressway.jpg";
import hapurBypass from "@/assets/hapur-bypass.jpg";
import akkalkotHighway from "@/assets/akkalkot-highway.jpg";
import multaiHighway from "@/assets/multai-highway.jpg";
import mahobaBypass from "@/assets/mahoba-bypass.jpg";
import galleryRoad1 from "@/assets/gallery-road-1.jpg";
import galleryRoad2 from "@/assets/gallery-road-2.jpg";
import galleryRoad3 from "@/assets/gallery-road-3.jpg";
import galleryRoad4 from "@/assets/gallery-road-4.jpg";
import galleryMachinery1 from "@/assets/gallery-machinery-1.jpg";
import galleryMachinery2 from "@/assets/gallery-machinery-2.jpg";
import galleryMachinery3 from "@/assets/gallery-machinery-3.jpg";
import galleryMachinery4 from "@/assets/gallery-machinery-4.jpg";
import galleryMachinery5 from "@/assets/gallery-machinery-5.jpg";
import galleryMachinery6 from "@/assets/gallery-machinery-6.jpg";
import galleryMachinery7 from "@/assets/gallery-machinery-7.jpg";
import galleryMachinery8 from "@/assets/gallery-machinery-8.jpg";
import galleryMachinery9 from "@/assets/gallery-machinery-9.jpg";
import galleryMachinery10 from "@/assets/gallery-machinery-10.jpg";
import galleryMachinery11 from "@/assets/gallery-machinery-11.jpg";
import galleryMachineryAmmannRoller from "@/assets/gallery-machinery-ammann-roller.jpg";
import gallerySite1 from "@/assets/gallery-site-1.jpg";
import gallerySite2 from "@/assets/gallery-site-2.jpg";
import galleryInfra1 from "@/assets/gallery-infra-1.jpg";
import galleryInfra2 from "@/assets/gallery-infra-2.jpg";
import galleryInfra3 from "@/assets/gallery-infra-3.jpg";
import ownerLaduramVishnoi from "@/assets/owner-laduram-vishnoi.jpg";
import brandAmmann from "@/assets/brands/ammann.svg";
import brandAshokLeyland from "@/assets/brands/ashok-leyland.svg";
import brandBharatBenz from "@/assets/brands/bharatbenz.png";
import brandCase from "@/assets/brands/case.svg";
import brandCat from "@/assets/brands/cat.svg";
import brandEicher from "@/assets/brands/eicher.png";
import brandHamm from "@/assets/brands/hamm.png";
import brandHitachi from "@/assets/brands/hitachi.svg";
import brandKobelco from "@/assets/brands/kobelco.svg";
import brandLnt from "@/assets/brands/lnt.svg";
import brandSany from "@/assets/brands/sany.svg";
import brandTata from "@/assets/brands/tata.svg";

export const images = {
  heroHighway,
  aboutRoad,
  machineryFleet,
  projectExpressway,
  projectBridge,
  projectEarthwork,
  projectNight,
  whyChoose,
  nagarjunaSagarDam,
  varanasiKolkataSector3,
  varanasiKolkataSector6,
  bhanpuraCanal,
  delhiMumbaiExpressway,
  akkalkotHighway,
  multaiHighway,
  mahobaBypass,
  galleryRoad1,
  galleryRoad2,
  galleryRoad3,
  galleryRoad4,
  galleryMachinery1,
  galleryMachinery2,
  galleryMachinery3,
  galleryMachinery4,
  galleryMachinery5,
  galleryMachinery6,
  galleryMachinery7,
  galleryMachinery8,
  galleryMachinery9,
  galleryMachinery10,
  galleryMachinery11,
  galleryMachineryAmmannRoller,
  gallerySite1,
  gallerySite2,
  galleryInfra1,
  galleryInfra2,
  galleryInfra3,
  ownerLaduramVishnoi,
};

export const company = {
  name: "VISHNU INFRA",
  brand: "Vishnu Infra",
  tagline: "Construction & Infrastructure",
  established: "2014",
  experienceYears: "12+",
  completedProjects: "18+",
  address: "Pali, Rajasthan – 306401, India",
  phone: "+91 9829933255",
  phoneAlt: "+91 8412900229",
  phoneThird: "+91 90796 97415",
  whatsapp: "919829933255",
  email: "vishnuinfra29@gmail.com",
  instagram: "https://www.instagram.com/vishnu_infra_29/",
  linkedin: "https://www.linkedin.com/in/vishnu-infra-4508a941b/",
} as const;

export const telHref = `tel:${company.phone.replace(/\s/g, "")}`;
export const telAltHref = `tel:${company.phoneAlt.replace(/\s/g, "")}`;
export const telThirdHref = `tel:${company.phoneThird.replace(/\s/g, "")}`;
export const whatsappHref = `https://wa.me/${company.whatsapp}`;
export const mailHref = `mailto:${company.email}`;

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Machinery", to: "/machinery" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export const stats = [
  { value: 12, suffix: "+", label: "Years of Experience" },
  { value: 18, suffix: "+", label: "Completed Projects" },
  { value: 2014, suffix: "", label: "Established", plain: true },
  { value: 0, suffix: "", label: "Project Experience", text: "Government & PWD" },
] as const;

export const workProcess = [
  {
    step: "01",
    title: "Plan",
    description: "Project understanding, planning and resource preparation.",
  },
  {
    step: "02",
    title: "Execute",
    description:
      "Professional execution using experienced teams and construction equipment.",
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "Focused execution toward quality, timely completion and project requirements.",
  },
] as const;

export const capabilities = [
  {
    no: "01",
    title: "Highway Construction",
    description:
      "Road and highway construction for infrastructure and government projects.",
  },
  {
    no: "02",
    title: "C.C. Road Construction",
    description:
      "Construction of concrete road infrastructure according to project requirements.",
  },
  {
    no: "03",
    title: "Bridges & Culverts",
    description:
      "Infrastructure work involving bridges, culverts and associated construction requirements.",
  },
  {
    no: "04",
    title: "Earthwork",
    description:
      "Earthwork and site preparation activities required for infrastructure development.",
  },
  {
    no: "05",
    title: "Machinery & Equipment",
    description:
      "Access to construction machinery supporting large-scale project execution.",
  },
  {
    no: "06",
    title: "Government Tender Projects",
    description:
      "Experience working on government and PWD-related infrastructure projects.",
  },
] as const;

export type ServiceIcon =
  | "highway"
  | "concrete"
  | "bridge"
  | "earthwork"
  | "machinery"
  | "infrastructure";

export const services: {
  slug: string;
  title: string;
  icon: ServiceIcon;
  short: string;
  detail: string;
  image: string;
}[] = [
  {
    slug: "highway-construction",
    title: "Highway Construction",
    icon: "highway",
    short: "Road and highway construction for infrastructure and government projects.",
    detail:
      "Vishnu Infra undertakes highway construction work for infrastructure and government projects, supported by experienced project teams and construction equipment.",
    image: heroHighway,
  },
  {
    slug: "cc-road",
    title: "C.C. Road Construction",
    icon: "concrete",
    short: "Concrete road infrastructure built to project requirements.",
    detail:
      "Construction of concrete (C.C.) roads carried out according to the requirements defined for each project.",
    image: aboutRoad,
  },
  {
    slug: "bridges-culverts",
    title: "Bridges & Culverts",
    icon: "bridge",
    short: "Bridges, culverts and associated construction requirements.",
    detail:
      "Infrastructure work involving bridges, culverts and the associated construction requirements of road projects.",
    image: projectBridge,
  },
  {
    slug: "earthwork",
    title: "Earthwork",
    icon: "earthwork",
    short: "Earthwork and site preparation for infrastructure development.",
    detail:
      "Earthwork and site preparation activities required before and during infrastructure development work.",
    image: projectEarthwork,
  },
  {
    slug: "machinery-rental",
    title: "Machinery Rental",
    icon: "machinery",
    short: "Construction machinery supporting large-scale project execution.",
    detail:
      "Construction machinery and equipment available to support project execution requirements.",
    image: machineryFleet,
  },
  {
    slug: "road-infrastructure",
    title: "Road Infrastructure",
    icon: "infrastructure",
    short: "Road infrastructure works for public and government projects.",
    detail:
      "Road infrastructure works undertaken as part of government tender and infrastructure development projects.",
    image: projectNight,
  },
];

export const whyChooseUs = [
  {
    title: "12+ Years of Experience",
    description: "Established in 2014 with over a decade of construction experience.",
    icon: "calendar",
  },
  {
    title: "Infrastructure Focus",
    description:
      "Focused on road, highway and related infrastructure construction.",
    icon: "road",
  },
  {
    title: "Government Project Experience",
    description: "Experience working with PWD and government-related projects.",
    icon: "shield",
  },
  {
    title: "Construction Equipment",
    description: "Strong machinery resources supporting project execution.",
    icon: "truck",
  },
] as const;

export type ProjectStatus = "Completed" | "Ongoing";

export type Project = {
  name: string;
  category: string;
  status: ProjectStatus;
  location?: string;
  image: string;
};

/** Add further projects here — only include details supplied by the company. */
export const projects: Project[] = [
  {
    name: "Delhi–Mumbai Expressway",
    category: "Expressway",
    status: "Completed",
    image: projectExpressway,
  },
  {
    name: "Ganga Expressway",
    category: "Expressway",
    status: "Completed",
    image: delhiMumbaiExpressway,
  },
  {
    name: "Bhabhua Expressway Project",
    category: "Expressway",
    status: "Completed",
    image: varanasiKolkataSector3,
  },
  {
    name: "Varanasi–Kolkata Expressway",
    category: "Expressway",
    status: "Ongoing",
    image: varanasiKolkataSector6,
  },
  {
    name: "Nagarjuna Sagar Dam Project",
    category: "Dam & Irrigation",
    location: "Hyderabad",
    status: "Completed",
    image: nagarjunaSagarDam,
  },
  {
    name: "Bhanpura Canal Project",
    category: "Canal & Irrigation",
    status: "Completed",
    image: bhanpuraCanalReal,
  },
  {
    name: "Akkalkot Highway Project",
    category: "Highway",
    status: "Ongoing",
    image: akkalkotHighway,
  },
  {
    name: "Multai Highway Project",
    category: "Highway",
    status: "Ongoing",
    image: multaiHighway,
  },
  {
    name: "Mahoba Bypass Project",
    category: "Highway",
    status: "Ongoing",
    image: mahobaBypass,
  },
];

/**
 * Machinery. Optional fields (quantity, model, capacity, image) are shown only
 * when supplied — never fill them with assumed values.
 */
export type Machine = {
  name: string;
  quantity?: string;
  model?: string;
  capacity?: string;
  image?: string;
};

export const machinery: Machine[] = [
  { name: "Tippers" },
  { name: "Excavator" },
  { name: "Grader" },
  { name: "Road Roller" },
  { name: "Tandem Roller" },
  { name: "Backhoe Loader" },
  { name: "Stone Crusher" },
  { name: "Batching Plant" },
  { name: "Hot Mix Plant" },
  { name: "Paver" },
  { name: "Water Tanker" },
];

export type GalleryCategory =
  | "Project Sites"
  | "Machinery"
  | "Road Construction"
  | "Infrastructure Work";

export const galleryCategories: GalleryCategory[] = [
  "Project Sites",
  "Machinery",
  "Road Construction",
  "Infrastructure Work",
];

/**
 * Gallery items. `placeholder: true` marks reference imagery that is not an
 * actual Vishnu Infra photograph — replace with real site photos when available.
 */
export const gallery: {
  src: string;
  alt: string;
  category: GalleryCategory;
  placeholder: boolean;
}[] = [
  {
    src: galleryRoad1,
    alt: "Yellow tipper trucks operating on road construction earthwork site",
    category: "Road Construction",
    placeholder: false,
  },
  {
    src: galleryRoad2,
    alt: "Kobelco excavator loading yellow BharatBenz tipper trucks on highway site",
    category: "Road Construction",
    placeholder: false,
  },
  {
    src: galleryRoad3,
    alt: "SANY SY240 excavator loading earth into TATA tipper truck",
    category: "Road Construction",
    placeholder: false,
  },
  {
    src: galleryRoad4,
    alt: "Vögele paver machine laying fresh asphalt road on highway site with site crew",
    category: "Road Construction",
    placeholder: false,
  },
  {
    src: machineryFleet,
    alt: "Fleet of excavators, grader, roller and tipper trucks at a construction yard",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery1,
    alt: "BharatBenz heavy tipper truck with raised dump bed",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery2,
    alt: "BharatBenz tipper truck side profile on site",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery3,
    alt: "CASE 1107 NX-D soil compactor road roller working on site",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: projectEarthwork,
    alt: "Excavator carrying out earthwork for a road embankment",
    category: "Project Sites",
    placeholder: false,
  },
  {
    src: galleryInfra1,
    alt: "Aerial view of highway bypass overpass infrastructure",
    category: "Infrastructure Work",
    placeholder: false,
  },
  {
    src: galleryInfra2,
    alt: "Concrete C.C. road construction laying work at sunset with transit mixer truck and site crew",
    category: "Infrastructure Work",
    placeholder: false,
  },
  {
    src: projectExpressway,
    alt: "Aerial view of a multi-lane expressway with a bridge flyover",
    category: "Infrastructure Work",
    placeholder: false,
  },
  {
    src: galleryMachineryAmmannRoller,
    alt: "Ammann ARS 110.2 vibratory soil compactor road roller on road construction site",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: mahobaBypass,
    alt: "Active highway bypass construction corridor with JCB excavator, tipper truck, dozers and site crew",
    category: "Project Sites",
    placeholder: false,
  },
  {
    src: galleryInfra3,
    alt: "Elevated highway viaduct piers under construction alongside active road corridor",
    category: "Infrastructure Work",
    placeholder: false,
  },
  {
    src: galleryMachinery4,
    alt: "Heavy multi-axle tipper truck with raised hydraulic dump body at construction yard",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery5,
    alt: "SANY motor grader transported on heavy flatbed trailer for project deployment",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery6,
    alt: "Eicher heavy tipper truck parked at construction site yard",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery7,
    alt: "Loaded Eicher tipper truck hauling earth across construction site",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery8,
    alt: "Tipper trucks and CAT heavy compactor operating together on earthwork site",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery9,
    alt: "TATA and BharatBenz heavy tipper trucks loaded with soil on project site",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: gallerySite1,
    alt: "Fleet of TATA and BharatBenz tipper trucks hauling material along project haul road",
    category: "Project Sites",
    placeholder: false,
  },
  {
    src: gallerySite2,
    alt: "Kobelco excavator loading excavated earth into TATA tipper truck at active site",
    category: "Project Sites",
    placeholder: false,
  },
  {
    src: galleryMachinery10,
    alt: "Kobelco SK 380XD hydraulic excavator operating at earthwork site",
    category: "Machinery",
    placeholder: false,
  },
  {
    src: galleryMachinery11,
    alt: "Loaded BharatBenz tipper truck transporting earth along project site road",
    category: "Machinery",
    placeholder: false,
  },
];

export const leadership = {
  owner: {
    name: "Laduram Ji Vishnoi",
    role: "Director / Owner",
    image: ownerLaduramVishnoi,
  },
  teamTitle: "Managers & Site Handlers",
  team: [
    { no: "01", name: "Kalu Vishnoi", role: "Manager & Site Handler" },
    { no: "02", name: "Kapil Vishnoi", role: "Manager & Site Handler" },
    { no: "03", name: "Pradeep Vishnoi", role: "Manager & Site Handler" },
    { no: "04", name: "Omprakash Patel", role: "Manager & Site Handler" },
    { no: "05", name: "Shyam Vishnoi", role: "Manager & Site Handler" },
  ],
};

export const faqs = [
  {
    q: "What type of construction work does Vishnu Infra undertake?",
    a: "Vishnu Infra focuses on road, highway, C.C. road, bridges and culverts, earthwork and related infrastructure construction.",
  },
  {
    q: "Where is Vishnu Infra based?",
    a: "Vishnu Infra is based in Pali, Rajasthan.",
  },
  {
    q: "When was Vishnu Infra established?",
    a: "Vishnu Infra was established in 2014.",
  },
  {
    q: "Does Vishnu Infra work on government projects?",
    a: "Yes. The company works on government and PWD-related projects.",
  },
  {
    q: "What machinery does Vishnu Infra have?",
    a: "Vishnu Infra has construction equipment including tippers, excavators, graders, rollers, pavers, hot mix plant, batching plant and other equipment.",
  },
] as const;

export const projectTypes = [
  "Highway Construction",
  "C.C. Road Construction",
  "Bridges & Culverts",
  "Earthwork",
  "Machinery Rental",
  "Road Infrastructure",
  "Other",
] as const;

export const partnerBrands: readonly {
  name: string;
  logo: string;
  subLabel?: { light: string; bold: string };
}[] = [
  { name: "BharatBenz", logo: brandBharatBenz, subLabel: { light: "BHARAT", bold: "BENZ" } },
  { name: "Kobelco", logo: brandKobelco },
  { name: "L&T (Larsen & Toubro)", logo: brandLnt },
  { name: "HAMM", logo: brandHamm },
  { name: "Ammann", logo: brandAmmann },
  { name: "CAT (Caterpillar)", logo: brandCat },
  { name: "CASE Construction", logo: brandCase },
  { name: "Hitachi", logo: brandHitachi },
  { name: "Tata Motors", logo: brandTata },
  { name: "SANY", logo: brandSany },
  { name: "Eicher", logo: brandEicher },
  { name: "Ashok Leyland", logo: brandAshokLeyland },
] as const;
