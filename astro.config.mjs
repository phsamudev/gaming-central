// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightSidebarTopics from "starlight-sidebar-topics";
import rehypeBaseLinks from "./src/plugins/rehype-base-links.mjs";

// Served by GitHub Pages at https://phsamudev.github.io/gaming-central/
const base = "/gaming-central";

export default defineConfig({
  site: "https://phsamudev.github.io",
  base,
  markdown: { rehypePlugins: [[rehypeBaseLinks, { base }]] },
  integrations: [
    starlight({
      title: "Gaming Central",
      customCss: ["./src/styles/custom.css"],
      plugins: [
        // One topic per game. Each game gets its own sidebar shape.
        starlightSidebarTopics(
          [
            {
              label: "Pokémon Unbound",
              link: "/pokemon-unbound/",
              icon: "star",
              items: [
                { label: "Overview", link: "/pokemon-unbound/" },
                { label: "Progression", link: "/pokemon-unbound/progression/" },
                { label: "Team & movesets", link: "/pokemon-unbound/team/" },
                { label: "Type matchups", link: "/pokemon-unbound/matchups/" },
              ],
            },
            {
              label: "Pokémon HeartGold",
              link: "/pokemon-heartgold/",
              icon: "star",
              items: [
                { label: "Overview", link: "/pokemon-heartgold/" },
                { label: "Team & movesets", link: "/pokemon-heartgold/team/" },
                {
                  label: "Walkthrough",
                  items: [
                    { label: "Johto", link: "/pokemon-heartgold/walkthrough/johto/" },
                    { label: "Kanto", link: "/pokemon-heartgold/walkthrough/kanto/" },
                    { label: "Postgame", link: "/pokemon-heartgold/walkthrough/postgame/" },
                  ],
                },
              ],
            },
          ],
          { exclude: ["/"] },
        ),
      ],
    }),
  ],
});
