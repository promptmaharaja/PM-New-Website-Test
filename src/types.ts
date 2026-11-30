export type CategoryName =
  | "AI Girls"
  | "Cinematic"
  | "Couple"
  | "Baby"
  | "Festival"
  | "Nature"
  | "Business";

export type PageView = "home" | "categories" | "favorites" | "generate";

export type ArtVariant =
  | "business-exec"
  | "business-brand"
  | "ai-girls-saree"
  | "cinematic-monsoon"
  | "couple-jaipur"
  | "baby-cloud"
  | "festival-diwali"
  | "nature-kerala";

export interface PromptItem {
  id: string;
  title: string;
  category: CategoryName;
  aspectRatio: string;
  modelTag: string;
  prompt: string;
  tags: string[];
  imageUrl?: string;
  artVariant?: ArtVariant;
  isFeatured?: boolean;
}

export interface CategoryInfo {
  name: CategoryName;
  tagline: string;
  imageUrl?: string;
  artVariant?: ArtVariant;
}

export interface GeneratorStyleOption {
  id: string;
  label: string;
  summary: string;
}

export type LegalDocId = "about" | "privacy" | "terms";
