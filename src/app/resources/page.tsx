import CoursePageLayout from '@/components/CoursePageLayout';
import ResourcesContent from '@/components/ResourcesContent';
import { getCourseResourceGroups } from '@/lib/course-resources';
import { getSiteMetadata } from '@/lib/metadata';

export default function ResourcesPage() {
  return (
    <CoursePageLayout>
      <ResourcesContent groups={getCourseResourceGroups()} hints={getSiteMetadata().resourceSearchHints} />
    </CoursePageLayout>
  );
}
