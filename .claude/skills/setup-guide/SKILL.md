---
name: setup-guide
description: Start a new game companion in the Gaming Central local browser library through game-specific research and a back-and-forth conversation. Existing companions are edited through ordinary requests.
---

# Set up a game guide

## Open the guide

Use the game title and any platform or edition supplied in the request. Ask for clarification if the title is missing or different releases would change the answer. Check the local library and guide files for a match. If the guide already exists, point to it and handle any requested changes as an ordinary edit. Preserve the existing entry.

For a new title, follow "Adding or changing a guide" in `AGENTS.md`: a folder under `src/content/docs/<game-slug>/`, a topic with its own sidebar in `astro.config.mjs`, and a `LinkCard` on the library home page. Reuse the components listed there (checklists, progress, Starlight asides, tabs, cards) before writing new ones. Put game-specific components in their own subfolder of `src/components/`.

## Research and discuss

Research the specific game and release before proposing content. Use what you learn to ask a focused opening question about what the player wants at hand. For example, if the game supports several distinct play styles, ask which one they want help with and explain how that choice would shape the guide. Follow their answer and research further as needed. When reliable information is scarce, tell the player what is known and leave unresolved details open.

Let the conversation determine the pages, navigation, level of detail, and any interactive features. A player asking for a quick reference might want a single table. Another might want a searchable collection or a browser editor. Let each game's needs drive those choices. Include links when they are part of the requested content, such as a favorite walkthrough. Source lists are optional.

## Save each settled decision

As soon as the player chooses what to include, write it into the actual guide, even if other questions are still open. A clear choice is enough to save. If they are weighing alternatives, keep discussing them or ask whether to save one. Keep related entries and links consistent as the guide grows.

Run `npm run build` and check that it finishes without errors. Check that the saved content is reachable from the library and its sidebar, that any new interaction works, and that the pages read well at phone width. Give the player the local URL of the page you changed (http://localhost:4321/...). Keep the guide in project files so another agent can read and extend it in a fresh conversation.
