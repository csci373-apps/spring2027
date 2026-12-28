import { getSyllabusGlance } from '@/lib/metadata';

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Expand {% course-info %} into a table of course details (course, instructor,
 * credits, meetings, office hours), built from course.json and
 * content/config/metadata.md so those values live in one place.
 */
export function expandCourseInfoTag(markdown: string): string {
  return markdown.replace(/{%\s*course-info\s*%}/gi, () => {
    const rows = getSyllabusGlance()
      .map(({ label, text }) => `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(text)}</td></tr>`)
      .join('');
    return `\n\n<table>${rows}</table>\n\n`;
  });
}
