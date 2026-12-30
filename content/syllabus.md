---
title: "Syllabus: Industry Team Project"
date: "2027-01-12"
heading_max_level: 3
---

{% course-info %}

## 1. Course Philosophy

This course is designed as a **studio-based software development experience** rather than a traditional lecture-driven class. Students will work as a development team building real software for a real client, operating under real technical, organizational, and time constraints. The central goal of the course is not only to learn tools and techniques, but to use those skills to deliver value to a client by understanding their needs, navigating constraints, and making informed tradeoffs throughout the development process.

The course emphasizes professional practice over isolated technical mastery. Students will learn not only how to implement features, but how to:

- Reason about design and technical tradeoffs in light of client goals
- Work productively within an existing system rather than starting from scratch
- Communicate intent and decisions through code, tests, and reviews
- Coordinate work with others over time to produce a coherent product

<!-- Rather than treating the Software Development Lifecycle (SDLC) as a linear checklist, this course treats it as an iterative, ongoing process that unfolds alongside implementation. Design, testing, and reflection are not separate phases completed “before” or “after” coding; they are interleaved practices that help teams respond to evolving requirements and feedback from a real stakeholder. -->

Students are expected to approach this work with professional accountability, including meeting deadlines, communicating clearly, and taking responsibility for the quality and reliability of their contributions.

Homework is due at 11:59pm the night before class.

Because this is a studio course, **learning depends heavily on in-person participation, critique, and collaboration.** Many of the skills required to deliver value to a client — communicating clearly, negotiating scope, reviewing work, and responding to feedback — can only be practiced in a shared, synchronous setting. Regular attendance and engagement are therefore essential to meeting the learning objectives.


## 2. General Overview of the Course Structure

The course has four parts:

| Part | Weeks | What you'll do | Ends with |
| :-- | :-- | :-- | :-- |
| 1. System design | 1–3 | Learn how the starter system fits together, and contribute to it safely with tests and code review | Design checkpoint |
| 2. Agentic coding | 4–6 | Build web and mobile features, with AI coding agents or by hand, and judge when agents help | Meeting the client |
| 3. User-centered design | 7–9 | Study stakeholders and journeys, usability and accessibility, prototypes and design systems | Design review with the client |
| 4. Implementation sprints | 10–15 | Build and deploy the client's app | Final demos |

In Parts 1–3, you work in small teams on a **shared starter system** (accounts, an API, and web and mobile UIs), and all teams tackle similar problems so that you can focus on process and reasoning. In Part 4, you form new teams and each builds a distinct slice of one **shared codebase**.

See the [course schedule](./) for the topics covered each day.


## 3. Client & Project Context

In this course, students will collaborate with a real-world client to design and build a software product that meets their needs. The client and project are introduced in Week 6. Until then, you will work on the shared starter system.

Whatever the project, teams will build a cross-platform application (web and mobile) using PostgreSQL, FastAPI, React, and React Native, and will work with a shared codebase. Early in the semester, teams work with the client to:

1. **Identify stakeholders**: who will use, manage, or be affected by the product,
1. **Understand their needs**: what each group needs to accomplish, learn, or decide, and what gets in their way, and
1. **Define scope and priorities**: which user journeys and features deliver the most value within the time available.

The client context introduces **authentic constraints**:
- Requirements evolve as understanding deepens
- Design decisions must account for accessibility and clarity
- Technical choices must support maintainability and long-term use

Students are expected to approach this work with professionalism, empathy, and respect for the people the software is intended to support.

## 4. Learning Objectives

The overarching goal of this course is to help students learn how to coordinate work, make design decisions, and sustain progress while operating under real technical, organizational, and time constraints. This includes being able to:

1. **Contribute effectively to an existing software system**
   - Understand and work within established architectural patterns
   - Make scoped, testable changes using professional workflows

2. **Apply software design principles in context**
   - Reason about cohesion, coupling, and changeability
   - Justify design decisions and tradeoffs

3. **Use testing as a tool for specification and safety**
   - Write tests that document intended behavior
   - Use tests to refactor and extend code confidently

4. **Collaborate through professional development practices**
   - Communicate intent via pull requests and code reviews
   - Provide and respond to constructive technical feedback

5. **Integrate design and user-centered thinking into development**
   - Translate stakeholder needs into user journeys, information architecture and system behavior
   - Evaluate designs for usability and accessibility
   - Use low- and high-fidelity prototypes and a design system to inform implementation

6. **Direct and evaluate AI coding tools responsibly**
   - Write specifications, tests and context that make AI-assisted work reviewable
   - Design safeguards, review generated changes critically, and be accountable for everything you submit
   - Explain when and why you use AI tools

7. **Navigate the software development lifecycle in practice**
   - Balance design, implementation, testing, and delivery
   - Adapt to evolving requirements and constraints


## 5. Assessment

| Component | Weight |
| :-- | :-- |
| Participation | 30% |
| Homework | 35% |
| Final Project | 35% |

### Participation

Do the readings and quizzes before class. In class, contribute to discussions, critiques and peer review, and complete the hands-on work, including the design checkpoint on Thursday, Feb 4. You'll get written or spoken feedback; there are no separate scores for in-class work.

**Be present.** Showing up means giving your attention to the people in the room. During class:

- Put your phone away, face down or in your bag
- Use your laptop for the work we're doing, and close social media, messaging, games and other coursework
- Close your laptop or lower the lid when a classmate, guest or client is speaking
- If something urgent comes up, step outside to deal with it

This is what you'd be expected to do in a team meeting at work. Multitasking affects your participation grade. Students with approved accommodations that involve the use of a device are exempt from these expectations to the extent their Letter of Accommodation (LOA) specifies. Please contact me early in the semester to discuss your approved accommodations; see the Office of Accessibility & Academic Accommodations section under University Policies.

### Homework

Each assignment gets one of these marks against its checklist, with written comments. Optional items never lower a mark.

| Mark | Score | Criteria |
| :-- | :-- | :-- |
| Check plus | 100% | Complete; demonstrates appropriate application of course concepts |
| Check | 80% | Mostly complete; demonstrates understanding |
| Check minus | 60% | Attempted but substantially incomplete |
| Not attempted | 0% | Not submitted |

{% homework-list %}

HW6 and HW7 feed into the final project.

### Final Project

Teams build and deploy a web and mobile app for a client, over two sprints ending in a final demo. It's graded primarily on the **quality** of your work, as it would be at a job, with written feedback:

- **Quality of what you build:** it works for the user on web and phone, handles errors and edge cases, is accessible, is tested and is readable enough for a teammate to change.
- **Quality of how you work with others:** clear pull requests, useful reviews and honest, early communication.

It also matters that you deliver what you committed to, on time. A smaller feature done well counts for more than a large one that's fragile. There are no separate sub-scores. The weekly milestones on the [course schedule](./) show whether you're on track. You'll also write a short reflection on AI use at the end.

### Late Work

Homework loses 20% if it's late, and isn't accepted more than one week after the deadline. Sprint work is never accepted late.


## 6. Attendance

Regular attendance is a required part of the course. You may miss up to 2 class meetings without a grade penalty. You don't need to give documentation or an explanation for these absences; they're there for illness, emergencies, appointments and whatever else comes up.

Beginning with the third absence, each additional missed class meeting will lower your final course grade by one half-letter grade. Religious observances and approved accommodations are handled as described under University Policies.

## 7. Generative AI Policy

**Using AI in this course.** You'll learn to work with AI coding agents, and to judge when they help. Whether to use one is your call, task by task.

**Until the checkpoint on Thursday, Feb 4,** write your own code so you learn how the system works. AI is fine for explaining concepts and errors.

**After that,** whatever you use:

- Understand what you submit, and be able to explain it
- Review and test it before you commit
- Say in your pull request what AI helped with ("none" is fine)
- Keep client data, passwords and personal information out of AI tools the course hasn't approved

You are not required to use AI to develop software in this course. Everyone is expected to understand agentic development workflows, but you may choose how you implement your own work. All students will be held to the same learning objectives and grading criteria. You don't need to explain your choice, and you can change your mind any time.

No one is required to pay for a tool. We'll talk about the ethics of these tools in class, and you don't need to agree with anyone.

Along the way, we'll spend a few minutes on AI in each sprint retrospective, and you'll write a short reflection (about a page) at the end of the semester.

## 8. University Policies & Resources

### Office of Accessibility & Academic Accommodations
UNC Asheville is committed to providing accessible learning environments and equal opportunity to individuals with disabilities in accordance with the <a href="https://www.ada.gov/" target="_blank">Americans with Disabilities Act (ADA)</a> and <a href="https://www.ed.gov/laws-and-policy/individuals-disabilities/section-504" target="_blank">Section 504 of the Rehabilitation Act</a>.

If you are a student experiencing barriers to access or full participation in this course on the basis of a disability, contact the Office of Accessibility (OA) to apply for reasonable accommodations and discuss available resources. You may contact the OA at academicaccess@unca.edu or 828-251-6292 or visit Zageir Hall Room 120.

To discuss approved academic accommodations, please contact me as early in the semester as possible and provide your letter of accommodation (LOA) from the <a href="https://new.unca.edu/iia/accessibility/" target="_blank">OA</a>. I want to ensure that we have adequate time and a confidential setting to discuss and arrange your approved accommodations. Accommodations are not retroactive and will be implemented when the LOA is discussed. 


### Promoting Gender Equity, Responding to Sexual Misconduct
UNC Asheville is dedicated to cultivating and maintaining a safe, respectful, and supportive environment, free from harassment and discrimination. We strive to ensure that all have equal access to the educational and employment opportunities the University provides. If you or someone you know has been affected by sex-based harassment or sexual misconduct, including sexual assault, dating or domestic violence, or stalking, please know that help and support are available. UNC Asheville strongly encourages all members of the community to take action, seek support, and report incidents of sexual harassment to the Office for Institutional Integrity & Access (OIIA). You may contact the OIIA or Heather Lindkvist, Assistant Vice Chancellor and Title IX Coordinator, directly at 828.232.5658 or via titleix@unca.edu or learn more by visiting the <a href="https://new.unca.edu/iia/title-ix/" target="_blank">Title IX website</a>.

As a faculty member, I am a “responsible employee” and private resource. This means that if you share any information or discuss an incident with me regarding sexual or gender-based harassment, I must disclose this information to the Title IX Coordinator. Our goal is to ensure you are aware of the range of options available to you and have access to the resources you may need. 

If you wish to speak with a confidential resource, contact <a href="https://new.unca.edu/hcc/" target="_blank">University Health and Counseling Services</a> at 828.251.6520. Off-campus confidential resources include <a href="https://www.ourvoicenc.org/" target="_blank">Our Voice</a> (24-Hour Hotline at 828.255.7576) and <a href="https://helpmateonline.org/" target="_blank">Helpmate</a> (24-Hour Hotline at 828.254.0516).


### Protection from Harassment and Discrimination
Maintaining  welcoming, respectful, and equitable living, learning, and working environments is a shared responsibility at UNC Asheville. All community members are expected to engage respectfully, foster free expression, recognize diverse viewpoints, and protect against harm. Discrimination, discriminatory harassment, and retaliation are prohibited in all educational programs and employment opportunities.
 
The Office for Institutional Integrity and Access (OIIA) advances these efforts and provides support to any community member who seeks assistance regarding unlawful discrimination, barriers to access, or unwelcome conduct. Individuals may contact the OIIA to report an allegation of discrimination or discriminatory harassment based on their actual or perceived status, including age, race, color, national origin, religion (including belief or non-belief), disability, sex, gender identity, sexual orientation, pregnancy or related conditions, veteran status, genetic information, or other legally protected status.
 
For guidance or to report concerns, contact Heather Lindkvist, Assistant Vice Chancellor, directly at 828.232.5658 or at hlindkvi@unca.edu or in Highsmith 116. Learn more by visiting the <a href="https://new.unca.edu/iia/" target="_blank">OIIA website</a>.

### Religious Accommodations
UNC Asheville accords students, on an individual basis, the opportunity to observe their traditional religious holy days. Students desiring to observe a religious holy day of special importance must notify me directly (suggested time frames: two weeks of the start of the semester or at least seven business days in advance of the scheduled observance). The request should be made in writing and should state (1) the specific accommodation being requested, (2) the religious practice or belief the student holds, (3) how the requested accommodation enables the student to participate in their religious practice or belief, and (4) the date(s) and/or frequency of the requested accommodation. We will then meet to discuss what reasonable accommodation will be implemented, such as options for missed discussions, exams, or other assignments. You are entitled to make up assignments without penalty due to an excused absence for a religious observance. Students may request a minimum of two excused absences per academic year for religious observances. The Office for Institutional Integrity & Access is available as a resource if students or faculty have questions about this process.

### Academic Alerts
Faculty at UNC Asheville have access to an Academic Alert system. The purpose of this system is to support communication with students about their progress in courses, especially if there are concerns (e.g., academic difficulty, attendance problems). Professors use the Alert system because they are invested in their students’ success. Entering an academic alert is a great way to supplement open conversations between instructors and students about how students can improve their academic performance. 

Alerts should not replace your direct outreach to and communication with the student. They are intended to serve as a way to document your concern and outreach and/or activate the larger support system for the student as needed. Hence, an alert should only be entered after the instructors have reached out to the student directly.

When a faculty member submits an alert that expresses a concern, the student receives outreach from their academic advisor or the team in the Office of Academic Advising. Students are no longer receiving automated notification emails when an alert is submitted. It is in the student's best interest to address the alert quickly, as students who do so are more likely to earn credit for the course. Questions about the Academic Alert system can be directed to Anne Marie Roberts (amrober1@unca.edu) in the <a href="https://www.unca.edu/academics/academic-success/" target="_blank">Academic Success Center</a>.

### Academic Honesty
The university’s policy on academic honesty states:

> “As a community of scholars dedicated to learning and the pursuit of knowledge UNC Asheville relies on the honesty and academic integrity of all the members of its community. Any act of plagiarism or cheating is academic dishonesty. A person who knowingly assists another in cheating is likewise guilty of cheating. According to the instructors' view of the gravity of the offense, a student may be punished by a failing grade or a grade of zero for the assignment or test, or a failing grade in the course. If it seems warranted, the instructors may also recommend to the Provost dismissal or other serious university sanction.” 

We expect that you will exercise integrity in all coursework. Please email the instructors or attend office hours if you have additional questions or need clarification on any point. 