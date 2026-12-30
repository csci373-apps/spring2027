---
title: "Agenda: Usability and Low-Fi Prototyping"
start_date: "2027-02-25"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Understand human-centered design principles
- Run a heuristic evaluation
- Check contrast, keyboard use, screen readers and touch targets
- Critique an existing UI from a user's perspective
- Create low-fidelity prototypes (paper or digital)
- Identify mismatches between current behavior and user goals
- Reflect on which user needs aren't being met

## Agenda (100 minutes)

1. Human-centered design and core principles (10 min)
1. Usability heuristics and accessibility (15 min)
1. UI critique and heuristic evaluation (30 min)
1. Low-fi prototype (35 min)
1. Share and choose revisions (10 min)

## What is Human-Centered Design? (5 minutes)

**Instructor explains:**
- **HCD:** Design that focuses on users' needs, goals, and context
- **Not just:** Making it look pretty
- **But:** Making it work well for the people who use it
- **Key question:** "What do users need? What are they trying to accomplish?"

**Key Point:** "Good design solves real problems for real people."

## Core HCD Principles (10 minutes)

**Instructor explains key principles:**

1. **Understand Users:**
   - Who are your users?
   - What are they trying to do?
   - What are their goals?
   - What context are they in? (mobile? desktop? stressed? relaxed?)

2. **Usability:**
   - **Learnable:** Can users figure it out?
   - **Efficient:** Can users do tasks quickly?
   - **Memorable:** Can users remember how to use it?
   - **Error-tolerant:** Do errors happen? Can users recover?
   - **Satisfying:** Do users enjoy using it?

3. **Accessibility:**
   - Can everyone use it? (different abilities, devices, contexts)
   - Is it inclusive?

4. **Iterative Design:**
   - Design → Test → Learn → Redesign
   - Don't get it right the first time
   - Learn from users

**Show examples from codebase:**
- "What user goal does this feature support?"
- "Is this easy to use? Why or why not?"
- "What could be improved?"

**Key Point:** "HCD is about empathy - understanding users' perspectives."

## Usability Heuristics (5 minutes)

**Instructor introduces Nielsen's 10 Usability Heuristics:**

1. **Visibility of system status** - Users should know what's happening
2. **Match between system and real world** - Use familiar language/concepts
3. **User control and freedom** - Easy to undo/escape
4. **Consistency and standards** - Follow conventions
5. **Error prevention** - Prevent errors before they happen
6. **Recognition rather than recall** - Show options, don't make users remember
7. **Flexibility and efficiency** - Support both novices and experts
8. **Aesthetic and minimalist design** - Don't clutter
9. **Help users recognize, diagnose, and recover from errors** - Clear error messages
10. **Help and documentation** - Should be unnecessary, but available

**Quick examples:**
- "Loading spinner" → Visibility of system status
- "Back button" → User control and freedom
- "Consistent navigation" → Consistency and standards

**Key Point:** "These heuristics help us identify usability issues."

**Transition:** "Now let's critique our existing UI..."


## Accessibility

Check any screen for:

- **Contrast:** can you read the text? Try the [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/)
- **Keyboard use:** can you do the task without a mouse?
- **Screen readers:** do buttons, images and fields have meaningful labels?
- **Touch targets:** are controls large enough to tap?

##  UI Critique Activity (30 minutes)

#### Setup (5 minutes)

**Instructor provides:**
- **Target flows to critique:**
  - Login flow (web and mobile)
  - Creating a group (web and mobile)
  - Viewing course details (web and mobile)
  - Or another flow teams have built

- **Critique framework:**
  - What user goal is this trying to support?
  - Is it easy to use? Why or why not?
  - What usability heuristics apply?
  - What's confusing? What's clear?
  - What could be improved?

#### Team Critique Activity (20 minutes)

**Instructions:**
1. **Work in teams**
2. **Choose one flow** to critique (web or mobile, or both)
3. **Use the critique framework:**
   - Walk through the flow as a user
   - Identify usability issues
   - Apply usability heuristics
   - Document findings

**Template:**

```markdown
## UI Critique: [Flow Name]

### User Goal
- What is the user trying to accomplish?

### Walkthrough
1. Step 1: [What happens?]
2. Step 2: [What happens?]
3. ...

### Usability Issues
- **Issue 1:** [Description]
  - **Heuristic violated:** [Which one?]
  - **Impact:** [How does this affect users?]
  - **Suggestion:** [How could this be improved?]

- **Issue 2:** [Description]
  - ...
```

**Instructor circulates:**
- Help teams think through user perspective
- Guide them to identify specific issues
- Ensure they consider usability heuristics

#### Share Findings (5 minutes)

**Ask 2-3 teams to share:**
- One usability issue they found
- Which heuristic it violates
- How it could be improved

**Common issues to discuss:**
- "I don't know what's happening" → Visibility of system status
- "I'm not sure what this button does" → Recognition rather than recall
- "I can't undo this" → User control and freedom
- "This is confusing" → Match between system and real world

**Key Point:** "Critique helps us see our UI from users' perspectives."

**Transition:** "Now let's create prototypes to address these issues..."


## Low-Fi Prototyping Studio (15 minutes)

#### What is Low-Fi Prototyping? (3 minutes)

**Instructor explains:**
- **Low-fi prototype:** Simple, quick sketch of a UI
- **Purpose:** Test ideas before building
- **Materials:** Paper, pen, or digital tool (Figma, etc.)
- **Key:** Don't spend time on details - focus on flow and structure

**Show examples:**
- Paper sketches
- Digital wireframes
- "Boxes and arrows" style

**Key Point:** "Low-fi prototypes are fast and cheap. They help us test ideas quickly."

#### Prototyping Activity (10 minutes)

**Instructions:**
1. **Pick one usability issue** from your critique
2. **Create a low-fi prototype** that addresses it:
   - Sketch the improved flow
   - Focus on structure, not details
   - Show key screens and interactions
   - Use paper or digital tool

**Template:**

```markdown
## Low-Fi Prototype: [Improvement Name]

### Problem
- [What usability issue does this address?]

### Solution
- [How does the prototype solve it?]

### Screens
1. [Screen 1 sketch/description]
2. [Screen 2 sketch/description]
3. ...

### Interactions
- [How does user navigate?]
- [What happens when user clicks/taps?]
```

**Instructor circulates:**
- Help teams create prototypes
- Ensure they focus on solving the usability issue
- Guide them to think about user flow

#### Share Prototypes (2 minutes)

**Ask 1-2 teams to share:**
- The problem they're solving
- Their prototype solution
- How it improves usability

**Key Point:** "Prototypes help us test ideas before building. We'll refine these next class."

## Q&A & Wrap-up (10 minutes)

#### Questions (7 minutes)
- Open floor for questions
- Address common confusions:
  - "HCD vs just making it pretty?" → Focus on user needs, not aesthetics
  - "How do I know what users need?" → Observe, ask, test
  - "What if I can't test with real users?" → Use heuristics, critique, think from user perspective

## Materials Needed

- Codebase open and navigable (web and mobile)
- Paper and pens (for paper prototyping)
- Figma or similar tool (for digital prototyping, optional)
- Usability heuristics reference (handout or digital)
- Critique framework template (handout or digital)


## Instructor Notes

### Common Confusions

**"HCD is just making it look good"**
- HCD is about usability and user needs, not aesthetics
- Focus on function first, then form
- Good design solves problems

**"I don't know what users need"**
- Start with your own experience using the app
- Apply usability heuristics
- Think about common user goals
- Test with teammates

**"Prototyping takes too long"**
- Low-fi prototypes should be quick (10-15 minutes)
- Focus on flow, not details
- Don't perfect it - test the idea

### Time Management

- **If running short:** Focus on critique, skip some prototyping
- **If running long:** Move prototyping to homework, focus on critique

### Differentiation

- **For advanced students:** Have them critique multiple flows, create more detailed prototypes
- **For struggling students:** Provide simpler critique framework, focus on one flow


## Student Deliverables

- UI critique completed (can be part of HW6)
- Low-fi prototype created (can be part of HW6)
- Reflection on HW5 (mobile development experience)


## Next Steps

### Before Tuesday

Read the visual design resource.

### Tuesday

Visual design: type, color, spacing and hierarchy

### Homework

HW5 due Monday (Mar 1) at 11:59PM. HW6 is assigned Thursday (Mar 4).

## Readings and references

- [NN/g: How to conduct a heuristic evaluation](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/)
- [W3C: How to meet WCAG (quick reference)](https://www.w3.org/WAI/WCAG22/quickref/)
- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/)
