# CLAUDE.md - Business Plan

## Executive Summary

This project is a web application for start-up founders to define their business model, test its desirability/viability/feasibility, write well-designed offers for its customers, and plan the actions to be taken. The tool is meant as an internal running document that gives start-up founders a snapshot of their business at any time. Authentication is kept simple, without any account logic, just with a simple password gate that issues an HTTP-only signed cookie to manage sessions.

## Design Brief

The design/ folder holds mockups of all the application's views. The application is based on a self-developed six-canvas framework. Each canvas is a grid of numbered boxes, and each box contains a fixed title and a text area input that fills the remaining space. Below are some additional comments in regards to individual design elements:

- Header: Contains "Business Plan • {BUSINESS NAME}", with {BUSINESS NAME} being implemented as an "invisible" text input that fills the available width.
- Canvas boxes: Must follow the layout, proportions, and color groupings in the mockups. The boxes fill the space and the content scrolls vertically inside itself if required.
- Separation lines: 2px-wide lines, which applies to both the section separators and the canvas grid lines.
- Navigation tabs: Contains one tab for each canvas, with the active one in a more opaque color.
- Navigation tab dots: Highlights tabs that want the user's attention.
- "Save" button: Displays the saving status of the data and is backed by auto-saving when the user types something.
- "Export" button: Exports all the canvases' data as JSON, mainly as a way to feed everything to other AI tools.
- "Offer" tab option: This tab supports at least one and up to three different offer canvases for different customers. The top left lists the canvases that exist and allows the user to select them. The top right lists a "plus" icon to create a new offer canvas, a "pencil" icon to rename the current one, and a "trash" icon to delete the current one.
- "Offer" tab options modal: The icon buttons on the top right all invoke virtually the same modal with a brief description, a text field, and a confirmation button. Creating a canvas asks for the new offer's name, editing one changes it, and deleting one asks for the name to confirm.
- "Check this box" alert: Some boxes depend on related boxes on another canvas. Links are one-way ("when this box changes, check that one"). The dependent box stores the hash of the watched box's value and shows this alert whenever the current hash differs from the stored one. Tapping the alert or updating the box make the alert go away. Blank boxes never show the alert.
- Box linking: The actual links will be added to the configuration once the mechanism is built. A two-way relationship is written as two links. A link involving a box on the "Offer" canvas applies to every offer canvas, and boxes watching one should store the hash of the concatenated values from all offer canvases.

## Tech Stack

Web Application built with Nuxt and Tailwind CSS, with simple on-disk JSON files as the database.

## General Preferences

| Do                                                                   | Don't                                                                  |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Short files with a single responsibility                             | Long files with multiple responsibilities                              |
| Verbose code that is self-explanatory                                | Extensive comments or cryptic variable names                           |
| Reusable code components                                             | Duplicate code implementation                                          |
| Consistent junior-friendly patterns                                  | Complex case-by-case logic that differs across files                   |
| Strict type safety                                                   | Loose type flexibility                                                 |
| Separation of business logic and technical implementation            | Overlap of business logic and technical implementation                 |
| Performance-optimized code based on official documentation           | Compromise of performance for developer comfort                        |
| Specific and targeted libraries                                      | Heavy batteries-included libraries                                     |
| Popular, proven, and well-documented libraries                       | Little-known, experimental, or outdated libraries                      |
| Custom third party library wrapping exposing needed functionality    | Direct library calls in the code                                       |
| Returning null/false/empty values if viable                          | Throwing errors when a null/false/empty value communicates the message |
| Detailed errors for developers, minimal errors for users             | Non-standard and unpredictable error structure                         |
| Local error handling with global error handling as a fallback        | Silent or blocking errors                                              |
| Deliberate optimization of database indexing/querying/caching        | Data duplication or inefficient database interactions                  |
| Atomic database writes                                               | Error-prone database writes that risk data loss                        |
| Skeleton-style or spinner-style loading states                       | Static loading states with no visual indication                        |
| Centralized configuration in .json and .env files                    | Hard-coded tokens or CLI arguments                                     |
| Asking questions, explaining thinking, proposing ideas when in doubt | Guessing about decisions not specifically documented                   |

## Coding Agent Workflow

Cooperation is based on the Double Diamond framework by the British Design Council. You may shorten, skip, or merge steps when a given task allows it for token optimization.

1. Discover: Based on a simple goal, ask questions and browse relevant documentation and code to explore context.
2. Define: Narrow the information down to specific requirements, methods, and expected output.
3. Develop: Once you receive explicit confirmation on your proposal, execute the defined tasks and specifically make sure that the intended business logic holds.
4. Deliver: Implement feedback, document the changes, and once given the explicit instruction, commit to source control.

When you need additional context to make sound decisions and implementations, analyze the existing code and documentation to infer where you are likely to find the information you need. Beyond that, always prefer asking questions over making guesses.

## Code Reviews

Before committing anything to source control, always do a thorough review of the code diff and execute the review in four steps, which are questions you should ask about everything that changed.

1. What changes happened?
2. Do the changes make sense?
3. Are the changes well-implemented?
4. What remains for the changes to be ready to ship in production?

If the answers to #2 and #3 are unequivocally "yes" and the answer to #4 is unequivocally "nothing", you are free to propose a commit if you deem it reasonable, although only on the dev branch and always with explicit consent. All other outcomes of the review and branches of the codebase require explicit instruction to commit.
