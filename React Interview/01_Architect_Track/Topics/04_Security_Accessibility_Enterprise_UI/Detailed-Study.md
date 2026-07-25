# Security, Accessibility, Enterprise UI - Detailed Study

## 1. Security fundamentals in React

1. Prevent XSS by escaping and avoiding unsafe HTML injection.
2. Keep sensitive tokens and data protected.
3. Enforce server-side authorization; UI checks are secondary.

## 2. Accessibility fundamentals

1. Semantic HTML first
2. Keyboard navigation support
3. Correct ARIA usage
4. Contrast and focus visibility

## 3. Enterprise UI architecture

- Design tokens (color, spacing, typography)
- Reusable components with strict contracts
- Form and table patterns with consistency

## 4. Scenarios

### Scenario A: role-based admin panel

- Hide UI actions based on role claim.
- Backend still validates permission.

### Scenario B: accessibility complaint in production

- Add automated checks and manual keyboard/screen-reader audit.
- Patch design system primitives first.

## 5. Edge cases

1. `dangerouslySetInnerHTML` with untrusted input
2. Frontend-only access checks bypassed by direct API calls
3. Inaccessible custom controls without labels
4. Toasts/modals not announced by screen readers

## 6. Interview questions

1. How do you prevent XSS in React?
2. What is your accessibility CI strategy?
3. Why is frontend authorization insufficient?
4. How do you design secure reusable components?
5. How to handle PII in browser logs?

## 7. Practice tasks

1. Add role-based guards in routes/components.
2. Add accessibility linting and test checks.
3. Refactor one custom control to semantic/ARIA-compliant control.
