import aiGirlsImg from "../assets/images/prompt_ai_girls_1796057851130.jpg";
import cinematicImg from "../assets/images/prompt_cinematic_1796057851515.jpg";
import coupleImg from "../assets/images/prompt_couple_1796057851828.jpg";
import babyImg from "../assets/images/prompt_baby_1796057852713.jpg";
import festivalImg from "../assets/images/prompt_festival_1796057853140.jpg";
import natureImg from "../assets/images/prompt_nature_1796057853071.jpg";
import { CategoryInfo, GeneratorStyleOption, PromptItem } from "../types";
import { PROMPTS_PART_1 } from "./promptsPart1";
import { PROMPTS_PART_2 } from "./promptsPart2";

export const CATEGORIES: CategoryInfo[] = [
  {
    name: "AI Girls",
    tagline: "Editorial portraits & modern fashion",
    imageUrl:aiGirlsImg ,
  },
  {
    name: "Cinematic",
    tagline: "Anamorphic film & moody street frames",
    imageUrl: cinematicImg ,
  },
  {
    name: "Couple",
    tagline: "Romantic pre-wedding & candid moments",
    imageUrl: coupleImg ,
  },
  {
    name: "Baby",
    tagline: "Soft daylight milestone portraits",
    imageUrl: babyImg ,
  },
  {
    name: "Festival",
    tagline: "Holi, Diwali & vibrant Indian culture",
    imageUrl: festivalImg ,
  },
  {
    name: "Nature",
    tagline: "Himalayan peaks & serene landscapes",
    imageUrl: natureImg ,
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
