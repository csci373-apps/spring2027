import { getAllPosts } from '@/lib/markdown';
import { getSiteMetadata, type QuickLink } from '@/lib/metadata';

export * from '@/lib/metadata';

const SECTIONS: { dir?: string; route: (id: string) => string }[] = [
  { route: (id) => `/${id}` },
  { dir: 'assignments', route: (id) => `/assignments/${id}` },
  { dir: 'activities', route: (id) => `/activities/${id}` },
  { dir: 'resources', route: (id) => `/resources/${id}` },
];

/** Pages whose front matter sets `quick_link: 1`, plus the links listed in metadata.md. */
export function getQuickLinks(): QuickLink[] {
  const pages = SECTIONS.flatMap(({ dir, route }) =>
    getAllPosts(dir)
      .filter((post) => post.quick_link === 1 && post.draft !== 1 && !post.excluded)
      .map((post) => ({
        title: post.quick_link_title || post.title,
        url: route(post.id),
        order: post.quick_link_order ?? Number.MAX_SAFE_INTEGER,
      }))
  ).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  return [...getSiteMetadata().links, ...pages.map(({ title, url }) => ({ title, url }))];
}

