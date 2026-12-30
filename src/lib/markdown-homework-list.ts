import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

/**
 * Expand {% homework-list %} into a list of homework links, built from the
 * front matter (num, title) of the files in content/assignments.
 */
export function expandHomeworkListTag(markdown: string): string {
  return markdown.replace(/{%\s*homework-list\s*%}/gi, () => {
    const directory = path.join(process.cwd(), 'content', 'assignments');
    const items = fs
      .readdirSync(directory)
      .filter((file) => file.endsWith('.md'))
      .map((file) => ({
        id: file.replace(/\.md$/, ''),
        data: matter(fs.readFileSync(path.join(directory, file), 'utf8')).data,
      }))
      .filter(({ data }) => data.type === 'homework' && !data.excluded && data.hide_from_list !== 1 && data.no_render !== 1)
      .sort((a, b) => Number(a.data.num) - Number(b.data.num))
      .map(({ id, data }) => {
        const label = `HW${data.num}: ${data.title}`;
        return data.draft === 1 ? `- ${label}` : `- [${label}](/assignments/${id})`;
      })
      .join('\n');
    return `<div class="homework-list">\n\n${items}\n\n</div>`;
  });
}
