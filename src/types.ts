/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageTab =
  | 'home'
  | 'about-conference'
  | 'about-brtc'
  | 'themes'
  | 'call-for-papers'
  | 'registration'
  | 'programme'
  | 'speakers'
  | 'sponsorship'
  | 'exhibition'
  | 'venue-travel'
  | 'gallery'
  | 'contact';

export interface ObjectiveItem {
  id: string;
  title: string;
  description: string;
}

export interface ThemeTopic {
  id: string;
  title: string;
  topics: string[];
}

export interface ImportantDate {
  activity: string;
  date: string;
  isPassed?: boolean;
  isImportant?: boolean;
}

export interface ScheduleEvent {
  time: string;
  title: string;
  speakers?: string[];
  description?: string;
  type: 'inaugural' | 'technical' | 'poster' | 'plenary' | 'industry' | 'startup' | 'workshop' | 'field-visit' | 'general';
}

export interface ScheduleDay {
  dayName: string;
  date: string;
  events: ScheduleEvent[];
}

export interface ExpectedParticipationItem {
  category: string;
  count: number;
}

export interface RegistrationFee {
  category: string;
  feeINR: number;
  isWaived: boolean;
  notes?: string;
}

export interface SponsorTier {
  id: string;
  name: string;
  feeRange: string;
  benefits: string[];
  color: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'campus' | 'nursery' | 'products' | 'workshops' | 'artisans';
  imageUrl: string;
  description: string;
}

export interface SpeakerItem {
  id: string;
  name: string;
  designation: string;
  organization: string;
  role: 'Advisory Board' | 'Guest Speaker' | 'Keynote Speaker' | 'Organizing Committee';
  avatarUrl: string;
}
