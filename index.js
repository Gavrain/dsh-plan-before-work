/**
 * Publishes one personal work-protocol prompt section for every session.
 *
 * The section text lives beside this file in `prompt.md`, so the wording can be
 * edited without touching code. This plugin registers nothing else: no tool, no
 * command, and no service, so it cannot hide itself the way a broken agent-preset
 * row can. Loading it adds the section; disabling the bundle removes it.
 *
 * @module dsh-plan-before-work
 */

import { readFileSync } from 'node:fs'

/** Section name; a scoped section with the same name would replace this one. */
const SECTION = 'plan-before-work:protocol'

/** The section text, read once per activation. */
const text = readFileSync(new URL('./prompt.md', import.meta.url), 'utf8')

export const name = 'plan-before-work'

export const inject = ['systemPrompt']

export function apply(ctx) {
  ctx.effect(() => ctx.systemPrompt.section({
    name: SECTION,
    // Beside the shipped plan policy (500), before any tool guidance, so the
    // protocol is read as cross-cutting rules rather than a tool description.
    order: ctx.systemPrompt.getSectionOrder('PLAN_POLICY'),
    text,
  }), 'plan-before-work: work protocol')
}
