import type { ComponentType } from "react";
import type { TemplateId } from "@/lib/schema";
import type { TemplateMeta, TemplateProps } from "./types";
import { RoyalMaroonTemplate } from "./designs/RoyalMaroonTemplate";
import { FloralPastelTemplate } from "./designs/FloralPastelTemplate";
import { ModernMinimalTemplate } from "./designs/ModernMinimalTemplate";
import { RajasthaniPalaceTemplate } from "./designs/RajasthaniPalaceTemplate";
import { BeachDestinationTemplate } from "./designs/BeachDestinationTemplate";
import { MidnightSangeetTemplate } from "./designs/MidnightSangeetTemplate";

export interface RegisteredTemplate extends TemplateMeta {
  component: ComponentType<TemplateProps>;
}

export const TEMPLATE_METAS: TemplateMeta[] = [
  {
    id: "royal-maroon",
    name: "Royal Maroon & Gold",
    tagline: "Heirloom Palace & Mandala",
    description: "Deep sindoor maroon, antique gold filigree, Devanagari blessings, and royal double-curtain reveal.",
    previewImage: "/images/hero-couple.jpg",
    accentHex: "#C9A24B",
    bgHex: "#4A0E17",
    textHex: "#FBF5E9",
    badge: "Classic",
    defaultIntro: "curtain",
    swatches: ["#4A0E17", "#C9A24B", "#FBF5E9"],
    fontLabel: "Cormorant & Devanagari",
  },
  {
    id: "floral-pastel",
    name: "Floral Pastel",
    tagline: "Watercolor Garden Romance",
    description: "Blush ivory canvas, hand-drawn botanical sprigs, sage leaves, and airy script headings.",
    previewImage: "/images/gallery-floral.jpg",
    accentHex: "#C87D87",
    bgHex: "#FFF9F7",
    textHex: "#3A2F31",
    badge: "Romantic",
    defaultIntro: "envelope",
    swatches: ["#FFF9F7", "#C87D87", "#7D9380"],
    fontLabel: "Great Vibes & Lora",
  },
  {
    id: "modern-minimal",
    name: "Modern City Minimal",
    tagline: "Monochrome Editorial",
    description: "Crisp gallery white, obsidian ink, bold architectural typography, and numbered event ledger.",
    previewImage: "/images/gallery-minimal.jpg",
    accentHex: "#111111",
    bgHex: "#FAFAFA",
    textHex: "#111111",
    badge: "Editorial",
    defaultIntro: "minimal",
    swatches: ["#FAFAFA", "#111111", "#A89F91"],
    fontLabel: "Syne & Playfair",
  },
  {
    id: "rajasthani-palace",
    name: "Rajasthani Palace",
    tagline: "Jharokha & Terracotta",
    description: "Warm desert sand, scalloped jharokha arch frames, terracotta borders, and regal Udaipur glow.",
    previewImage: "/images/gallery-palace.jpg",
    accentHex: "#B84A32",
    bgHex: "#F6EBDC",
    textHex: "#2F241E",
    badge: "Heritage",
    defaultIntro: "curtain",
    swatches: ["#F6EBDC", "#B84A32", "#D4A15C"],
    fontLabel: "Cinzel & Devanagari",
  },
  {
    id: "beach-destination",
    name: "Beach / Destination",
    tagline: "Goa Sun & Ocean Waves",
    description: "Sunlit coastal whites, cerulean blues, layered wave dividers, and relaxed destination charm.",
    previewImage: "/images/gallery-beach.jpg",
    accentHex: "#1E6F9F",
    bgHex: "#F8FCFD",
    textHex: "#153243",
    badge: "Coastal",
    defaultIntro: "envelope",
    swatches: ["#F8FCFD", "#1E6F9F", "#66B2B2"],
    fontLabel: "Fraunces & Jakarta",
  },
  {
    id: "midnight-sangeet",
    name: "Midnight Sangeet",
    tagline: "Dark Velvet & Neon-Gold",
    description: "Cinematic obsidian night, plum velvet gradients, art-deco starbursts, and champagne gold accents.",
    previewImage: "/images/gallery-sangeet.jpg",
    accentHex: "#F2C96B",
    bgHex: "#09090D",
    textHex: "#F7F0DE",
    badge: "Cinematic",
    defaultIntro: "curtain",
    swatches: ["#09090D", "#F2C96B", "#D96C8A"],
    fontLabel: "Bodoni Moda & Jakarta",
  },
];

const COMPONENT_MAP: Record<TemplateId, ComponentType<TemplateProps>> = {
  "royal-maroon": RoyalMaroonTemplate,
  "floral-pastel": FloralPastelTemplate,
  "modern-minimal": ModernMinimalTemplate,
  "rajasthani-palace": RajasthaniPalaceTemplate,
  "beach-destination": BeachDestinationTemplate,
  "midnight-sangeet": MidnightSangeetTemplate,
};

export function getTemplateMeta(id: TemplateId): TemplateMeta {
  return TEMPLATE_METAS.find((t) => t.id === id) || TEMPLATE_METAS[0];
}

export function getTemplateComponent(id: TemplateId): ComponentType<TemplateProps> {
  return COMPONENT_MAP[id] || RoyalMaroonTemplate;
}

export const TEMPLATES: RegisteredTemplate[] = TEMPLATE_METAS.map((meta) => ({
  ...meta,
  component: getTemplateComponent(meta.id),
}));
