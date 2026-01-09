# Code Standards & Guidelines

## File Organization

### Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Files | kebab-case | `member-form.tsx`, `auth-service.ts` |
| Directories | kebab-case | `components/ui`, `lib/utils` |
| Components | PascalCase | `MemberForm`, `DashboardCard` |
| Functions | camelCase | `getMemberById()`, `formatDate()` |
| Constants | UPPER_SNAKE_CASE | `MAX_MEMBERS = 1000` |

### File Size Limits

- **Maximum:** 200 LOC per file (excluding generated code)
- **Target:** 100-150 LOC for better readability
- **Override:** Use comments explaining deviation in complex logic

## TypeScript Standards

```typescript
// Always enabled
"strict": true
"noImplicitAny": true
"strictNullChecks": true
"strictFunctionTypes": true

// Path aliases (configured)
"@/*": "./*"
```

## Code Style

### ESLint Configuration

- **Config:** Next.js Core Web Vitals + TypeScript
- **Integration:** eslint-config-prettier for zero conflicts
- **Run:** `npm run lint`

### Prettier Configuration

- **Print Width:** 100 characters
- **Tabs:** 2 spaces
- **Semicolons:** Required
- **Quotes:** Single quotes
- **Trailing Commas:** ES5 style
- **Bracket Spacing:** true

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

## Component Standards

- Use functional components with hooks
- Place prop interfaces above component definition
- Prefer composition over inheritance
- Leverage shadcn/ui for UI components
- Use clsx/tailwind-merge for conditional styles

## Testing Standards

- Minimum 80% coverage for business logic
- Test edge cases and error scenarios
- Use descriptive test names
- Organize by feature directory

## Commit Standards

- Use conventional commits: `type(scope): message`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`
- Link to issues when applicable
- Keep commits focused and atomic
