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
    "title": "Understanding the Starter System",
    "short": "Starter system",
    "description": "Learn how the starter system fits together: the database, the API, tests and the React front end. These weeks are client-agnostic, and you write the code yourself (see the AI policy).",
    "weeks": [
      {
        "id": "week-01",
        "number": 1,
        "title": "Meet the System",
        "dateRange": "Jan 12–14",
        "startDate": "2027-01-12",
        "endDate": "2027-01-14",
        "meetings": [
          {
            "isoDate": "2027-01-12",
            "date": "Tu, Jan 12",
            "type": "lecture",
            "topic": "Course intro and a tour of the system",
            "description": "Welcome! Expectations, how the semester is structured, and a map of the starter app: how accounts, the API, the database and the web and mobile UIs fit together. Dev setup (HW0) should be finished before class.",
            "optionalReadings": [
              {
                "citation": "MDN: Overview of HTTP",
                "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"
              }
            ],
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
            "topic": "Teams, and following a request end to end",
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
              },
              {
                "citation": "Working with the Starter Code",
                "url": "/resources/howto-01-starter-code"
              },
              {
                "citation": "Command Cheatsheet",
                "url": "/resources/howto-02-cheatsheet"
              },
              {
                "citation": "Git Workflow",
                "url": "/resources/howto-03-git-workflow"
              }
            ]
          }
        ]
      },
      {
        "id": "week-02",
        "number": 2,
        "title": "The Backend and Its Tests",
        "dateRange": "Jan 19–21",
        "startDate": "2027-01-19",
        "endDate": "2027-01-21",
        "meetings": [
          {
            "isoDate": "2027-01-19",
            "date": "Tu, Jan 19",
            "type": "lecture",
            "topic": "Inside the backend: data, routes and login",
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
            "topic": "Testing the API with pytest",
            "description": "Contract-level API tests (not full coverage). Studio: write tests for existing endpoints, then critique one test PR live for clarity, naming, and what behavior is asserted. Tests are how you will later tell an AI tool, or a teammate, what \"correct\" means.",
            "optionalReadings": [
              {
                "citation": "pytest: Get Started",
                "url": "https://docs.pytest.org/en/stable/getting-started.html"
              },
              {
                "citation": "Fowler, M. The Practical Test Pyramid.",
                "url": "https://martinfowler.com/articles/practical-test-pyramid.html"
              }
            ],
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
        "title": "Data Models and React",
        "dateRange": "Jan 26–28",
        "startDate": "2027-01-26",
        "endDate": "2027-01-28",
        "meetings": [
          {
            "isoDate": "2027-01-26",
            "date": "Tu, Jan 26",
            "type": "lecture",
            "topic": "Designing data models and APIs",
            "description": "Relationship design and API tradeoffs: whiteboard the data model and endpoints before coding. Then learn what makes code good and start refactoring in pairs, using your tests as a safety net.",
            "optionalReadings": [
              {
                "citation": "SQLAlchemy: Basic Relationship Patterns",
                "url": "https://docs.sqlalchemy.org/en/20/orm/basic_relationships.html"
              },
              {
                "citation": "Microsoft: Web API design best practices",
                "url": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
              }
            ],
            "readings": [
              {
                "citation": "SQLAlchemy Models and Queries",
                "url": "/resources/backend-02-sqlalchemy"
              },
              {
                "citation": "Clean Code Best Practices",
                "url": "/resources/howto-05-clean-code"
              }
            ]
          },
          {
            "isoDate": "2027-01-28",
            "date": "Th, Jan 28",
            "type": "lecture",
            "topic": "React I: components, state and props",
            "description": "Your first React page, written by hand: break a screen into components, pass data with props, keep state, and handle loading, error, empty and success.",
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
              },
              {
                "citation": "Front-End Design with Mantine UI & Tailwind",
                "url": "/resources/web-ui-03-mantine-tailwind"
              }
            ],
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/1S_QJ-hNRHGXo5-uA1RrWjK1GHPHb0Zy7/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "title": "Agentic Web and Mobile Development",
    "short": "Agents: web + mobile",
    "description": "Learn to direct, constrain and review AI coding agents while building in React and React Native, and to make and defend decisions about whether, when and how to use them. Everyone completes the same assessed work; if you'd rather not use agentic tools, there is a by-hand alternative.",
    "weeks": [
      {
        "id": "week-04",
        "number": 4,
        "title": "Checkpoint + Agents on React",
        "dateRange": "Feb 2–4",
        "startDate": "2027-02-02",
        "endDate": "2027-02-04",
        "meetings": [
          {
            "isoDate": "2027-02-02",
            "date": "Tu, Feb 2",
            "type": "studio",
            "topic": "How we'll use AI: practice and ethics",
            "description": "How coding agents are changing software work, what responsible use looks like, and whether it is ethical. Then set up an agent and check an explanation of the login code against the code itself.",
            "readings": [
              {
                "citation": "Willison, S. Your job is to deliver code you have proven to work.",
                "url": "https://simonwillison.net/2025/Dec/18/code-proven-to-work/"
              },
              {
                "citation": "Anthropic. How AI assistance impacts the formation of coding skills (research by an AI vendor).",
                "url": "https://www.anthropic.com/research/AI-assistance-coding-skills"
              },
              {
                "citation": "ACM Code of Ethics and Professional Conduct.",
                "url": "https://www.acm.org/about-acm/acm-code-of-ethics-and-professional-conduct"
              }
            ],
            "optionalReadings": [
              {
                "citation": "DORA. State of AI-assisted Software Development (executive summary).",
                "url": "https://dora.dev/research/2025/dora-report/"
              },
              {
                "citation": "Willison, S. Vibe Engineering.",
                "url": "https://simonwillison.net/2025/Oct/7/vibe-engineering/"
              },
              {
                "citation": "Anthropic. Claude Code best practices.",
                "url": "https://code.claude.com/docs/en/best-practices"
              },
              {
                "citation": "React Team. Managing State.",
                "url": "https://react.dev/learn/managing-state"
              }
            ]
          },
          {
            "isoDate": "2027-02-04",
            "date": "Th, Feb 4",
            "type": "lecture",
            "topic": "System design checkpoint + HW3",
            "description": "An individual design checkpoint on paper, without AI. Then work on HW3 and read HW4."
          }
        ]
      },
      {
        "id": "week-05",
        "number": 5,
        "title": "Agents: Testing and Building",
        "dateRange": "Feb 9–11",
        "startDate": "2027-02-09",
        "endDate": "2027-02-11",
        "meetings": [
          {
            "isoDate": "2027-02-09",
            "date": "Tu, Feb 9",
            "type": "lab",
            "topic": "Specs, tests and reviewing agent code",
            "description": "Turn a need into acceptance criteria and React tests before any code is written. Set safeguards (tests, linting, type checks, permissions), then review a diff with planted flaws.",
            "readings": [
              {
                "citation": "Testing with Vitest",
                "url": "/resources/web-ui-04-testing"
              }
            ]
          },
          {
            "isoDate": "2027-02-11",
            "date": "Th, Feb 11",
            "type": "studio",
            "topic": "Build a React feature with an agent",
            "description": "Work from a spec and tests to build part of HW4 with an agent. Review the diff before you commit, and disclose AI use in your pull request. Or build it by hand if you prefer."
          }
        ]
      },
      {
        "id": "week-06",
        "number": 6,
        "title": "Mobile Build + Client Kickoff",
        "dateRange": "Feb 16–18",
        "startDate": "2027-02-16",
        "endDate": "2027-02-18",
        "meetings": [
          {
            "isoDate": "2027-02-16",
            "date": "Tu, Feb 16",
            "type": "studio",
            "topic": "From web to mobile with an agent",
            "description": "What carries over from React to React Native and what doesn't. Build a small mobile feature with an agent from a spec. Or build it by hand if you prefer.",
            "readings": [
              {
                "citation": "Intro to React Native",
                "url": "/resources/mobile-ui-01-intro-react-native"
              },
              {
                "citation": "React Native Configuration",
                "url": "/resources/mobile-ui-02-configure"
              },
              {
                "citation": "React Native Paper",
                "url": "/resources/mobile-ui-03-paper"
              },
              {
                "citation": "React Native Workflow",
                "url": "/resources/mobile-ui-04-workflow"
              }
            ]
          },
          {
            "isoDate": "2027-02-18",
            "date": "Th, Feb 18",
            "type": "lecture",
            "topic": "Client kickoff and discovery",
            "description": "Meet the client and learn what they need. Identify stakeholders, needs, constraints and what we still don't know.",
            "readings": [
              {
                "citation": "React Native Testing",
                "url": "/resources/mobile-ui-05-testing"
              },
              {
                "citation": "React Native Deployment",
                "url": "/resources/mobile-ui-06-deployment"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "title": "Discovery and Design",
    "short": "Discovery & design",
    "description": "Meet the client, then design from their needs: user journeys, usability and accessibility, low and high fidelity prototypes, and a token-driven design system in Figma. Finish with an AI-assisted prototyping session and a design review with the client.",
    "weeks": [
      {
        "id": "week-07",
        "number": 7,
        "title": "User Journeys, Usability + Prototyping",
        "dateRange": "Feb 23–25",
        "startDate": "2027-02-23",
        "endDate": "2027-02-25",
        "meetings": [
          {
            "isoDate": "2027-02-23",
            "date": "Tu, Feb 23",
            "type": "lecture",
            "topic": "From stakeholders to user journeys",
            "description": "Critique real apps: what works, what doesn't, and why. Then turn this client's stakeholders and needs into user journeys and an information architecture.",
            "readings": [
              {
                "citation": "Krug, S. (2014). Don't Make Me Think. Chapters 1, 3, and 6.",
                "url": "https://learning.oreilly.com/library/view/dont-make-me/0321344758/ch01.html"
              }
            ],
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/1Lx50peGbCswvBw_CEfYkp_eae5Sy4e4P/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
              }
            ]
          },
          {
            "isoDate": "2027-02-25",
            "date": "Th, Feb 25",
            "type": "studio",
            "topic": "Usability and low-fi prototyping",
            "description": "Evaluate a design with usability heuristics and accessibility checks, then sketch low-fi screens for your journeys and critique them.",
            "readings": [
              {
                "citation": "Nielsen Norman Group. 10 Usability Heuristics (selected).",
                "url": "https://www.nngroup.com/articles/ten-usability-heuristics/"
              },
              {
                "citation": "Interaction Design Foundation. Low-Fidelity Prototypes.",
                "url": "https://www.interaction-design.org/literature/topics/low-fidelity-prototypes"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Nielsen Norman Group. Paper Prototyping: Getting User Data Before You Code (skim).",
                "url": "https://www.nngroup.com/articles/paper-prototyping/"
              },
              {
                "citation": "Nielsen Norman Group. How to Conduct a Heuristic Evaluation.",
                "url": "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/"
              },
              {
                "citation": "W3C. How to Meet WCAG (quick reference).",
                "url": "https://www.w3.org/WAI/WCAG22/quickref/"
              }
            ],
            "activities": [
              {
                "title": "Slides",
                "url": "https://docs.google.com/presentation/d/15hPHaVjmue3pLNzWM23CvLKV9qLYSN9a/edit?usp=sharing&ouid=113376576186080604800&rtpof=true&sd=true",
                "draft": 0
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
            "description": "Use generative design tools to produce screens and prototypes from your journeys and design system. Compare the output with your own designs and critique it for usability, accessibility and fit. If you'd rather not generate your own, critique the provided examples."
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
    "description": "Finish the app, web and mobile, in two sprints. Each week has a measurable gate: working stories that are merged, tested, reviewed and deployed. Practice standups, small pull requests, cross-team testing and retrospectives.",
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
            "topic": "Sprint 1 kickoff",
            "description": "Split the must-haves into stories, set up the board and plan a first path through every feature.",
            "readings": [
              {
                "citation": "Kniberg, H. Making sense of MVP.",
                "url": "https://blog.crisp.se/2016/01/25/henrikkniberg/making-sense-of-mvp"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Principles behind the Agile Manifesto.",
                "url": "https://agilemanifesto.org/principles.html"
              }
            ]
          },
          {
            "isoDate": "2027-03-25",
            "date": "Th, Mar 25",
            "type": "studio",
            "topic": "A path through everything",
            "description": "Gate: a bare end-to-end path for every feature, deployed on the web and running on a phone.",
            "readings": [
              {
                "citation": "Google. Small CLs.",
                "url": "https://google.github.io/eng-practices/review/developer/small-cls.html"
              }
            ]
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
            "topic": "Sprint 1: feature work",
            "description": "Finish stories, and split the ones that are stuck.",
            "readings": [
              {
                "citation": "Mountain Goat Software. Story splitting: how to split user stories so teams can finish.",
                "url": "https://www.mountaingoatsoftware.com/blog/story-splitting-how-to-split-user-stories-so-teams-can-finish"
              }
            ],
            "optionalReadings": [
              {
                "citation": "Atlassian. Product backlogs.",
                "url": "https://www.atlassian.com/agile/scrum/backlogs"
              }
            ]
          },
          {
            "isoDate": "2027-04-01",
            "date": "Th, Apr 1",
            "type": "studio",
            "topic": "Sprint 1: tasks and deadlines",
            "description": "Gate: a third of the must-haves done. Leave with a task and a date.",
            "optionalReadings": [
              {
                "citation": "GitHub Docs. About Projects.",
                "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects"
              }
            ]
          }
        ]
      },
      {
        "id": "week-12",
        "number": 12,
        "title": "Sprint 1 Demo + Sprint 2 Kickoff",
        "dateRange": "Apr 6–8",
        "startDate": "2027-04-06",
        "endDate": "2027-04-08",
        "meetings": [
          {
            "isoDate": "2027-04-06",
            "date": "Tu, Apr 6",
            "type": "studio",
            "topic": "Sprint 1 demo",
            "description": "Gate: two thirds of the must-haves done. Demo from the deployed app and a phone.",
            "readings": [
              {
                "citation": "Schwaber, K. and Sutherland, J. The Scrum Guide: Sprint Review and Sprint Retrospective.",
                "url": "https://scrumguides.org/scrum-guide.html"
              }
            ]
          },
          {
            "isoDate": "2027-04-08",
            "date": "Th, Apr 8",
            "type": "studio",
            "topic": "Sprint 2 kickoff + retrospective",
            "description": "Reflect on Sprint 1, cut scope and plan Sprint 2.",
            "optionalReadings": [
              {
                "citation": "Atlassian. Retrospective play.",
                "url": "https://www.atlassian.com/team-playbook/plays/retrospective"
              }
            ]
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
            "topic": "Sprint 2: integration and testing",
            "description": "Make the features work together, and test each other's.",
            "readings": [
              {
                "citation": "Singer, R. Shape Up, Chapter 14: Decide When to Stop.",
                "url": "https://basecamp.com/shapeup/3.5-chapter-14"
              }
            ]
          },
          {
            "isoDate": "2027-04-15",
            "date": "Th, Apr 15",
            "type": "studio",
            "topic": "Sprint 2: feature freeze",
            "description": "Gate: every must-have done. After today, only fixes, tests and documentation."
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
            "topic": "Sprint 2 review + final polish",
            "description": "Demos and retrospective, decide what ships, fix bugs and write the README. Your short AI reflection (about a page) is due.",
            "activities": [
              {
                "title": "AI reflection (about a page; due today)",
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
            "description": "Final integration check across teams, then team demos showcasing completed features. Course reflection: how did we grow and what did we learn? Celebration and wrap-up.",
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
