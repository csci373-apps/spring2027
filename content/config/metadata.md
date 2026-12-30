---
# Course details used across the site: the Quick links card (Assignments page)
# and the "at a glance" cards + header of the Syllabus. The course name comes
# from course.json. Only this front matter is read; the text below it is notes.

instructor:
  name: "Dr. Sarah Van Wart"
  email: "svanwart@unca.edu"

credits: 3

meetings:
  days: "Tu/Th"
  time: "9:55–11:35 a.m."
  location: "KAR 244"

# Example terms shown in the Resources search box ("Try “X” or “Y”").
# Use terms that appear in resource titles. Remove to show a plain "Search resources" placeholder.
resource_search_hints:
  - "FastAPI"
  - "Git"

canvas_url: "https://unca.instructure.com/courses/34871/assignments"

office_hours:
  days: "Tu & Th"
  time: "2:00–3:00 p.m."
  location: "Rhoades-Robinson 220"
  note: "or by appointment"

# Links that are not content pages. Shown before pages flagged with quick_link: 1.
links:
  - title: "Course resources"
    url: "/resources"
---

## Adding a page to Quick links

Add `quick_link: 1` to the front matter of any page in `content/assignments`, `content/activities`, `content/resources`, or a top-level page such as `content/syllabus.md`. Draft pages (`draft: 1`) are skipped.

Optional fields on that page:

- `quick_link_title`: a shorter label for the card. Defaults to the page `title`.
- `quick_link_order`: a number. Lower numbers come first; pages without one are sorted by label after the numbered ones.

`resource_search_hints` sets the example terms in the Resources search box (first two are shown).

To remove a field from the card, delete it here (for example, delete `office_hours` to hide the office hours box).
