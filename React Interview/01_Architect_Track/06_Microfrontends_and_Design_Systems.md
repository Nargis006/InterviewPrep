# Microfrontends and Design Systems

## 1. When microfrontends make sense

Use when:

- Many teams ship independently
- Domains are clearly separated
- Release cadence differs by product area

Do not use when:

- Team is small
- Domain boundaries are unclear
- Operational maturity is low

## 2. Architecture options

1. Build-time integration
2. Runtime module federation
3. Route-level composition

## 3. Trade-offs

- Pros: team autonomy, faster independent releases
- Cons: duplication risk, performance overhead, governance complexity

## 4. Design system governance

- Token strategy
- Versioning policy
- Backward compatibility
- Accessibility defaults

## 5. Interview questions

1. Microfrontend vs monorepo app?
2. How to avoid duplicated dependencies?
3. How to enforce UX consistency across teams?
4. How to manage cross-app routing and auth?
5. What metrics prove architecture success?
