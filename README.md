<div align="center">
<img width="1200" height="475" alt="FlowPath — Turn your ideas into different formats" src="docs/flowpath-banner.png" />

# FlowPath

### Speak once. Say "FlowPath into…" and choose the format.

A calm, voice-first workflow that places your own explanation into the format you ask for: résumé bullet, GitHub README, interview answer, LinkedIn post, and more.

**Concept by Abdul Whajidh S.** · Created for the Wispr Flow hiring challenge

</div>

> **Status:** early product concept with a runnable prototype. FlowPath is **not** an official Wispr Flow feature, and it is not a finished product. See [Limitations](#limitations).

---

## Table of contents

- [The idea in 30 seconds](#the-idea-in-30-seconds)
- [The problem](#the-problem)
- [How today's tools fall short](#how-todays-tools-fall-short)
- [How FlowPath overcomes them](#how-flowpath-overcomes-them)
- [How it works](#how-it-works)
- [Example](#example)
- [Command grammar](#command-grammar)
- [What FlowPath does and does not do](#what-flowpath-does-and-does-not-do)
- [Supported and planned formats](#supported-and-planned-formats)
- [Design principles](#design-principles)
- [Architecture](#architecture)
- [Prototype scope](#prototype-scope)
- [Run locally](#run-locally)
- [Run with Docker](#run-with-docker)
- [Limitations](#limitations)
- [Why I built this](#why-i-built-this)

---

## The idea in 30 seconds

People explain their work far more naturally out loud than on a blank page. A student can describe a project clearly in conversation, then freeze when it has to become a résumé line, a README, an interview answer and a LinkedIn post, each with a different structure.

FlowPath fixes that in two steps:

1. **Speak naturally, once.** Explain your project, experience or idea in your own words.
2. **Say the command.** `FlowPath into a résumé bullet.` Your existing meaning is placed into that format. Then say `FlowPath into a GitHub README.` and the same explanation is reused, with no retelling.

```text
FlowPath into a résumé bullet.
FlowPath into a GitHub README.
FlowPath into an interview answer.
FlowPath into a LinkedIn post.
```

FlowPath is **not a general AI text changer**. It does not decide to shorten, polish, "improve" or re-tone what you said. It organizes your facts for the format you explicitly chose, and you review the draft before using it.

---

## The problem

The pain is mainly a **formatting and translation problem**, not a thinking problem:

| Where the content is going | What that format needs |
| --- | --- |
| Résumé bullet | A concise, professional statement |
| GitHub README | Headings and technical documentation structure |
| Interview answer | A spoken structure: context, project, role, learning |
| LinkedIn post | A public-facing post structure |

The facts are identical in all four. Only the **shape** changes. Starting from a blank page also makes people edit themselves too early, so good ideas get flattened before they are even written down.

---

## How today's tools fall short

Most people handle this with one of the approaches below. The comparison is by category, not a review of specific products, and capabilities vary between tools and change over time.

| Approach | Typical disadvantage |
| --- | --- |
| **Manual rewriting** | Slow and repetitive. You re-explain the same project for every format and keep facts consistent by hand. |
| **Templates and résumé builders** | Rigid. You fill boxes in writing mode, which is the step people struggle with, and the template rarely carries over to a README or an interview answer. |
| **General chatbots** | You have to write a prompt each time, and results change from run to run. The model may add polish, tone, metrics or technologies you never mentioned, and the output drifts toward a generic "AI voice." |
| **Grammar and tone editors** | They improve sentences but do not move content between formats. They are built to change your wording, which is the opposite of preserving your meaning. |
| **Plain voice dictation** | It captures speech accurately but outputs one transcript. Turning it into a résumé line or README is still manual work. |
| **Always-on AI rewrite features** | They can act on text you did not ask them to touch, with no clear boundary between normal speech and an instruction. |

**The common gaps:**

1. No **explicit, predictable** way to say which format you want.
2. No **reuse**: one explanation should serve many formats.
3. **Risk of invented facts** when an AI fills in blanks.
4. **Loss of your voice** through automatic rewriting.
5. Little **user control**: output is often applied or published before you review it.

---

## How FlowPath overcomes them

| Gap | FlowPath's answer |
| --- | --- |
| Unpredictable intent | **A command keyword.** Ordinary speech like "I want to add this to my résumé later" does nothing. Only `FlowPath into [format]` triggers a transformation. |
| Re-explaining for every format | **One explanation, many formats.** Say the story once, then switch targets freely. |
| Invented achievements | **Information preservation.** FlowPath works only from what you said. Missing details stay visibly missing instead of being filled in. |
| Generic AI voice and tone drift | **No automatic tone or length changes.** Wording changes only when the target format requires it, such as a bullet's sentence structure or a README's headings. |
| Blank-page pressure | **Voice-first capture.** Talk first, and structure comes afterward. |
| Loss of control | **Review before use.** Every result is a draft. Nothing is published, submitted or sent without your approval. |
| Vague requests | **Ask, don't guess.** "FlowPath into something professional" gets one short clarifying question about the format. It does not start a broad editing conversation. |

In short: other tools ask *"what should I change about your text?"* FlowPath asks only *"where is this going?"*

---

## How it works

```mermaid
flowchart LR
    A[Speak naturally] --> B[Capture the explanation]
    B --> C{FlowPath command detected?}
    C -- No --> D[Normal speech, do nothing]
    C -- Yes --> E[Identify target format]
    E -- Unclear --> F[Ask one short clarifying question]
    F --> E
    E -- Clear --> G[Map existing facts into the format]
    G --> H[Show a draft for review]
    H --> I[Copy, export, or choose another format]
    I --> E
```

1. **Speak naturally.** The explanation can be conversational and imperfect.
2. **Give a command.** `FlowPath into a résumé bullet.`
3. **Get a draft.** The result uses only the information already spoken.
4. **Switch formats.** Choose another target without repeating yourself.

---

## Example

**You say:**

> I built TrackMate because students often miss hackathon and placement deadlines. The information is spread across messages, posters, spreadsheets, and group chats. TrackMate captures those opportunities and recommends what the student should do next.

**`FlowPath into a résumé bullet.`**

> Built TrackMate, an AI opportunity and preparation copilot that captures hackathon and placement details and recommends the next action.

**`FlowPath into a GitHub README.`**

```markdown
# TrackMate

## Overview
TrackMate is an AI opportunity and preparation copilot for students.

## Problem
Students manage hackathon and placement information across messages,
posters, spreadsheets, and group chats.

## Purpose
TrackMate captures those opportunities and recommends the next action.
```

No tech stack or feature list appears, because none was mentioned.

**`FlowPath into an interview answer.`**

> I noticed that students were tracking hackathon and placement opportunities across different sources, and a deadline alone did not tell them what to do next. I built TrackMate to capture those opportunities and recommend a next action.

**`FlowPath into a LinkedIn post.`**

> I've been exploring TrackMate, a project that helps students organize hackathon and placement opportunities. The idea started with a simple observation: knowing a deadline is not always enough. Students also need clarity about what to do next.

Four different structures, all grounded in the same spoken explanation.

---

## Command grammar

A command has two parts:

```text
Activation keyword + target format
```

```text
FlowPath into a project case study.
FlowPath into a formal email.
FlowPath into a presentation outline.
FlowPath into all four core formats.
```

Internally, a parsed command could look like this:

```json
{
  "activation": "FlowPath",
  "target_format": "resume_bullet"
}
```

`FlowPath into all four core formats.` produces a résumé bullet, a README section, an interview answer and a LinkedIn post. It is still format selection, not a general rewriting mode.

A conversational form such as `Hey FlowPath, put this into a GitHub README.` can be supported, but the core grammar stays `FlowPath into [target format].`

**Custom formats (future).** A user could define a reusable structure, for example "FlowPath, create a format called internship pitch": start with the problem, mention my role, include the technology, end with what I learned. Later, `FlowPath into my internship pitch.` applies it. The user defines where each part goes, so this is still not free-form editing.

---

## What FlowPath does and does not do

| FlowPath does | FlowPath does not |
| --- | --- |
| Capture one natural spoken explanation | Act as a general-purpose AI text editor |
| Detect the explicit "FlowPath" command | Decide the format without an explicit command |
| Identify the requested target format | Shorten, simplify or re-tone text on its own |
| Preserve your core facts and meaning | Invent metrics, achievements, technologies, users or results |
| Organize information for the chosen format | Replace your voice with a generic AI style |
| Reuse one explanation for many formats | Publish, submit or send output without your approval |
| Show every result as a reviewable draft | Start a broad editing conversation |
| Ask when the format is unclear | |

---

## Supported and planned formats

**Initial four:** résumé bullet · GitHub README · interview answer · LinkedIn post

**Planned and possible:**

- **Career:** résumé project description, cover letter paragraph, internship application response, STAR answer, networking message, portfolio case study
- **Developer:** API documentation, technical blog structure, pull request description, bug report, feature specification, changelog entry, release notes, Jira ticket, system-design explanation
- **Academic:** abstract, research proposal, lab report, project synopsis, presentation outline, revision notes
- **Communication:** formal email, meeting summary, announcement, feedback note, action plan, checklist, five-minute explanation

The behavior stays the same for every format: **you name the format, and FlowPath organizes your existing explanation for it.**

---

## Design principles

1. **Voice-first.** Speak before worrying about document structure.
2. **Explicit over implicit.** A clear keyword separates normal speech from commands.
3. **Preserve meaning.** No invented facts, no silent rewrites.
4. **One explanation, many formats.** Reuse instead of retelling.
5. **Format-specific structure.** Each output follows the conventions of its target.
6. **User in control.** Everything is a draft until you decide otherwise.
7. **Calm by design.** Focused, with few moving parts.

---

## Architecture

The format workflow breaks into a few components:

| Component | Responsibility |
| --- | --- |
| **Voice capture** | Turn the spoken explanation into text (the concept assumes Wispr Flow's voice input). |
| **Command detection** | Parse the FlowPath keyword and the target format. |
| **Information preservation** | Store the explanation and extract only facts present in the user's words, separating confirmed facts from missing information. |
| **Format mapping** | Use a format-specific template to map facts into the target structure. |
| **Personal dictionary** | Preserve project names, technical terms, acronyms, spellings and tool names. |
| **Review layer** | Always show a draft before copying or exporting. |
| **Privacy and control** | Never silently publish, send, submit or apply output. |

Format mapping example:

```text
Résumé bullet    →  one concise project statement
GitHub README    →  headings and technical documentation sections
Interview answer →  spoken explanation structure
LinkedIn post    →  public post structure
```

---

## Prototype scope

The first prototype focuses on:

1. Capturing one spoken project explanation
2. Detecting the "FlowPath" command
3. Supporting the four initial formats
4. Showing the captured explanation or extracted information
5. Mapping that information into the selected format
6. Switching to another format without repeating the explanation
7. Showing a reviewable draft before copying or exporting

It deliberately **does not** include a general-purpose text-editing mode.

---

## Run locally

Prerequisites: Node.js

The prototype starts without a `.env` file or an API key.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the app:
   ```bash
   npm run dev
   ```

## Run with Docker

Prerequisites: Docker Desktop

1. Start the app:
   ```bash
   docker compose up --build
   ```
2. Open [http://localhost:3000](http://localhost:3000)
3. Stop the app with `Ctrl+C` in the terminal.

---

## Limitations

FlowPath is a concept and early prototype, not a production product.

- Spoken explanations can be incomplete or ambiguous.
- Some formats need information the user did not give. FlowPath leaves those gaps visible instead of inventing content.
- A command may be unclear and need one short clarification.
- Voice recognition can struggle with technical terms, names, accents and code-switching.
- Output still needs human review.
- This is **not** an official Wispr Flow feature, and it does not claim to solve general AI writing or editing.

---

## Why I built this

I live with this problem myself. I can explain TrackMate naturally out loud, but a résumé, a README, an interview answer and a LinkedIn post each want a different structure. The content doesn't need to become a different piece of writing. It needs to be organized for where it will be used.

FlowPath is my way of exploring how voice capture, command detection, structured information and format-specific templates could work together in a practical workflow.

> **FlowPath is a voice-first, command-based format workflow. You speak naturally, say "FlowPath into…", and choose a target. FlowPath organizes your existing meaning for that format, without acting as a general AI text changer. You review and control the final result.**

---

<div align="center">

Made by **Abdul Whajidh S.** for the Wispr Flow hiring challenge

</div>