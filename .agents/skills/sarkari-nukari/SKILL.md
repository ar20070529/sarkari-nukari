```markdown
# sarkari-nukari Development Patterns

> Auto-generated skill from repository analysis

## Overview
This skill provides guidance on the development patterns used in the `sarkari-nukari` repository, which is a Python and React codebase. It covers file naming conventions, import/export styles, commit patterns, and testing practices. By following these patterns, contributors can ensure consistency and maintainability across the project.

## Coding Conventions

### File Naming
- Use **snake_case** for all file names.
  - Example: `user_profile.py`, `job_listings.jsx`

### Import Style
- Use **relative imports** within modules.
  - Example (Python):
    ```python
    from .models import JobListing
    ```
  - Example (React):
    ```javascript
    import { JobCard } from './job_card';
    ```

### Export Style
- Use **named exports** in JavaScript/TypeScript files.
  - Example:
    ```javascript
    export const JobCard = () => { /* ... */ };
    ```

### Commit Patterns
- Commit messages are freeform, sometimes with prefixes.
- Average commit message length: **78 characters**.
- Example:
  ```
  Add pagination to job listings page for better UX
  ```

## Workflows

_No automated or detected workflows found in this repository._

## Testing Patterns

- **Testing Framework:** Unknown (not detected).
- **Test File Pattern:** Test files are named using the `*.test.ts` pattern.
  - Example: `job_card.test.ts`
- **Location:** Test files are typically located alongside the code they test or in dedicated test directories.

## Commands
| Command | Purpose |
|---------|---------|
| /conventions | Show coding conventions for this repo |
| /test-patterns | Show how to write and locate tests |
```
