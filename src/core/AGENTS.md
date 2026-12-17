# Keyveil Rules
- Stack: Pure TypeScript (strict), esbuild (IIFE bundle), Chrome Extension Manifest V3. Zero UI frameworks.
- Privacy: 100% browser RAM. Zero network requests, zero `storage` permission, zero clipboard access, zero telemetry, zero console logging of input values or shuffle maps.
- Security: Use `crypto.getRandomValues` only (never `Math.random`). Wipe maps on blur/close. Mount UI strictly in `attachShadow({ mode: 'closed' })`.
- Code: Minimal lines only. No boilerplate, no dead code.
- Scope: Touch only the files specified in the prompt.
- Verification: Run `npx tsc --noEmit` after edits and fix all errors before finishing.
- Replies: Concise, bulleted, no fluff.
