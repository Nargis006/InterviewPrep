# Microfrontends and Design Systems - Detailed Study

## 1. When to use microfrontends

Use when:

- Multiple teams need independent release cadence.
- Domain boundaries are clear.
- Org can handle governance and platform overhead.

Avoid when:

- Small team and single product stream.
- Weak platform maturity.

## 2. Architecture choices

1. Build-time integration
2. Runtime module federation
3. Route-level composition

## 3. Design system architecture

- Token foundation
- Primitive components
- Composite patterns
- Versioning and deprecation policy

## 4. Scenario

### Scenario A: three product teams sharing one portal

- Shared shell for auth/navigation.
- Team-owned microfrontends per domain.
- Central design system for consistency.

## 5. Edge cases

1. Duplicated dependencies across microfrontends
2. Inconsistent auth/session handling
3. Broken UX consistency from uncontrolled UI libraries
4. Independent deployments causing integration regressions

## 6. Interview questions

1. Microfrontend vs modular monolith frontend?
2. How do you share auth and routing?
3. How do you control dependency duplication?
4. How do you govern design system changes?
5. What metrics prove microfrontend success?

## 7. Practice tasks

1. Split one app into shell + two feature modules.
2. Introduce design tokens and shared primitives.
3. Add versioning policy for component library.
