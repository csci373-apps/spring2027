---
title: "Agenda: Designing Data Models and APIs"
start_date: "2027-01-26"
type: "activity"
draft: 1
heading_max_level: 3
ordering: 0
agenda: 1
---

## Goals

- Design database models and relationships, and explain the tradeoffs
- Create a domain model, endpoints and a test plan before coding
- Understand how models, schemas and routes work together
- Apply design principles (cohesion, coupling, DRY and size) to refactor safely

## Agenda (100 minutes)

1. What is domain modeling? (10 min)
1. Types of relationships (10 min)
1. Design activity: course module system (20 min)
1. Planning your implementation (5 min)
1. What makes code good? (20 min)
1. Start the refactoring exercise in pairs (30 min)
1. Review and questions (5 min)

## What is Domain Modeling? (10 minutes)

**Domain modeling** is designing your database structure before you write code. It's about understanding:
- What **entities** (things) you need to store
- How those entities **relate** to each other
- What **fields** each entity needs

### Why Model First?

- Catch design issues early
- Everyone understands the structure
- Know what you're building
- Fix design problems before they're in code

### Example from the Codebase

Let's look at a real example from the codebase: `User` and `Group`:

- A `User` can belong to many Groups (e.g., Alice is in "Team Alpha" and "Study Group")
- A `Group` can have many Users (e.g., "Team Alpha" has Alice, Bob, and Charlie)

This is a **many-to-many** relationship because:
- One user → many groups
- One group → many users

**How it's represented in the database:**

The database has three tables:

```bash
┌─────────────┐
│   users     │
├─────────────┤
│ id (PK)     │
│ username    │
│ email       │
│ ...         │
└─────────────┘
       │
       │ (referenced by)
       │
┌─────────────┐
│ user_groups │
├─────────────┤
│ id (PK)     │
│ user_id (FK)│──┐
│ group_id(FK)│──┼──┐
│ role        │  │  │
│ joined_at   │  │  │
└─────────────┘  │  │
                 │  │
                 │  │ (referenced by)
                 │  │
┌─────────────┐  │  │
│   groups    │  │  │
├─────────────┤  │  │
│ id (PK)     │◄─┘  │
│ name        │     │
│ description │     │
│ created_by  │     │
│ ...         │     │
└─────────────┘     │
                    │
                    └── (user_id references users.id)
```

**Key Point:** When you have a many-to-many relationship, you need an association table to connect the two entities. The association table stores the foreign keys to both entities. In the example above, the `user_groups` association table is what makes the many-to-many relationship work. It stores pairs of `(user_id, group_id)` to track which users belong to which groups.


## Types of Relationships (10 minutes)

### One-to-Many (1:N)

**Example:** One User creates many Groups

```python
class Group(Base):
    created_by = Column(Integer, ForeignKey("users.id"))
    creator = relationship("User", backref="created_groups")
```

- Foreign key goes in the "many" table (Group has `created_by`)
- One user can create many groups
- Each group belongs to one user

### Many-to-Many (N:M)

**Example:** Users belong to many Groups, Groups have many Users

```python
class UserGroup(Base):
    user_id = Column(Integer, ForeignKey("users.id"))
    group_id = Column(Integer, ForeignKey("groups.id"))
    role = Column(String(20))  # Extra info about the relationship
```

- Need an **association table** (UserGroup) to connect them
- Association table has foreign keys to both entities
- Can add extra fields (like `role`) to the association table

### One-to-One (1:1)

**Example:** One User has one Profile

```python
class Profile(Base):
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    user = relationship("User", back_uselist=False)
```

- Foreign key in one table with `unique=True`
- Less common than other relationship types

**Key Point:** Choose the relationship type based on your needs. Ask: "Can one X have many Y? Can one Y have many X?"

## Design Activity: Course Module System (20 minutes)

### First: Read the Context

Before discussing, read [HW3](/assignments/hw03), the "Domain Model Design" section (specifically the yellow block). This will give you the context about the Course-Module system you'll be designing.

**Take 2 minutes to read it now.**

### Quick Discussion

**With your team, discuss these key questions about the Course-Module system:**

1. **Module reuse:** If a Module can belong to multiple Courses, what relationship type do you need? (Hint: think about the User-Group example we just saw)

2. **Module ordering:** How would support Module ordering if modules can belong to more than one course and potentially be in a different order for each course?

3. **Creating / assigning Posts**: How are posts created and associated with modules? Do you need different models for different post types?

3. **Progress tracking:** How would you track which Posts a user has completed? (Separate model? Fields on Post?)

Take 5 minutes to discuss / sketch out ideas, then we'll share ideas as a class.


### For Your Homework

**You'll do the full domain model design for HW3.** See **"Deliverable: Model drawing + design document" in HW3** for the complete requirements. Today's discussion should help you think through the key decisions you'll need to make.

## Planning Your Implementation (5 minutes)

### What You'll Build for HW3

For HW3, you'll implement **Module CRUD endpoints**:
- Create, read, update, delete modules
- You won't implement Posts or Progress yet, but your design should anticipate them

### Implementation Order

1. **Model first** - Define the database structure
2. **Schema second** - Define the API contract (input/output)
3. **Route third** - Implement the business logic
4. **Tests throughout** - Test as you go

### What to Plan For

Even though you're only implementing Module CRUD, your model should:
- Support modules belonging to multiple courses (many-to-many)
- Support ordered posts within modules (ordering field)
- Not block future progress tracking

**Key Point:** Design for the future, implement incrementally.

## What Makes Code "Good"?

Good code is code that's easy to understand and easy to change. Good code is clear, has good test coverage, is maintainable, and works.

There are principles that help us write good code. These principles are guidelines, not rules. They help us make decisions when coding. Today, we'll learn four key principles, then use them in the refactoring exercise.

**Assigned Reading:** See [Clean Code Best Practices](/resources/howto-05-clean-code) for a comprehensive reference guide.


## Cohesion

Cohesion is how well the parts of a module/class/function work together.

- **Low cohesion:** Parts of the class do unrelated things
- **High cohesion:** All parts work toward one goal

## Low cohesion example

```python
# Low cohesion: Does too many things
class UserService:
    def create_user(self, username, email, password):
        # Create user logic
        pass
    
    def send_email(self, to, subject, body):
        # Email logic (unrelated to user creation)
        pass
    
    def calculate_statistics(self):
        # Statistics logic (unrelated to user creation)
        pass
```

## High cohesion example

```python
# High cohesion: Does one thing well
class UserService:
    def create_user(self, username, email, password):
        # Create user logic
        pass
    
    def update_user(self, user_id, data):
        # Update user logic
        pass
    
    def delete_user(self, user_id):
        # Delete user logic
        pass
```

> **Takeaway:** High cohesion means each class/function has **one clear responsibility**.

## Coupling

**Coupling** is how much one module depends on another.
- **Low coupling:** Modules are independent (Good)
- **High coupling:** Modules are tightly connected


## High coupling

```python
# High coupling: Directly depends on database
class UserService:
    def get_user(self, user_id):
        db = get_db()
        return db.query(User).filter(User.id == user_id).first()
```

## Low coupling

```python
# Low coupling: Depends on abstraction
class UserService:
    def __init__(self, user_repository):
        self.user_repository = user_repository
    
    def get_user(self, user_id):
        return self.user_repository.find_by_id(user_id)
```

> **Takeaway:** Low coupling means changes in one module don't break others.

## DRY (Don't Repeat Yourself)

**DRY** stands for "Don't Repeat Yourself."
- **Why:** Repeated code is hard to maintain
- **When:** Extract common code into functions/classes

## Not Dry

```python
# Not DRY: Repeated code
def create_group(name, description):
    # Validation logic
    if not name or len(name) > 100:
        raise ValueError("Invalid name")
    if description and len(description) > 1000:
        raise ValueError("Invalid description")
    # Create logic
    group = Group(name=name, description=description)
    db.add(group)
    db.commit()
    return group

def create_course(title, description):
    # Validation logic (repeated!)
    if not title or len(title) > 200:
        raise ValueError("Invalid title")
    if description and len(description) > 1000:
        raise ValueError("Invalid description")
    # Create logic
    course = Course(title=title, description=description)
    db.add(course)
    db.commit()
    return course
```

## Dry
Adding a helper function to handle validation consistently:

```python
# DRY: Extract common code
def validate_text_field(value, field_name, max_length):
    if not value or len(value) > max_length:
        raise ValueError(f"Invalid {field_name}")

def create_group(name, description):
    validate_text_field(name, "name", 100)
    validate_text_field(description, "description", 1000)
    group = Group(name=name, description=description)
    db.add(group)
    db.commit()
    return group

def create_course(title, description):
    validate_text_field(title, "title", 200)
    validate_text_field(description, "description", 1000)
    # Create logic
    course = Course(title=title, description=description)
    db.add(course)
    db.commit()
    return course
```

> **Takeaway:** DRY means extract common code, but don't over-abstract.

## Size

**Size** refers to how long functions/classes are.
- **Small is better:** Easier to understand, test, and maintain
- **Rule of thumb:** Functions < 20 lines, classes < 200 lines

## Too Long

```python
# Too long: Hard to understand
def process_user_registration(username, email, password, profile_data):
    # 50 lines of validation
    # 30 lines of database operations
    # 20 lines of email sending
    # 15 lines of logging
    # Total: 115 lines!

```

## Better

```python
# Better: Break into smaller functions
def validate_registration_data(username, email, password):
    # 10 lines
    pass

def create_user_account(username, email, password):
    # 15 lines
    pass

def send_welcome_email(email):
    # 10 lines
    pass

def process_user_registration(username, email, password, profile_data):
    validate_registration_data(username, email, password)
    user = create_user_account(username, email, password)
    send_welcome_email(email)
    return user
```

> **Takeaway:** Small functions are easier to understand, test, and maintain.

## Other Considerations

- **Magic Numbers:** Hard-coded values with unclear meaning (extract to named constants)
- **Unclear Names:** Variables/functions that don't clearly describe what they do
- **Deep Nesting:** Multiple levels of if/for/while statements (use early returns or extract functions)
- **Excessive Comments:** Comments explaining *what* code does (code should be self-explanatory; comments should explain *why*)
- **Too Many Function Arguments:** Functions with many parameters (consider using objects/structs)
- **Global Variables:** Using global state instead of passing data as arguments (makes code harder to test)
- **Side Effects:** Functions that modify state outside their scope (mutate globals, modify inputs, change database) - prefer pure functions when possible

See [Clean Code Best Practices](/resources/howto-05-clean-code) for a comprehensive reference guide.


> ## Summary
> 
> - **Cohesion:** One responsibility per class/function
> - **Coupling:** Minimize dependencies
> - **DRY:** Don't repeat code
> - **Size:** Keep functions and classes small
> 
> **These principles help us write maintainable code.**

## Activity: Start the Refactoring Exercise (30 minutes)

Work with your partner on the exercise linked from [HW2](/assignments/hw02).

<!-- .info -->
> **Instructions:**
> 1. Run the tests first, so you know they pass before you change anything
> 2. One person types while the other reviews, then switch
> 3. Name the problem (cohesion, coupling, DRY or size) before you fix it
> 4. Make one small change at a time and run the tests again

## Review & Questions (5 minutes)

### Common Questions

**"When do I use One-to-Many vs Many-to-Many?"**

Ask yourself two questions:
1. Can one X belong to many Y? (e.g., Can one Module belong to many Courses?)
2. Can one Y have many X? (e.g., Can one Course have many Modules?)

**If both are "yes"** → Use **Many-to-Many** (need an association table)
- Example: Module can be in multiple Courses, and Course can have multiple Modules

**If only one is "yes"** → Use **One-to-Many** (foreign key in the "many" table)
- Example: Post belongs to one Module, but Module can have many Posts

**"What goes in an association table?"**
- Foreign keys to both entities (required)
- Metadata about the relationship (optional but common)
- Example: CourseModule might have `ordering` (which order this module appears in the course)

**"Do I need to test the model?"**
- Usually not - SQLAlchemy handles model behavior
- Test the API endpoints that use the model
- Test that relationships work (e.g., can you query `course.modules`?)


## SQLAlchemy Query Practice (after class)
If you want some practice with querying, create a file called `sqa_practice.py` inside of your `backend` directory and paste in the code shown below. To run this code:

```bash
docker exec -it app_backend poetry run python sqa_practice.py
```

### Sample SQLAlchemy Code
```py
"""
SQLAlchemy Practice Script

This script provides examples and practice exercises for writing SQLAlchemy queries
for Courses, Users, and Groups.

To run this script:
    poetry run python tester.py

Or if you're in Docker:
    docker exec -it app_backend python tester.py
"""

import asyncio
from sqlalchemy import select, func, and_, or_
from sqlalchemy.orm import joinedload

from database import AsyncSessionLocal
from models import User, Course, Group, Role, UserGroup


async def practice_queries():
    """
    Main function to practice SQLAlchemy queries.
    Add your practice queries in the sections below.
    """
    async with AsyncSessionLocal() as session:
        print("=" * 60)
        print("SQLAlchemy Practice Script")
        print("=" * 60)
        print()

        # ============================================================
        # EXAMPLE QUERIES - Study these first!
        # ============================================================

        print("📚 EXAMPLE QUERIES")
        print("-" * 60)

        # Example 1: Get all users
        print("\n1. Get all users:")
        result = await session.execute(select(User))
        users = result.scalars().all()
        print(f"   Found {len(users)} users")
        for user in users[:3]:  # Show first 3
            print(f"   - {user.username} ({user.email})")

        # Example 2: Get a user by ID
        print("\n2. Get user by ID:")
        result = await session.execute(select(User).where(User.id == 1))
        user = result.scalar_one_or_none()
        if user:
            print(f"   Found: {user.username}")

        # Example 3: Get users with their role (using joinedload)
        print("\n3. Get users with role relationship loaded:")
        result = await session.execute(
            select(User).options(joinedload(User.role)).limit(3)
        )
        users = result.unique().scalars().all()
        for user in users:
            print(f"   - {user.username} (Role: {user.role.name})")

        # Example 4: Filter users by role
        print("\n4. Get all admin users:")
        result = await session.execute(
            select(User)
            .join(Role)
            .where(Role.name == "admin")
            .options(joinedload(User.role))
        )
        admins = result.unique().scalars().all()
        print(f"   Found {len(admins)} admin users")
        for admin in admins:
            print(f"   - {admin.username}")

        # Example 5: Get all courses
        print("\n5. Get all courses:")
        result = await session.execute(select(Course).order_by(Course.created_at))
        courses = result.scalars().all()
        print(f"   Found {len(courses)} courses")
        for course in courses[:3]:  # Show first 3
            print(f"   - {course.title}")

        # Example 6: Get all groups
        print("\n6. Get all groups:")
        result = await session.execute(select(Group))
        groups = result.scalars().all()
        print(f"   Found {len(groups)} groups")
        for group in groups[:3]:  # Show first 3
            print(f"   - {group.name}")

        # Example 7: Get groups with creator information
        print("\n7. Get groups with creator (using joinedload):")
        result = await session.execute(
            select(Group).options(joinedload(Group.creator)).limit(3)
        )
        groups = result.unique().scalars().all()
        for group in groups:
            creator = group.creator
            print(f"   - {group.name} (Created by: {creator.username if creator else 'Unknown'})")

        # Example 8: Count users by role
        print("\n8. Count users by role:")
        result = await session.execute(
            select(Role.name, func.count(User.id).label("user_count"))
            .join(User, Role.id == User.role_id)
            .group_by(Role.name)
        )
        role_counts = result.all()
        for role_name, count in role_counts:
            print(f"   - {role_name}: {count} users")

        # ============================================================
        # PRACTICE EXERCISES - Write your queries here!
        # ============================================================

        print("\n" + "=" * 60)
        print("🎯 PRACTICE EXERCISES")
        print("=" * 60)
        print("\nUncomment and complete the exercises below:\n")

        # Exercise 1: Get all active users
        # TODO: Write a query to get all users where is_active == True
        # Hint: Use select(User).where(User.is_active == True)
        print("Exercise 1: Get all active users")
        # result = await session.execute(select(User).where(...))
        # active_users = result.scalars().all()
        # print(f"   Found {len(active_users)} active users")

        # Exercise 2: Get a user by username
        # TODO: Write a query to get a user by username (e.g., "admin")
        # Hint: Use select(User).where(User.username == "admin")
        print("\nExercise 2: Get user by username")
        # result = await session.execute(select(User).where(...))
        # user = result.scalar_one_or_none()
        # if user:
        #     print(f"   Found: {user.username} ({user.email})")

        # Exercise 3: Get users with email containing "@test"
        # TODO: Write a query to find users whose email contains "@test"
        # Hint: Use User.email.contains("@test")
        print("\nExercise 3: Get users with email containing '@test'")
        # result = await session.execute(select(User).where(...))
        # test_users = result.scalars().all()
        # print(f"   Found {len(test_users)} users with '@test' in email")

        # Exercise 4: Get courses ordered by title
        # TODO: Write a query to get all courses ordered by title (alphabetically)
        # Hint: Use .order_by(Course.title)
        print("\nExercise 4: Get courses ordered by title")
        # result = await session.execute(select(Course).order_by(...))
        # courses = result.scalars().all()
        # for course in courses[:5]:
        #     print(f"   - {course.title}")

        # Exercise 5: Get groups created by a specific user
        # TODO: Write a query to get all groups created by user_id == 1
        # Hint: Use select(Group).where(Group.created_by == 1)
        print("\nExercise 5: Get groups created by user_id 1")
        # result = await session.execute(select(Group).where(...))
        # groups = result.scalars().all()
        # print(f"   Found {len(groups)} groups created by user_id 1")

        # Exercise 6: Get users who are in at least one group
        # TODO: Write a query to get users who have at least one group membership
        # Hint: Use join(UserGroup) and distinct()
        print("\nExercise 6: Get users who are in at least one group")
        # result = await session.execute(
        #     select(User)
        #     .join(UserGroup, User.id == UserGroup.user_id)
        #     .distinct()
        # )
        # users_in_groups = result.scalars().all()
        # print(f"   Found {len(users_in_groups)} users in groups")

        # Exercise 7: Get a group with all its members
        # TODO: Write a query to get a group (e.g., id=1) with all its members loaded
        # Hint: Use joinedload(Group.members) and then access group.members
        print("\nExercise 7: Get group with members")
        # result = await session.execute(
        #     select(Group)
        #     .where(Group.id == 1)
        #     .options(joinedload(Group.members))
        # )
        # group = result.scalar_one_or_none()
        # if group:
        #     print(f"   Group: {group.name}")
        #     print(f"   Members: {len(group.members)}")
        #     for member in group.members[:3]:
        #         user_result = await session.execute(
        #             select(User).where(User.id == member.user_id)
        #         )
        #         user = user_result.scalar_one()
        #         print(f"     - {user.username} (role: {member.role})")

        # Exercise 8: Get users with multiple conditions
        # TODO: Write a query to get active users who are NOT admins
        # Hint: Use and_(User.is_active == True, Role.name != "admin") with join
        print("\nExercise 8: Get active non-admin users")
        # result = await session.execute(
        #     select(User)
        #     .join(Role)
        #     .where(and_(User.is_active == True, Role.name != "admin"))
        #     .options(joinedload(User.role))
        # )
        # non_admin_users = result.unique().scalars().all()
        # print(f"   Found {len(non_admin_users)} active non-admin users")

        # Exercise 9: Count total number of groups
        # TODO: Write a query to count the total number of groups
        # Hint: Use func.count(Group.id)
        print("\nExercise 9: Count total groups")
        # result = await session.execute(select(func.count(Group.id)))
        # total_groups = result.scalar()
        # print(f"   Total groups: {total_groups}")

        # Exercise 10: Get users with OR condition
        # TODO: Write a query to get users who are either admins OR managers
        # Hint: Use or_(Role.name == "admin", Role.name == "manager") with join
        print("\nExercise 10: Get admin or manager users")
        # result = await session.execute(
        #     select(User)
        #     .join(Role)
        #     .where(or_(Role.name == "admin", Role.name == "manager"))
        #     .options(joinedload(User.role))
        # )
        # privileged_users = result.unique().scalars().all()
        # print(f"   Found {len(privileged_users)} admin or manager users")
        # for user in privileged_users:
        #     print(f"   - {user.username} ({user.role.name})")

        print("\n" + "=" * 60)
        print("✅ Practice complete! Keep practicing!")
        print("=" * 60)


# ============================================================
# HELPER FUNCTIONS - Use these for more complex queries
# ============================================================

async def print_query_result(result, description: str):
    """
    Helper function to print query results in a formatted way.
    
    Usage:
        result = await session.execute(select(User))
        await print_query_result(result, "All users")
    """
    print(f"\n{description}:")
    print("-" * 60)
    # This is a placeholder - customize based on what you're querying
    pass


# ============================================================
# MAIN ENTRY POINT
# ============================================================

if __name__ == "__main__":
    # Run the async practice function
    asyncio.run(practice_queries())
```

## Next Steps

### Today

Design your domain model for HW3

### Thursday

React I - components, state and props

### HW2

Finish the refactoring exercise. Due Monday, Feb 1 at 11:59PM.

### HW3

Implement Module CRUD based on your design


## Resources

- **SQLAlchemy Relationships:** https://docs.sqlalchemy.org/en/20/orm/basic_relationships.html
- **Look at existing models:** `backend/models/` in your codebase
- **Example relationships:** UserGroup, CourseGroup show many-to-many patterns
