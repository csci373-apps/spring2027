import type { SyllabusGlanceItem } from '@/lib/syllabus';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getCourseConfig } from '@/lib/config';

export interface OfficeHours {
  days: string;
  time: string;
  location?: string;
  note?: string;
}

export interface Instructor {
  name: string;
  email?: string;
}

export interface Meetings {
  days: string;
  time: string;
  location?: string;
}

export interface QuickLink {
  title: string;
  url: string;
}

export interface SiteMetadata {
  canvasUrl?: string;
  officeHours?: OfficeHours;
  instructor?: Instructor;
  credits?: number;
  meetings?: Meetings;
  links: QuickLink[];
}

const METADATA_FILE = path.join(process.cwd(), 'content', 'config', 'metadata.md');

export function getSiteMetadata(): SiteMetadata {
  if (!fs.existsSync(METADATA_FILE)) return { links: [] };
  const data = matter(fs.readFileSync(METADATA_FILE, 'utf8')).data as {
    canvas_url?: string;
    office_hours?: OfficeHours;
    instructor?: Instructor;
    credits?: number;
    meetings?: Meetings;
    links?: QuickLink[];
  };
  return {
    canvasUrl: data.canvas_url,
    officeHours: data.office_hours,
    instructor: data.instructor,
    credits: data.credits,
    meetings: data.meetings,
    links: (data.links ?? []).filter((link) => link?.title && link?.url),
  };
}


/** "At a glance" rows for the syllabus, built from course.json and metadata.md (no hand-kept table). */
export function getSyllabusGlance(): SyllabusGlanceItem[] {
  const { instructor, credits, meetings, officeHours } = getSiteMetadata();
  const rows: Array<[string, string | undefined]> = [
    ['Course', getCourseConfig().title],
    ['Instructor', instructor ? `${instructor.name}${instructor.email ? ` (${instructor.email})` : ''}` : undefined],
    ['Credits', credits ? `${credits} Credit Hours` : undefined],
    ['Time & Location', meetings ? `${meetings.days}, ${meetings.time}${meetings.location ? ` in ${meetings.location}` : ''}` : undefined],
    [
      'Office Hours',
      officeHours
        ? `${officeHours.days}, ${officeHours.time}${officeHours.note ? ` (${officeHours.note})` : ''}${officeHours.location ? ` in ${officeHours.location}` : ''}`
        : undefined,
    ],
  ];
  return rows.flatMap(([label, text]) => (text ? [{ label, text, html: text }] : []));
}
