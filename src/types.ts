/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name or emoji
  tag?: string;
}

export interface MemoryPhoto {
  id: string;
  url: string;
  title: string;
  description?: string;
  tag?: string;
}

export interface AppConfig {
  partnerAName: string;
  partnerBName: string;
  startDate: string; // YYYY-MM-DD format
  songTitle: string;
  songArtist: string;
  songUrl: string;
  letterText: string;
  letterSignature: string;
}
