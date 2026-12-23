import type { InvitationData, TemplateId } from "@/lib/schema";

export interface TemplateProps {
  invitation: InvitationData;
  guestGreeting?: string | null;
  isPreview?: boolean;
  /** Skip intro curtain when user toggles preview mode or inside thumbnails */
  skipIntro?: boolean;
  /** Optional ref-like callback invoked when user opens the invitation (starts audio) */
  onOpen?: () => void;
}

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  tagline: string;
  description: string;
  previewImage: string;
  accentHex: string;
  bgHex: string;
  textHex: string;
  badge: string;
  defaultIntro: "curtain" | "envelope" | "minimal";
  swatches: string[];
  fontLabel: string;
}
