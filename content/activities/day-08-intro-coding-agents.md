---
title: "Agenda: How We'll Use AI: Practice and Ethics"
start_date: "2027-02-02"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Understand how coding agents are changing software engineering work
- Evaluate the benefits, risks, and trade-offs of different ways of using AI
- Argue an ethical position, separately from whether AI works well
- Check an explanation of the code against the code itself

## Agenda

1. AI in this course, including ethics (50 min)
1. Agent setup (15 min)
1. Try it: check an explanation of the login code (35 min)

## AI in This Course

## How is software engineering changing?

Software engineering has always involved more than writing code. It involves understanding a problem, deciding what to build, designing a system, implementing it, and ensuring that it works reliably over time.

What is changing is how much of the implementation can be delegated. Earlier AI coding tools primarily helped developers complete lines of code or answer questions. A **coding agent** can work on a larger task: inspect a repository, propose an implementation, modify multiple files, run commands and tests, and attempt to fix problems it encounters.

This is not just a different way to write code. It changes the kinds of decisions developers make and where they spend their time.

| Software Engineering Activity | How a coding agent can help |
| :-- | :-- |
| Understand the problem | Summarize existing code and requirements, and raise questions about what is unclear |
| Design the solution | Propose options for architecture and interfaces, and compare their tradeoffs |
| Implement the feature | Write and edit code across files, following the conventions you give it |
| Verify correctness | Draft tests, run them, and investigate failures |
| Maintain the system | Explain unfamiliar code, suggest refactoring, and update documentation |

You still decide what to build, judge what the agent proposes, and check the results.

These responsibilities are not new, but they become particularly important when a developer can generate large amounts of code without writing it line by line. The ability to generate code is not the same as the ability to deliver reliable software.

**What does the evidence say?** In the [2026 Stack Overflow Developer Survey](https://survey.stackoverflow.co/2026/ai/data/ai-select), 83% of respondents answering the workplace AI question reported using at least one AI tool, and approximately 66% reported using coding assistants or coding agents. That does not mean everyone delegates entire features to agents, or that doing so is always effective. Adoption varies across people, teams, and types of work.

## Demo

We'll use a coding agent to implement a small feature in the starter app, such as adding an optional filter to an existing list endpoint.

Compare these two approaches to instructing an agent:

- "Add filtering to this endpoint."
- "Inspect the existing endpoint and propose a plan before editing. Add an optional filter without changing the response format or existing behavior when the filter is omitted. Follow the repository's existing conventions. Add tests for both filtered and unfiltered requests. Do not introduce new dependencies. Show me the diff and test results."

<!-- .info -->
> **Discuss:** What knowledge and judgment did the developer need to exercise in the second approach? What would you still need to check yourself before accepting the changes? Would we be able to make those judgments without understanding the underlying code?

## What are the trade-offs?

The ability to delegate software development tasks creates both opportunities and risks. Whether using AI is beneficial depends on the task, the tools, the developer's experience, and the consequences of getting something wrong.

With a partner, pick two of the following. Identify a potential benefit, a potential harm, and the conditions under which you would or would not use AI.

- **Learning:** When can AI help you learn, and when does it prevent you from developing skills you will need later?
- **Reliability:** What could make AI-generated code more or less reliable? Who is accountable when it fails?
- **Privacy:** What information should never be shared with an AI tool? How might that limit which tasks can be delegated?

## Is it ethical?

Whether AI is **effective** and whether using it is **ethically acceptable** are different questions. You can recognize what it is capable of and still object to using it.

| Issue | Argument for use | Argument against use |
| :-- | :-- | :-- |
| Labor | Reduces repetitive work and expands what individuals can accomplish. | Threatens employment and opportunities for developing expertise. |
| Intellectual property | Builds on collective programming knowledge. | Commercializes others' creative labor without meaningful consent or compensation. |
| Environment | May reduce the resources needed to accomplish certain tasks. | Consumes energy and water, often for tasks humans could perform themselves. |
| Accessibility | Lowers barriers to developing software. | Creates dependencies on expensive proprietary services. |
| Learning | Provides personalized explanations and immediate feedback. | Encourages cognitive offloading and undermines skill development. |
| Power | Enables smaller teams to build sophisticated software. | Concentrates power among companies controlling AI infrastructure. |

<!-- .info -->
> **Discuss:**
> - Which objections could be addressed through better tools, policies, or engineering practices?
> - Which objections are more fundamental?
> - Does widespread professional adoption create an obligation to learn these tools?
> - Can someone participate meaningfully in the software industry while choosing not to use AI?

Using AI responsibly does not necessarily resolve ethical objections to how AI systems are produced and who owns them.

## What does responsible delegation look like?

With a partner, choose one or two scenarios. Discuss what you would do and why.

1. **Productivity vs. learning:** You could implement a feature yourself in four hours or delegate it to an agent and finish in 20 minutes. How should you decide which approach to take?
1. **Team productivity:** A teammate using an agent produces code much faster than everyone else. However, reviewing and integrating their changes takes substantial time. Has the team become more productive?
1. **Engineering judgment:** An agent proposes an architectural change that appears to simplify the system but departs from the team's existing design. How would you evaluate its recommendation?
1. **Verification:** An agent implements a feature and writes comprehensive tests that all pass. What additional evidence, if any, would you need to trust the implementation?
1. **Collective ownership:** Some team members understand how the system works, while others rely heavily on agents to navigate and modify it. What risks does this create for the team?

For each scenario, consider:

- What are the competing priorities?
- Who benefits, and who takes on additional work or risk?
- What practices or team agreements might help address the tension?

These questions shift the focus from individual AI use to software engineering as a collaborative, professional practice.

**Regardless of how the code was produced, you are responsible for the work you submit.**

- Understand your changes and be able to explain how they fit into the system.
- Inspect the changes, run relevant automated tests, and manually verify the behavior before committing.
- Keep changes focused and consistent with the team's design and engineering conventions.
- Describe in your pull request what AI helped with ("none" is fine), what you verified, and any limitations or unresolved concerns.
- Do not share client data, passwords, secrets, or personal information with AI tools the course has not approved.

## Agent Setup (Optional)

You are not required to use AI to develop software in this course. Everyone is expected to understand agentic development workflows, but you may choose how you implement your own work. All students will be held to the same learning objectives and grading criteria.

You do not need to announce your general preference or explain your reasons, and you can change your mind at any time. As with everyone else, document any actual AI assistance on individual pull requests.

See the [AI policy](/syllabus).

Everyone will be given a 2-month seat on the ITP team for Claude Code (normally $25/month), so you can get a sense of what it's like.

Even if you have ethical reservations about AI, I encourage you to experiment with coding agents. Firsthand experience can help you articulate more informed critiques and identify alternatives. For example, configuring locally hosted, open-weight models for your team could reduce dependence on proprietary services, protect sensitive data, and provide greater control over costs and infrastructure. Understanding a technology can help you challenge not only whether it is used, but also how it is designed, deployed, and governed.

<!-- .info -->
> **To set up an agent:**
> 1. Follow the [Claude Code quickstart](https://code.claude.com/docs/en/quickstart).
> 1. Sign in with your seat on the ITP team.
> 1. Open it in your team's copy of the starter app.
> 1. Start with a read-only request: "Inspect this repository without modifying files. Explain the major components, how they communicate, and how I would run the tests. Refer to the relevant files in your explanation."
> 1. Compare the agent's explanation with your own understanding of the system. What did it get right, what did it miss, and what would you need to verify?

## Try It: Can You Trust the Explanation?

We've argued about what agents can do and what you still need to check. Now test that on the starter app. With a partner, pick one question:

- How does the app remember that you are logged in?
- How does it keep you out of pages you aren't allowed to see?

**Ask.** Have your agent answer it, naming the files and lines it relied on. If you'd rather not use an agent, trace the answer through the code yourself, and compare with a partner who did.

**Check.** Open `ui/src/contexts/AuthContext.tsx` and `ui/src/components/auth/ProtectedRoute.tsx`, and test each claim against the code.

<!-- .info -->
> **Discuss:**
> - What was right, wrong or missing? How did you find out?
> - What would you have believed if you hadn't opened the files?
> - What did you need to know already in order to check the answer?

## Study for Thursday's Checkpoint

On Thursday you'll complete an individual [system design checkpoint](/activities/day-09-design-checkpoint), on paper and without AI. It asks you to show how the pieces of an app fit together, so take some time to study before class.

You should be able to:

- Trace a request from a screen, through a route, to the database and back
- Design tables and the relationships between them
- Choose endpoints, say who may call each one, and handle errors with the right status codes
- Break a screen into components, including its loading, error and empty states
- Write tests that describe how a feature should behave

A good way to practice: pick a feature the starter app doesn't have, sketch it on paper, and explain your design to a teammate. Afterward, compare it with how a similar feature works in the code.

## Optional Further Reading

- **[2026 Stack Overflow Developer Survey: AI](https://survey.stackoverflow.co/2026/ai/data)** – Survey results showing how technologists report using AI at work. Useful for distinguishing broad AI adoption from particular patterns of agent use.
- **[Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089)** – Becker et al. (2025). In this study, AI access increased the time developers took to finish tasks in familiar repositories. Read alongside the [February 2026 follow-up](https://metr.org/blog/2026-02-24-uplift-update/), which explains why the researchers cannot confidently quantify productivity gains with newer tools. Together, they illustrate the difficulty of measuring AI's impact in a rapidly changing environment.
