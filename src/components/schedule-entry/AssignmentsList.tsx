'use client'

import Link from 'next/link';
import { Assignment } from './types';

interface AssignmentsListProps {
  assigned?: Assignment | string | (Assignment | string)[] | null;
  due?: Assignment | string | (Assignment | string)[] | null;
  /** A deadline-only row: no heading, and the time after each item. */
  deadline?: boolean;
  meetingKey: string;
  checklist: {
    isChecked: (key: string) => boolean;
    toggleChecked: (key: string) => void;
  };
  enableChecklist: boolean;
}

// "Due" uses the same yellow as the collapsed week headers.
const BADGE_COLORS = {
  due: 'bg-[#fcf0de] text-[#805022] dark:bg-[#3a2a18] dark:text-[#f0c48a]',
  assigned: 'bg-[#e3f2e6] text-[#2a6037] dark:bg-[#1b3323] dark:text-[#9fd6ab]',
};

export default function AssignmentsList({
  assigned,
  due,
  deadline = false,
  meetingKey,
  checklist,
  enableChecklist,
}: AssignmentsListProps) {
  const rows = (['due', 'assigned'] as const).flatMap((type) => {
    const value = type === 'assigned' ? assigned : due;
    if (!value) return [];
    return (Array.isArray(value) ? value : [value]).map((assignment, index) => ({ type, assignment, index }));
  });
  if (rows.length === 0) {
    return null;
  }

  function renderAssignment(assignment: Assignment | string, type: 'assigned' | 'due', index: number) {
    if (typeof assignment === 'string') {
      return assignment;
    }
    
    const isDraft = assignment.draft && assignment.draft === 1;
    // Check type field first: if 'tutorial', it's a tutorial; if 'homework', it's not; otherwise fall back to titleShort
    const isTutorial = assignment.type === 'tutorial' || (assignment.type !== 'homework' && assignment.titleShort?.startsWith('Tutorial')) || false;
    const showCheckbox = type === 'due' && !isDraft; // Show checkbox for non-draft "due" items
    
    // Extract assignment ID from URL (e.g., "/assignments/hw01/" -> "hw01")
    const assignmentId = assignment.url?.match(/\/assignments\/([^\/]+)\/?/)?.[1];
    // Use assignment ID for syncing with assignments page, fallback to meeting key for manual entries
    const assignmentKey = assignmentId ? `assignment-${assignmentId}` : `${meetingKey}-due-${index}`;
    // For assignments with IDs, check the assignment key (primary). For manual entries, check schedule key.
    // The isChecked function already checks both state and localStorage
    const assignmentPageChecked = assignmentId ? checklist.isChecked(`assignment-${assignmentId}`) : false;
    const scheduleChecked = checklist.isChecked(assignmentKey);
    const isChecked = enableChecklist && showCheckbox ? (assignmentId ? assignmentPageChecked : scheduleChecked) : false;
    
    const handleToggle = () => {
      if (!enableChecklist) return;
      
      // Primary: Use assignment ID key for syncing with assignments page
      if (assignmentId) {
        const syncKey = `assignment-${assignmentId}`;
        // Toggle the assignment key (this will update state and localStorage)
        checklist.toggleChecked(syncKey);
        
        // Also update the schedule key to match (for backwards compatibility)
        // Just set localStorage - the polling will update state
        if (assignmentKey !== syncKey && typeof window !== 'undefined') {
          // Read the new state from localStorage (which was just updated by toggleChecked)
          // Use a small delay to ensure toggleChecked has finished updating localStorage
          setTimeout(() => {
            const newChecked = localStorage.getItem(syncKey) === 'true';
            localStorage.setItem(assignmentKey, JSON.stringify(newChecked));
          }, 0);
        }
      } else {
        // For manual entries without assignment ID, just use schedule key
        checklist.toggleChecked(assignmentKey);
      }
    };
    
    // Format tutorial display: "Tutorial X: Name of Tutorial"
    let displayText: React.ReactNode;
    if (isTutorial) {
      // Extract tutorial number from titleShort (e.g., "Tutorial 1" -> "1", "Tutorial 2a" -> "2a")
      const tutorialMatch = assignment.titleShort?.match(/Tutorial\s+(\S+)/i);
      const tutorialNum = tutorialMatch ? tutorialMatch[1] : '';
      const tutorialLabel = tutorialNum ? `Tutorial ${tutorialNum}` : assignment.titleShort || 'Tutorial';
      
      if (isDraft) {
        displayText = <>{tutorialLabel}: {assignment.title}</>;
      } else {
        displayText = (
          <Link 
            href={assignment.url || '#'} 
            className="text-sm font-semibold schedule-link hover:underline" 
            onClick={(e) => e.stopPropagation()}
          >
            {tutorialLabel}: {assignment.title}
          </Link>
        );
      }
    } else {
      // Regular assignment formatting
      if (isDraft) {
        displayText = <>{assignment.titleShort}: {assignment.title}</>;
      } else {
        displayText = (
          <>
            <Link 
              href={assignment.url || '#'} 
              className="text-sm font-semibold schedule-link hover:underline" 
              onClick={(e) => e.stopPropagation()}
            >
              {assignment.titleShort}
            </Link>: {assignment.title}
          </>
        );
      }
    }
    
    return (
      <div className="flex items-start gap-2">
        {showCheckbox && enableChecklist && (
          <input
            type="checkbox"
            aria-label={`Mark assignment "${assignment.titleShort}" as ${isChecked ? 'incomplete' : 'complete'}`}
            checked={isChecked}
            onChange={handleToggle}
            disabled={!enableChecklist}
            onClick={(e) => e.stopPropagation()}
            className="mt-1 w-4 h-4 rounded border-2 border-line accent-bulldog cursor-pointer flex-shrink-0"
          />
        )}
        <div className={`flex-1 ${isChecked ? '!line-through opacity-60' : ''}`}>
          {displayText}
        </div>
      </div>
    );
  }

  return (
    <div className={deadline ? '' : 'mb-4'}>
      {!deadline && <strong className="text-sm font-bold text-ink">Assignments:</strong>}
      <ul className={deadline ? '!my-0 !list-none !pl-0' : '!mt-2 !list-none !pl-0'}>
        {rows.map(({ type, assignment, index }) => (
          <li key={`${type}-${index}`} className="!mb-2 flex items-start gap-2 text-sm text-ink last:!mb-0">
            <span className={`mt-0.5 inline-block w-[4.75rem] shrink-0 rounded py-0.5 text-center text-[0.65rem] font-bold uppercase tracking-wide ${BADGE_COLORS[type]}`}>
              {type === 'assigned' ? 'Assigned' : 'Due'}
            </span>
            {renderAssignment(assignment, type, index)}
            {deadline && <span className="whitespace-nowrap text-muted">· 11:59pm</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
