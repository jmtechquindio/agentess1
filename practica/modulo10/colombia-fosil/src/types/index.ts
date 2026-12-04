export type EpochCategory = 
  | 'Paleoceno'
  | 'Cretácico'
  | 'Mioceno'
  | 'Devónico'
  | 'Geología & Orogenia'
  | 'Metodología & Tafonomía';

export type VerificationLevel = 
  | 'verificado' // Fósil y literatura confirmada
  | 'provisional' // Atribución 'cf.' o en revisión
  | 'fragmentario' // Resto incompleto, precaución taxonómica
  | 'metodologico'; // Principio geológico / formativo

export interface ClipPlan {
  clipNumber: 1 | 2 | 3 | 4;
  title: string;
  durationSeconds: number; // 5-8s
  visualAction: string;
  cameraMovement: string;
  onScreenText: string;
  aiVideoPrompt: string;
  scientificNotes?: string;
}

export interface RealPhotoEvidence {
  url: string;
  caption: string;
  specimenCode: string;
  institution: string;
  photographerOrSource: string;
  license: string;
}

export interface Episode {
  id: number;
  slug: string;
  title: string;
  kicker: string;
  epoch: string;
  category: EpochCategory;
  approxAge: string;
  locality: string;
  formation: string;
  verificationLevel: VerificationLevel;
  verificationBadgeText: string;
  narrativeSpanish: string;
  visualSummary: string;
  editorialCaution: string;
  scientificCitations: string[];
  audioDurationSeconds: number; // 25-35s
  clips: [ClipPlan, ClipPlan, ClipPlan, ClipPlan];
  featuredSpeciesOrConcept: string;
  keyVisualTheme: 'snake' | 'marine-reptile' | 'ammonite' | 'strata' | 'eurypterid' | 'pterosaur' | 'rainforest' | 'desert-miocene' | 'caiman' | 'andes-mountain' | 'sediments' | 'fossilization' | 'pseudofossil' | 'dating' | 'ethics' | 'paleomap' | 'coal' | 'mountain-marine' | 'fauna-miocene' | 'colombia-time';
  realPhoto: RealPhotoEvidence;
}
