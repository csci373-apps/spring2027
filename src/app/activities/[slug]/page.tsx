import Link from 'next/link';
import { getPostData, getQuizData, getQuizCheatsheet } from '@/lib/markdown';
import { extractQuizSlugs } from '@/lib/embeds';
import { parseActivitySections } from '@/lib/activity-sections';
import type { EmbeddedQuiz } from '@/components/embeds/EmbedContext';
import { generateStaticParamsForContentType, validatePostForRender } from '@/lib/static-params';
import MeetingMaterials from '@/components/MeetingMaterials';
import { getTopics } from '@/lib/topics';
import { baseTopics } from '../../../../content/config/schedule';
import { MeetingData } from '@/components/schedule-entry/types';
import CoursePageLayout from '@/components/CoursePageLayout';
import TableOfContents from '@/components/TableOfContents';
import MarkdownContent from '@/components/MarkdownContent';
import StyleGuideStyles from '@/components/StyleGuideStyles';
import ResourceQuiz from '@/components/ResourceQuiz';
import { formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

interface AssignmentPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return generateStaticParamsForContentType('activities');
}

export default async function AssignmentPage({ params }: AssignmentPageProps) {
  try {
    const { slug } = await params;
    const postData = await getPostData(slug, 'activities');

    if (!validatePostForRender(slug, postData, 'activities')) {
      notFound();
    }

    const { heading_max_level } = postData;
    const isStyleGuideDemo = slug === 'style-guide-demo';
    const isFinalStudyGuide = slug === 'final-study-guide';
    const quizData = getQuizData(slug);

    const embeddedQuizzes: Record<string, EmbeddedQuiz> = {};
    for (const quizSlug of extractQuizSlugs(postData.content)) {
      const embedded = getQuizData(quizSlug);
      if (embedded && embedded.draft !== 1) {
        embeddedQuizzes[quizSlug] = {
          slug: quizSlug,
          quizData: embedded,
          cheatsheetContent: getQuizCheatsheet(embedded, quizSlug),
        };
      }
    }

    const { introHtml, sections } = parseActivitySections(postData.content);
    const showToc = postData.toc !== false;
    const due = postData.due_date ? <>Due {formatDate(postData.due_date)} at 11:59pm</> : postData.excerpt;
    // Week numbers come from the schedule, which does not count spring break.
    const week = baseTopics
      .flatMap((topic) => topic.weeks)
      .find((w) => w.meetings.some((m) => m.isoDate === postData.start_date));
    const meta = postData.start_date ? (
      <>
        <span className="font-semibold text-ink">
          {week?.number
            ? `Week ${week.number}: ${formatDate(postData.start_date)}`
            : formatDate(postData.start_date)}
        </span>
        {postData.due_date && <> · {due}</>}
      </>
    ) : due;
    const contentClass = isFinalStudyGuide ? 'activity-content final-study-guide' : 'activity-content';

    // Daily agendas show their meeting's materials, without a link to themselves.
    let meeting: MeetingData | undefined;
    if (postData.agenda === 1) {
      const meetings = (await getTopics()).flatMap((topic) => topic.meetings);
      const match = meetings.find((m) => m.isoDate === postData.start_date);
      if (match) {
        meeting = {
          ...match,
          activities: match.activities?.filter((a) => a.url !== `/activities/${slug}/`),
        };
      }
    }

    // The quiz reminder sits inside "Next Steps"; pages without one show it at the end.
    const nextSteps = sections.findLast((s) => /next steps/i.test(s.title));

    return (
      <CoursePageLayout>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_var(--sidebar-width)]">
          {showToc && (
            <nav aria-label="On this page" data-toc="true" className="overflow-hidden rounded-2xl border border-line bg-white dark:bg-[#12202e] lg:sticky lg:top-20 lg:col-start-2 lg:row-start-1">
              <div className="flex items-center gap-2 border-b border-line bg-blue-wash px-4 py-3 dark:bg-[#183047]">
                <i className="fas fa-list-ul text-xs text-bulldog" aria-hidden="true" />
                <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-bulldog">
                  On this page
                </h2>
              </div>
              <div className="p-3">
                <div className="course-toc">
                  <TableOfContents maxLevel={heading_max_level || 2} />
                </div>
                <div className="mt-3 border-t border-line pt-2">
                  <Link href="/" className="inline-flex min-h-11 items-center px-2 text-sm font-bold text-bulldog hover:underline">
                    Schedule
                  </Link>
                </div>
              </div>
            </nav>
          )}

          <article data-content-main="true" className="space-y-5 lg:col-start-1 lg:row-start-1">
            {isStyleGuideDemo && <StyleGuideStyles />}

            <header className="rounded-2xl border border-line bg-white p-6 dark:bg-[#12202e] sm:p-7">
              <p className="text-sm font-bold text-bulldog">
                <Link href="/" className="hover:underline">Schedule</Link>
                {postData.type ? (
                  <span className="text-muted"> · {postData.type.charAt(0).toUpperCase() + postData.type.slice(1)}</span>
                ) : null}
              </p>
              <h1 className="mt-2 font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                {postData.title}
              </h1>
              {meta && <div className="mt-3 text-sm text-muted">{meta}</div>}
              {introHtml && (
                <div className="activity-card course-prose mt-5 text-sm leading-relaxed text-muted">
                  <MarkdownContent
                    content={introHtml}
                    quizzes={embeddedQuizzes}
                    className={contentClass}
                  />
                </div>
              )}
              {meeting && <MeetingMaterials meeting={meeting} />}
            </header>

            {sections.map((section) => (
              <section
                key={section.id}
                className={section.isGroup ? 'px-1 pt-4' : 'activity-card rounded-2xl border border-line bg-white p-6 dark:bg-[#12202e] sm:p-7'}
              >
                <div className="flex items-center gap-3.5">
                  {section.number !== null && (
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-tint text-sm font-extrabold tabular-nums text-bulldog">
                      {String(section.number).padStart(2, '0')}
                    </span>
                  )}
                  <h2
                    id={section.id}
                    className="scroll-mt-24 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
                    dangerouslySetInnerHTML={{ __html: section.titleHtml }}
                  />
                </div>
                {section.html && (
                  <div className="course-prose mt-4 text-sm leading-relaxed text-muted">
                    <MarkdownContent
                      content={section.html}
                      quizzes={embeddedQuizzes}
                      className={contentClass}
                    />
                  </div>
                )}
                {meeting && section === nextSteps && <MeetingMaterials meeting={meeting} quizReminder />}
              </section>
            ))}

            {meeting && !nextSteps && <MeetingMaterials meeting={meeting} quizReminder />}

            {quizData && quizData.draft !== 1 && (
              <div className="rounded-2xl border border-line bg-white p-6 dark:bg-[#12202e]">
                <ResourceQuiz key={`quiz-${slug}`} quizData={quizData} resourceSlug={slug} variant="desktop" />
              </div>
            )}
          </article>
        </div>
      </CoursePageLayout>
    );
  } catch {
    notFound();
  }
}
