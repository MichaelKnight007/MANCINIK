# DEVELOPMENT WORKFLOW

Version: 1.0

Status: Approved

---

# Purpose

This document defines the official development workflow of the MANCINIK project.

The goal is to ensure predictable development, stable architecture and high code quality.

---

# Architecture Freeze

The core architecture is frozen.

The following systems are considered stable:

- Shared Components
- Project Context
- Input System
- Validation System
- Feedback System
- Notification System
- Documentation Structure

Architecture changes are allowed only if:

- Critical calculation error
- Critical performance problem
- Critical security problem

Otherwise architecture SHALL NOT be modified.

---

# Sprint Rules

Each sprint has exactly one goal.

Example:

Sprint F10

Goal:

Complete Drop Point screen.

A sprint cannot contain multiple unrelated goals.

---

# File Rules

Before every implementation the changed files shall be listed.

Example:

Changed Files

src/components/...

src/context/...

src/types/...

No other files should be modified.

---

# Full File Rule

Modified files shall always be provided completely.

Partial code snippets should not be used unless explicitly requested.

This reduces merge errors and incorrect placement.

---

# Definition of Done

A sprint is completed only if ALL conditions are satisfied.

- Project compiles successfully.
- No TypeScript errors.
- No Console errors.
- Feature is visible in UI.
- Feature works correctly.
- Connected to ProjectContext.
- Validation works.
- Git Commit completed.

Only then the sprint can be marked as completed.

---

# Coding Rules

No temporary code.

No duplicate code.

No commented production code.

No hidden magic values.

Meaningful names only.

---

# Refactoring Policy

Refactoring is NOT a sprint goal.

Refactoring is allowed only when:

- fixing a defect
- reducing duplicated code
- improving maintainability

Refactoring shall never stop feature development.

---

# Documentation

Every architectural decision shall be documented.

Major decisions require:

ADR

Architecture Index update

---

# Sprint Closing

Each sprint ends with:

Implementation

Testing

Git Commit

Documentation update (if required)

Then the next sprint begins.