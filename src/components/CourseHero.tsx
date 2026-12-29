import { withBasePath } from '@/lib/base-path';
import { getCourseConfig } from '@/lib/config';

type HeroIcon = 'book' | 'check' | 'layers' | 'calendar';

interface CourseHeroProps {
  title: string;
  description: string;
  detail?: string;
  icon?: HeroIcon;
}

export default function CourseHero({ title, description, detail }: CourseHeroProps) {
  return (
    <section className="relative isolate left-1/2 -mt-5 w-screen -translate-x-1/2 overflow-hidden border-b border-line bg-sage-banner pt-8 pb-12 text-ink dark:text-white sm:-mt-7 sm:pt-11 sm:pb-16">
      <img
        src={withBasePath('/images/header/system-interface.svg')}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-1/2 select-none object-contain object-right-bottom lg:block"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-navy dark:text-white sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-1 font-display text-xl font-semibold !text-sage-deep">{getCourseConfig().courseName}</p>
          <p className="mt-2 text-base text-ink/80 dark:text-blue-tint">{description}</p>
          {detail && <p className="mt-1 text-base text-ink/80 dark:text-blue-tint">{detail}</p>}
        </div>
      </div>
    </section>
  );
}
