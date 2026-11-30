import { CategoryInfo, GeneratorStyleOption, PromptItem } from "../types";
import { PROMPTS_PART_1 } from "./promptsPart1";
import { PROMPTS_PART_2 } from "./promptsPart2";

export const CATEGORIES: CategoryInfo[] = [
  {
    name: "AI Girls",
    tagline: "Editorial portraits & modern fashion",
    imageUrl: "/src/assets/images/prompt_ai_girls_1796057851130.jpg",
  },
  {
    name: "Cinematic",
    tagline: "Anamorphic film & moody street frames",
    imageUrl: "/src/assets/images/prompt_cinematic_1796057851515.jpg",
  },
  {
    name: "Couple",
    tagline: "Romantic pre-wedding & candid moments",
    imageUrl: "/src/assets/images/prompt_couple_1796057851828.jpg",
  },
  {
    name: "Baby",
    tagline: "Soft daylight milestone portraits",
    imageUrl: "/src/assets/images/prompt_baby_1796057852713.jpg",
  },
  {
    name: "Festival",
    tagline: "Holi, Diwali & vibrant Indian culture",
    imageUrl: "/src/assets/images/prompt_festival_1796057853140.jpg",
  },
  {
    name: "Nature",
    tagline: "Himalayan peaks & serene landscapes",
    imageUrl: "/src/assets/images/prompt_nature_1796057853071.jpg",
  },
  {
    name: "Business",
    tagline: "Executive headshots & brand mockups",
    artVariant: "business-exec",
  },
];

export const TRENDING_TAGS: string[] = [
  "Holi Portrait",
  "Mumbai Blue Hour",
  "Studio Fashion",
  "Beach Couple",
  "Himalayan Lake",
  "LinkedIn Headshot",
  "Baby Milestone",
];

export const GENERATOR_STYLES: GeneratorStyleOption[] = [
  {
    id: "photorealistic",
    label: "Photorealistic",
    summary: "8k DSLR sharpness & natural light",
  },
  {
    id: "cinematic",
    label: "Cinematic Film",
    summary: "35mm anamorphic lens & rich depth",
  },
  {
    id: "indian-editorial",
    label: "Indian Editorial",
    summary: "Modern cultural fashion & sunlight",
  },
  {
    id: "studio-portrait",
    label: "Studio Portrait",
    summary: "Soft key light & clean backdrop",
  },
  {
    id: "3d-render",
    label: "3D Isometric",
    summary: "Tactile studio surfaces & soft shadows",
  },
  {
    id: "watercolor",
    label: "Watercolor Art",
    summary: "Expressive paper texture & color wash",
  },
];

export const PROMPTS: PromptItem[] = [...PROMPTS_PART_1, ...PROMPTS_PART_2];
