'use client';

import { useEffect, useState } from 'react';
import ActivitiesList from './schedule-entry/ActivitiesList';
import AssignmentsList from './schedule-entry/AssignmentsList';
import MeetingReadings from './schedule-entry/MeetingReadings';
import QuizzesList from './schedule-entry/QuizzesList';
import ResourceQuiz from './ResourceQuiz';
import { MeetingData } from './schedule-entry/types';

const NO_CHECKLIST = { isChecked: () => false, toggleChecked: () => {} };

/**
 * One meeting's slides, activities, readings, assignments and quizzes, as on
 * the schedule but without checkboxes. Shown at the top of daily agendas.
 */
export default function MeetingMaterials({
  meeting: fullMeeting,
  quizReminder = false,
}: {
  meeting: MeetingData;
  /** Show only the quizzes, as the reminder at the bottom of the page. */
  quizReminder?: boolean;
}) {
  const meeting: MeetingData = quizReminder
    ? {
        date: fullMeeting.date,
        topic: fullMeeting.topic,
        quizzes: fullMeeting.quizzes?.filter((q) => q.draft !== 1 && q.quizData?.draft !== 1),
        scheduleQuizzes: fullMeeting.scheduleQuizzes,
      }
    : fullMeeting;
  const [isDark, setIsDark] = useState(false);
  const [openQuizSlug, setOpenQuizSlug] = useState<string | null>(null);
  const meetingKey = `materials-${meeting.date}`;
  const openQuiz = meeting.quizzes?.find((q) => q.slug === openQuizSlug);

  const hasMaterials = Boolean(meeting.description) || [
    meeting.activities,
    meeting.readings,
    meeting.optionalReadings,
    meeting.quizzes,
    meeting.scheduleQuizzes,
  ].some((list) => list && list.length > 0) || Boolean(meeting.assigned || meeting.due);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  if (!hasMaterials) return null;

  return (
    <>
      <div className="activity-card course-prose mt-5 text-sm leading-relaxed text-muted">
        <blockquote aria-label={quizReminder ? 'Quiz reminder' : 'Materials'} className="[&_li]:!text-sm">
          {typeof meeting.description === 'string' ? (
            <p className="!mb-4 text-sm">{meeting.description}</p>
          ) : (
            meeting.description
          )}
          {meeting.activities && (
            <ActivitiesList
              activities={meeting.activities}
              meetingKey={meetingKey}
              checklist={NO_CHECKLIST}
              enableChecklist={false}
            />
          )}
          <MeetingReadings
            date={meeting.date}
            readings={meeting.readings}
            optionalReadings={meeting.optionalReadings}
            meetingKey={meetingKey}
          />
          <AssignmentsList
            assigned={meeting.assigned}
            due={meeting.due}
            meetingKey={meetingKey}
            checklist={NO_CHECKLIST}
            enableChecklist={false}
          />
          <QuizzesList
            quizzes={meeting.quizzes}
            scheduleQuizzes={meeting.scheduleQuizzes}
            meetingKey={meetingKey}
            checklist={NO_CHECKLIST}
            enableChecklist={false}
            isDark={isDark}
            onOpenQuiz={setOpenQuizSlug}
            bulleted
            heading={quizReminder ? 'Quiz reminder' : undefined}
          />
        </blockquote>
      </div>
      {openQuiz?.quizData && (
        <div className="fixed inset-0 z-[500]">
          <ResourceQuiz
            quizData={openQuiz.quizData}
            resourceSlug={openQuiz.slug}
            variant="desktop"
            autoOpen={true}
            onClose={() => setOpenQuizSlug(null)}
            cheatsheetContent={openQuiz.cheatsheetContent ?? undefined}
          />
        </div>
      )}
    </>
  );
}
