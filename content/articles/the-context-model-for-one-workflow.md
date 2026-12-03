---
authors: Prompt Anatomy
body_locked: true
category: Framework
content_tier: playbook
date: 2026-12-03
faq:
- question: What are the four components of a context model?
  answer: A context model for one workflow names permitted objects and their scope, precedence when instructions and evidence conflict, authorized sources and retrieval constraints, and the data classes excluded before context is assembled. Those four lines are the minimum. A larger window is not a fifth component.
- question: How do you validate a context model?
  answer: Score the proposal on the four lines. Missing any line is a fail. Four answers pass the design gate only. Passing the gate does not prove the retrieval system enforces the exclusions.
- question: Why does a larger context window fail context governance?
  answer: A larger window changes capacity. It does not name what may enter, what takes precedence, which systems may supply it, or what must be excluded before assembly.
- question: What is the difference between a context model and a context specification?
  answer: The context model is the workflow's permitted context, in four lines. The context specification is the approved, filled page a context architect signs. What Is Context Architecture keeps that filled page for support-reply-v3.
hero_caption: "Four requirements define the context boundary. Window size defines capacity."
hero_image: images/articles/the-context-model-for-one-workflow/hero.png
key_takeaway: Approve a context model only when its objects, precedence, sources, and exclusions are explicit. Context capacity is a separate decision.
slug: the-context-model-for-one-workflow
status: published
summary: Define one workflow's context model with four minimum lines. Permitted objects, precedence, authorized sources, and exclusions made before assembly.
tags:
- context
- context-engineering
- northline
title: The Context Model for One Workflow
---

A context model states what one workflow may receive, where it comes from, what takes precedence, and what must stay out. Four lines are the minimum: objects, order, sources, and refusals. A larger window changes capacity. It does not set authorization, precedence, or a boundary.

Northline B2B is a composite: several implementations, not one audited company. The support-reply-v3 specification is already signed when a vendor proposes loading the whole ticket archive into a larger window. The answers get longer. Another customer's ticket comes in with the archive. The unreleased roadmap comes in the same way. Both classes were already excluded on the signed specification. The retrieval path did not enforce those exclusions.

That proposal fails. Capacity grew. The boundary did not.

## The archive was not a model

The signed specification was already on the page. The demo treated a larger window as the next decision. Nothing in the proposal named permitted objects, precedence, authorized sources, or an exclusion that happens before assembly. The vendor called the paste a context model. Data availability is not authorization.

Wrong proposal:

- Load the whole ticket archive.
- Raise the window until the archive fits.
- Add a second prompt for the overflow.
- Keep every source the archive contains.
- Instruct the model not to mention another customer's ticket after it is already in the paste.
- Treat the token cap as the decision.

The last line is the sharp failure. Telling the model to hide another customer's ticket is instruction-based protection. The ticket is already in the context. A refusal has to exclude that class before assembly. An instruction that arrives after the paste is a fail.

## Four lines, minimum

These four lines are the model. Meeting them is the minimum acceptance requirement, not a full design. The filled values for support-reply-v3 stay on [What Is Context Architecture](/articles/what-is-context-architecture/). This page does not reprint that table.

| Line | The model must state |
|------|----------------|
| Objects | Which data objects are permitted, and within what scope? |
| Order | Which instructions and evidence take precedence when they conflict? |
| Sources | Which authorized systems and retrieval constraints supply those objects? |
| Refusals | Which data classes must be excluded before context is assembled? |

Objects name scope, not "the archive." For support-reply-v3 the permitted objects are the customer-safe article and the recent messages on that ticket. The filled list stays on the definition page.

Order is precedence, not which paragraph is pasted first. A ticket that quotes the unreleased roadmap can sit below the policy line and still win if nobody has said the policy wins the conflict. Physical order, instruction rank, and conflict resolution are three mechanisms. This line has to name which one decides.

Sources name the system and the constraint on retrieval. A source with no constraint is an open boundary. A tag, a tenant filter, or a freshness rule is a constraint. The name of a system alone is not.

Refusals name the class that never enters. Another customer's ticket fails here. The unreleased roadmap fails here. The exclusion happens in retrieval, before the prompt is built. A sentence in the prompt that says "do not reveal other customers" is a different control, and it fails this line. A proposal that answers three lines and skips the refusal has not described a model.

The context architect signs the filled specification, not this table of questions. [What a Context Architect Owns](/articles/what-a-context-architect-owns/) is that seat. A shared channel cannot complete the four lines. A vendor demo cannot complete them by fitting more text in the window.

## The acceptance test

Score one proposal. Copy the gates. Do not copy Northline's filled sources.

Workflow: support-reply-v3.

| Gate | Pass | Fail |
|------|------|------|
| Objects | Permitted objects and their scope are named | The proposal says "the archive" |
| Order | Precedence is named for a conflict | The proposal only names paste order |
| Sources | Authorized systems and retrieval constraints are named | A source has no constraint |
| Refusals | Denied classes are excluded before assembly | The model is told to hide them after the paste |

Zero of four is an incomplete proposal. Three of four still fails. The missing line is the decision, not a note for later. Four of four passes the design gate only. Write the four answers in the proposal. Do not point at a slide that says "context" and call the gate closed.

The pass does not prove the implementation enforces the exclusions. Ask for one proof: a retrieval run for support-reply-v3 that returns no other customer's ticket and no roadmap document. If that run still returns them, the design gate passed and the boundary failed. [Grounding AI Outputs](/articles/grounding-ai-outputs/) confirms that a cited source is the one the reply used. This page stops at the design gate.

## Three responsibilities

Context architecture is the stack: layers, ownership, and the rule that capacity is not a strategy. What Is Context Architecture keeps that word and the filled support-reply-v3 specification. A context model is the four-line representation for one workflow. A context specification is the approved page the architect signs. The acceptance test checks the model. It does not replace the signature, and it does not replace enforcement.

Window size stays a capacity decision. When the useful line is still present and drowned, the failure is context rot, and the repair is in [Context Rot in AI Agents](/articles/context-rot-why-bigger-windows-make-agents-worse/). A larger window increases capacity without improving what is selected.

Send, pay, and a write into a system of record stay off this gate. So does the later choice to compress a paste into an evidence pack. A proposal that brings those decisions along still owes the four lines first.

Validate one workflow before expanding to another. Do not open a second queue while support-reply-v3 still fails the refusal line. A larger window is an infrastructure decision. A context model is a workflow design decision. If any of the four answers is missing, the proposal fails the design gate. When all four are defined, the context architect can sign the specification and require evidence that the implementation enforces it.
