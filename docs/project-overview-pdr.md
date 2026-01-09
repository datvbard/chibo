# Project Overview & PDR

## Project Information

**Name:** Hệ thống Quản lý Chi bộ (Chi Bo Management System)
**Version:** 0.1.0
**Status:** Development
**Last Updated:** 2026-01-09

## Overview

A Next.js-based management system for organizing and coordinating local organizational units (chi bộ). Provides member management, activity tracking, and administrative functions for organizational leadership.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16.1.1 |
| **Language** | TypeScript 5 (strict mode) |
| **UI Library** | React 19.2.3 |
| **Styling** | Tailwind CSS 4 |
| **Components** | shadcn/ui (Radix UI + CVA) |
| **Forms** | React Hook Form + Zod |
| **State Mgmt** | TanStack React Query |
| **Icons** | Lucide React |
| **Linting** | ESLint 9 + Prettier |

## Core Modules

- **Member Management** - Create, edit, track organization members
- **Activity Tracking** - Log and manage organizational activities
- **User Admin** - Role-based access control and user management
- **Dashboard** - Overview of key metrics and statistics

## Target Users

- Organization leaders and coordinators
- Administrative staff managing local units
- Members viewing personal activities and contributions

## Key Non-Functional Requirements

- **Performance:** <3s initial load time
- **Accessibility:** WCAG 2.1 AA compliance
- **Security:** TypeScript strict mode, input validation via Zod
- **Code Quality:** ESLint + Prettier enforced standards

## Success Criteria

- All core modules functional and tested
- Zero critical accessibility violations
- <800 LOC per file (excluding generated code)
- 80%+ test coverage for business logic
