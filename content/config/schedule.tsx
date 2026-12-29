// CSCI 373: Industry Team Project — Spring 2027
// Edit weeks and meetings below. Legacy module.meetings is derived at export.

type ScheduleActivity = {
  title: string;
  url?: string;
  colabUrl?: string;
  draft?: number;
};

type ScheduleReading = {
  citation: string;
  url?: string;
};

type ScheduleAssignment = {
  status?: string;
  titleShort: string;
  title: string;
  url?: string;
  draft?: number;
};

type ScheduleMeeting = {
  isoDate?: string;
  date: string;
  type?: string;
  topic: string;
  description?: string;
  activities?: ScheduleActivity[];
  readings?: ScheduleReading[];
  optionalReadings?: ScheduleReading[];
  datasets?: string[];
  holiday?: boolean;
  assigned?: ScheduleAssignment;
  due?: ScheduleAssignment;
};

type ScheduleWeek = {
  id: string;
  number: number | null;
  title: string;
  dateRange: string;
  startDate: string;
  endDate: string;
  meetings: ScheduleMeeting[];
};

type ScheduleModule = {
  id: number;
  title: string;
  short?: string;
  description: string;
  weeks: ScheduleWeek[];
};


const modules: ScheduleModule[] = [
  {
    "id": 1,
    "title": "System Architecture, Testing and Design Tradeoffs",
    "short": "Systems & testing",
    "description": "Get fluent with the whole starter system quickly: accounts, API, data, and web and mobile UI. Treat tests as behavioral specification, and practice whiteboarding data models and API contracts. These weeks are client-agnostic, and you write the code yourself (see the AI policy).",
    "weeks": [
      {
        "id": "week-01",
        "number": 1,
        "title": "The Whole System",
        "dateRange": "Jan 12–14",
        "startDate": "2027-01-12",
        "endDate": "2027-01-14",
        "meetings": [
          {
            "isoDate": "2027-01-12",
            "date": "Tu, Jan 12",
            "type": "lecture",
            "topic": "Course intro + the whole system: accounts, API and UI",
            "description": "Welcome! Expectations, how the semester is structured, and a map of the starter app: how accounts, the API, the database and the web and mobile UIs fit together. Dev setup (HW0) should be finished before class.",
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/1OZNO79sDQ3uI1sypTpXfwVLs0MCQUp-x/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              },
              {
                "title": "Syllabus",
                "url": "/syllabus",
                "draft": 0
              },
              {
                "title": "Work Preferences Form (complete by Wednesday so we can assign teams)",
                "url": "https://forms.gle/Hw7hXyvLMLxCRShS7",
                "draft": 0
              },
              {
                "title": "Your Name + GitHub Handle (add yours to the spreadsheet)",
                "url": "https://docs.google.com/spreadsheets/d/1f0wusSc6K8UwkNp4fjHw1VLcfKZUtUOOoMLHRWKrft0/edit?usp=sharing",
                "draft": 0
              }
            ]
          },
          {
            "isoDate": "2027-01-14",
            "date": "Th, Jan 14",
            "type": "studio",
            "topic": "Teams, working agreement + tracing a request end to end",
            "description": "Form teams and draft your working agreement, including how your team will handle AI use. Then trace one request, such as logging in, from the UI through the API to the database and back. Take the syllabus quiz (bottom of the syllabus page) before class.",
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/1ewOuvmcgMgCMlImgjbYygeeYIVBgNe2h/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              }
            ],
            "readings": [
              {
                "citation": "Rasmusson, J. (2010). The Agile Samurai. Ch. 1: Agile in a Nutshell.",
                "url": "https://learning.oreilly.com/library/view/the-agile-samurai/9781680500066/f_0011.html"
              },
              {
                "citation": "Rasmusson, J. (2010). The Agile Samurai. Ch. 2: Meet Your Agile Team.",
                "url": "https://learning.oreilly.com/library/view/the-agile-samurai/9781680500066/f_0016.html"
              }
            ]
          }
        ]
      },
      {
        "id": "week-02",
        "number": 2,
        "title": "Backend Architecture + Testing as Specification",
        "dateRange": "Jan 19–21",
        "startDate": "2027-01-19",
        "endDate": "2027-01-21",
        "meetings": [
          {
            "isoDate": "2027-01-19",
            "date": "Tu, Jan 19",
            "type": "lecture",
            "topic": "Backend deep dive: models, schemas, routes, dependencies, auth",
            "description": "How a request flows through the backend: models vs. schemas vs. routes, dependency injection, and authentication.",
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/1U3ZZuZXAUaQKYeW8a7SbVBTJMoZ69odn/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              }
            ],
            "readings": [
              {
                "citation": "Intro to FastAPI",
                "url": "/resources/backend-01-fastapi-intro"
              },
              {
                "citation": "Decorators and Dependency Injection",
                "url": "/resources/backend-03-dependencies"
              },
              {
                "citation": "JWTs and Authentication",
                "url": "/resources/backend-04-jwt-auth"
              }
            ]
          },
          {
            "isoDate": "2027-01-21",
            "date": "Th, Jan 21",
            "type": "lab",
            "topic": "Pytest workshop: contract tests as specification",
            "description": "Contract-level API tests (not full coverage). Studio: write tests for existing endpoints, then critique one test PR live for clarity, naming, and what behavior is asserted. Tests are how you will later tell an AI tool, or a teammate, what \"correct\" means.",
            "readings": [
              {
                "citation": "Testing API Endpoints",
                "url": "/resources/backend-05-testing"
              }
            ]
          }
        ]
      },
      {
        "id": "week-03",
        "number": 3,
        "title": "Data Modeling, API Design + Front-End Architecture",
        "dateRange": "Jan 26–28",
        "startDate": "2027-01-26",
        "endDate": "2027-01-28",
        "meetings": [
          {
            "isoDate": "2027-01-26",
            "date": "Tu, Jan 26",
            "type": "lecture",
            "topic": "Data modeling + API design tradeoffs (whiteboard first)",
            "description": "Mini-lecture on relationship design and API tradeoffs. Activity: whiteboard the data model and endpoints for a practice domain before coding, then sketch a test plan (what behavior must be true).",
            "readings": [
              {
                "citation": "SQLAlchemy Models and Queries",
                "url": "/resources/backend-02-sqlalchemy"
              }
            ]
          },
          {
            "isoDate": "2027-01-28",
            "date": "Th, Jan 28",
            "type": "lecture",
            "topic": "Front-end architecture: state, boundaries and the API contract",
            "description": "React as an architectural system: pages vs. components, local vs. global state, and data flow. Activity: map one backend feature to a UI flow and identify its states and edge cases.",
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/1S_QJ-hNRHGXo5-uA1RrWjK1GHPHb0Zy7/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              }
            ],
            "readings": [
              {
                "citation": "React Team. Thinking in React. React Documentation.",
                "url": "https://react.dev/learn/thinking-in-react"
              },
              {
                "citation": "Intro to React",
                "url": "/resources/web-ui-01-intro-to-react"
              },
              {
                "citation": "TypeScript & JavaScript Patterns",
                "url": "/resources/web-ui-02-typescript-js-patterns"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "title": "Client Discovery and Agentic Software Engineering",
    "short": "Discovery & agents",
    "description": "Meet the client, then make a design from needs. Learn to direct, constrain and review AI coding agents, and to make and defend decisions about whether, when and how to use them. Everyone completes the same assessed work; students who opt out of agentic tools follow an equivalent track.",
    "weeks": [
      {
        "id": "week-04",
        "number": 4,
        "title": "Client Discovery + System Design",
        "dateRange": "Feb 2–4",
        "startDate": "2027-02-02",
        "endDate": "2027-02-04",
        "meetings": [
          {
            "isoDate": "2027-02-02",
            "date": "Tu, Feb 2",
            "type": "lecture",
            "topic": "Client kickoff + discovery: stakeholders, needs and constraints",
            "description": "Meet the client and learn what they need. Identify stakeholders, needs, constraints, and what we still don't know. Your AI-use declaration is due today (see the syllabus AI policy).",
            "activities": [
              {
                "title": "AI-use declaration (private; due today)",
                "url": "#",
                "draft": 1
              }
            ]
          },
          {
            "isoDate": "2027-02-04",
            "date": "Th, Feb 4",
            "type": "studio",
            "topic": "System design studio + individual checkpoint (no AI)",
            "description": "Whiteboard, individually and without AI tools, how the client's first needs map onto the system: models, endpoints, screens and tests. This shows us you understand how the pieces fit before agents join your workflow."
          }
        ]
      },
      {
        "id": "week-05",
        "number": 5,
        "title": "Agentic Software Engineering",
        "dateRange": "Feb 9–11",
        "startDate": "2027-02-09",
        "endDate": "2027-02-11",
        "meetings": [
          {
            "isoDate": "2027-02-09",
            "date": "Tu, Feb 9",
            "type": "lecture",
            "topic": "Agentic engineering I: how agents work, context and ethics",
            "description": "What an AI coding agent is (a loop of context, tools and permissions), how to set one up, writing CLAUDE.md/AGENTS.md context files, plan mode and permissions. Ethics anchor session: the strongest arguments on several sides, tested on real decisions.",
            "readings": [
              {
                "citation": "Willison, S. Vibe Engineering.",
                "url": "https://simonwillison.net/2025/Oct/7/vibe-engineering/"
              },
              {
                "citation": "ACM Code of Ethics and Professional Conduct.",
                "url": "https://www.acm.org/about-acm/acm-code-of-ethics-and-professional-conduct"
              },
              {
                "citation": "Agentic Engineering: Working with AI Coding Agents",
                "url": "/resources/howto-06-agentic-engineering"
              },
              {
                "citation": "AI Use, Ethics and Disclosure",
                "url": "/resources/howto-07-ai-use-and-ethics"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Anthropic. Claude Code best practices.",
                "url": "https://code.claude.com/docs/en/best-practices"
              }
            ]
          },
          {
            "isoDate": "2027-02-11",
            "date": "Th, Feb 11",
            "type": "lab",
            "topic": "Agentic engineering II: specs, tests first, safeguards and reviewing diffs",
            "description": "Turn a stakeholder need into acceptance criteria and tests before any code is written. Design the safeguards (tests, linting, type checks, permissions) that stop specific failures, then practice reviewing diffs critically, including a seeded review where you find the planted flaws.",
            "readings": [
              {
                "citation": "Testing with Vitest",
                "url": "/resources/web-ui-04-testing"
              },
              {
                "citation": "Clean Code Best Practices",
                "url": "/resources/howto-05-clean-code"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "title": "Design Judgment, Usability and Design Systems",
    "short": "Design",
    "description": "Build design judgment: critique real apps, move from stakeholders and journeys to information architecture, evaluate usability and accessibility, prototype in low and high fidelity, and build a token-driven design system in Figma. Finish with an AI-assisted prototyping session and a design review with the client.",
    "weeks": [
      {
        "id": "week-06",
        "number": 6,
        "title": "Agentic Build + Design Judgment",
        "dateRange": "Feb 16–18",
        "startDate": "2027-02-16",
        "endDate": "2027-02-18",
        "meetings": [
          {
            "isoDate": "2027-02-16",
            "date": "Tu, Feb 16",
            "type": "studio",
            "topic": "Agentic engineering III: build a feature end to end",
            "description": "Build a small feature on the starter system, including a mobile screen, working from a spec and tests. Your pull request discloses any AI assistance and how you validated the result. Students on the opt-out track build by hand and review an instructor-provided agent transcript and diff."
          },
          {
            "isoDate": "2027-02-18",
            "date": "Th, Feb 18",
            "type": "lecture",
            "topic": "Design judgment + from stakeholders to user journeys",
            "description": "Critique real apps: what works, what doesn't, and why. Then turn this client's stakeholders and needs into user journeys and an information architecture.",
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/1Lx50peGbCswvBw_CEfYkp_eae5Sy4e4P/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              }
            ],
            "readings": [
              {
                "citation": "Nielsen Norman Group. 10 Usability Heuristics (selected).",
                "url": "https://www.nngroup.com/articles/ten-usability-heuristics/"
              },
              {
                "citation": "Krug, S. (2014). Don't Make Me Think. Chapters 1, 3, and 6.",
                "url": "https://learning.oreilly.com/library/view/dont-make-me/0321344758/ch01.html"
              }
            ]
          }
        ]
      },
      {
        "id": "week-07",
        "number": 7,
        "title": "Usability, Accessibility + Low-Fidelity Prototyping",
        "dateRange": "Feb 23–25",
        "startDate": "2027-02-23",
        "endDate": "2027-02-25",
        "meetings": [
          {
            "isoDate": "2027-02-23",
            "date": "Tu, Feb 23",
            "type": "lecture",
            "topic": "Usability + accessibility",
            "description": "How to evaluate a design: heuristic evaluation, usability testing basics, and accessibility (contrast, keyboard use, screen readers, touch targets). Apply them to your journeys and to the starter app."
          },
          {
            "isoDate": "2027-02-25",
            "date": "Th, Feb 25",
            "type": "studio",
            "topic": "Low-fidelity prototyping + critique",
            "description": "Sketch low-fi screens for your journeys and critique them against usability and accessibility principles.",
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/15hPHaVjmue3pLNzWM23CvLKV9qLYSN9a/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              }
            ],
            "readings": [
              {
                "citation": "Interaction Design Foundation. Low-Fidelity Prototypes.",
                "url": "https://www.interaction-design.org/literature/topics/low-fidelity-prototypes"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Nielsen Norman Group. Paper Prototyping: Getting User Data Before You Code (skim).",
                "url": "https://www.nngroup.com/articles/paper-prototyping/"
              }
            ]
          }
        ]
      },
      {
        "id": "week-08",
        "number": 8,
        "title": "Visual Design + Design Systems",
        "dateRange": "Mar 2–4",
        "startDate": "2027-03-02",
        "endDate": "2027-03-04",
        "meetings": [
          {
            "isoDate": "2027-03-02",
            "date": "Tu, Mar 2",
            "type": "lecture",
            "topic": "Visual design: type, color, spacing and hierarchy",
            "description": "How visual hierarchy, typography, color and spacing shape what people notice and trust. Critique and redesign a screen.",
            "readings": [
              {
                "citation": "Visual Design Fundamentals",
                "url": "/resources/design-01-visual-design"
              }
            ]
          },
          {
            "isoDate": "2027-03-04",
            "date": "Th, Mar 4",
            "type": "lab",
            "topic": "Design systems: tokens and components in Figma",
            "description": "Import the provided design token JSON files and switch themes. Build a token-driven Button component with variants, and use frames and Auto Layout for desktop and mobile screens.",
            "readings": [
              {
                "citation": "Design Systems: Tokens and Components",
                "url": "/resources/design-02-design-systems"
              },
              {
                "citation": "Figma Auto Layout Tutorial for Beginners (video), Aliena Cai.",
                "url": "https://www.youtube.com/watch?v=WxSYc5afjDY"
              },
              {
                "citation": "Figma Component Tutorial for Beginners (video), Aliena Cai.",
                "url": "https://www.youtube.com/watch?v=TIWCR3yd8R0"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Frost, B. Atomic Design (skim).",
                "url": "https://atomicdesign.bradfrost.com/table-of-contents/"
              }
            ]
          }
        ]
      },
      {
        "id": "spring-break",
        "number": null,
        "title": "Spring Break",
        "dateRange": "Mar 9–11",
        "startDate": "2027-03-09",
        "endDate": "2027-03-11",
        "meetings": [
          {
            "isoDate": "2027-03-09",
            "date": "Tu, Mar 9",
            "type": "holiday",
            "topic": "Spring Break – No class",
            "description": "",
            "holiday": true
          },
          {
            "isoDate": "2027-03-11",
            "date": "Th, Mar 11",
            "type": "holiday",
            "topic": "Spring Break – No class",
            "description": "",
            "holiday": true
          }
        ]
      },
      {
        "id": "week-09",
        "number": 9,
        "title": "AI-Assisted Prototyping + Design Review",
        "dateRange": "Mar 16–18",
        "startDate": "2027-03-16",
        "endDate": "2027-03-18",
        "meetings": [
          {
            "isoDate": "2027-03-16",
            "date": "Tu, Mar 16",
            "type": "lab",
            "topic": "AI-assisted prototyping: generate, compare and critique",
            "description": "Use generative design tools to produce screens and prototypes from your journeys and design system. Compare the output with your own designs and critique it for usability, accessibility and fit. Students who opt out do the same critique on instructor-provided generated examples."
          },
          {
            "isoDate": "2027-03-18",
            "date": "Th, Mar 18",
            "type": "presentation",
            "topic": "Hi-fi design review with the client",
            "description": "Present your high-fidelity prototypes and design rationale to the client and get feedback to carry into Sprint 1."
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "title": "Team Feature Development Sprints",
    "short": "Feature sprints",
    "description": "Build vertical features in two sprints, then review and polish for final delivery. Practice daily standups, pull requests and cross-team code review, user testing on wireframes, integration testing, and reflection on team collaboration. Each sprint retrospective includes an AI-use retrospective: what you delegated, what broke, and what safeguard would have caught it.",
    "weeks": [
      {
        "id": "week-10",
        "number": 10,
        "title": "Feature Development Sprint 1",
        "dateRange": "Mar 23–25",
        "startDate": "2027-03-23",
        "endDate": "2027-03-25",
        "meetings": [
          {
            "isoDate": "2027-03-23",
            "date": "Tu, Mar 23",
            "type": "studio",
            "topic": "Feature development kickoff + daily standup protocol",
            "description": "Teams begin feature work. Daily standup protocol: what did you do, what will you do, blockers. Pair programming across backend and frontend. Discussion: how do we coordinate, and what's hard about a shared codebase? Scope tasks by deliverable, not hours, and follow your team's AI-use norms; PRs disclose AI assistance."
          },
          {
            "isoDate": "2027-03-25",
            "date": "Th, Mar 25",
            "type": "studio",
            "topic": "Feature work + PR workflow + code review",
            "description": "Continue feature work, open PRs and practice code review across teams, resolve merge conflicts and coordinate API changes. Team reflection: what's working, what's challenging, how are we communicating?"
          }
        ]
      },
      {
        "id": "week-11",
        "number": 11,
        "title": "Feature Development Sprint 1 (continued)",
        "dateRange": "Mar 30–Apr 1",
        "startDate": "2027-03-30",
        "endDate": "2027-04-01",
        "meetings": [
          {
            "isoDate": "2027-03-30",
            "date": "Tu, Mar 30",
            "type": "studio",
            "topic": "Sprint 1 continued: feature development",
            "description": "Continue Sprint 1 feature work with daily standups and pair programming. Team check-in: what progress have we made and what blockers do we have?"
          },
          {
            "isoDate": "2027-04-01",
            "date": "Th, Apr 1",
            "type": "studio",
            "topic": "Making sure everyone has clear tasks and deadlines",
            "description": "Please do not leave class today until you have a clear plan for what you will deliver and when."
          }
        ]
      },
      {
        "id": "week-12",
        "number": 12,
        "title": "Wireframe Feedback + Sprint 2 Kickoff",
        "dateRange": "Apr 6–8",
        "startDate": "2027-04-06",
        "endDate": "2027-04-08",
        "meetings": [
          {
            "isoDate": "2027-04-06",
            "date": "Tu, Apr 6",
            "type": "studio",
            "topic": "Wireframe feedback session",
            "description": "Conduct a user testing session on your wireframes and get feedback."
          },
          {
            "isoDate": "2027-04-08",
            "date": "Th, Apr 8",
            "type": "studio",
            "topic": "Sprint 2 feature development kickoff",
            "description": "Teams begin Sprint 2 features, continue daily standups, and practice cross-team coordination. Team reflection: how are we improving, and what's still hard? Sprint 1 AI-use retrospective: what did you delegate, what broke, and what safeguard would have caught it? Update your heuristics card."
          }
        ]
      },
      {
        "id": "week-13",
        "number": 13,
        "title": "Feature Development Sprint 2",
        "dateRange": "Apr 13–15",
        "startDate": "2027-04-13",
        "endDate": "2027-04-15",
        "meetings": [
          {
            "isoDate": "2027-04-13",
            "date": "Tu, Apr 13",
            "type": "studio",
            "topic": "Sprint 2 continued: feature development",
            "description": "Continue Sprint 2 feature work with daily standups, integration and testing. Team check-in: what progress have we made?"
          },
          {
            "isoDate": "2027-04-15",
            "date": "Th, Apr 15",
            "type": "studio",
            "topic": "Sprint 2 continued: refinement and testing",
            "description": "Code review and PR refinement, plus integration testing. Team reflection: what's working and what needs improvement?"
          }
        ]
      },
      {
        "id": "week-14",
        "number": 14,
        "title": "Sprint 2 Review + Final Polish",
        "dateRange": "Apr 20–22",
        "startDate": "2027-04-20",
        "endDate": "2027-04-22",
        "meetings": [
          {
            "isoDate": "2027-04-20",
            "date": "Tu, Apr 20",
            "type": "holiday",
            "topic": "Undergraduate Research Symposium – No class",
            "description": "",
            "holiday": true
          },
          {
            "isoDate": "2027-04-22",
            "date": "Th, Apr 22",
            "type": "studio",
            "topic": "Sprint 2 review + final polish planning",
            "description": "Sprint 2 demos and retrospective. Decide what ships: triage what is complete and what needs polish, then fix bugs, write integration tests and prepare for final demos. Sprint 2 AI-use retrospective. Your one-page statement of your philosophy and heuristics for AI in software engineering is due.",
            "activities": [
              {
                "title": "AI philosophy + heuristics statement (due today)",
                "url": "#",
                "draft": 1
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "title": "Final Delivery and Reflection",
    "short": "Final delivery",
    "description": "Integrate and polish, present final team demos, and reflect on what the team built and learned.",
    "weeks": [
      {
        "id": "week-15",
        "number": 15,
        "title": "Final Delivery and Reflection",
        "dateRange": "Apr 27",
        "startDate": "2027-04-27",
        "endDate": "2027-04-27",
        "meetings": [
          {
            "isoDate": "2027-04-27",
            "date": "Tu, Apr 27",
            "type": "presentation",
            "topic": "Final integration, demos + course reflection",
            "description": "Final integration check across teams, then team demos showcasing completed features. Course reflection: how did we grow and what did we learn? Celebration and wrap-up. Each student gives a 2-minute spoken version of their philosophy on AI in software engineering, the answer you would give if an interviewer asked.",
            "readings": [
              {
                "citation": "Martin, R. C. (2011). The Clean Coder. Ch. 12–13."
              }
            ]
          }
        ]
      }
    ]
  }
];

export const baseTopics: {
  id: number;
  title: string;
  short?: string;
  description: string;
  weeks: ScheduleWeek[];
  meetings: ScheduleMeeting[];
}[] = modules.map((module) => ({
  id: module.id,
  title: module.title,
  short: module.short,
  description: module.description,
  weeks: module.weeks,
  meetings: module.weeks.flatMap((week): ScheduleMeeting[] => week.meetings),
}));
