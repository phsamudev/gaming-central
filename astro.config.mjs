// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightSidebarTopics from "starlight-sidebar-topics";

export default defineConfig({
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
          ],
          { exclude: ["/"] },
        ),
      ],
    }),
  ],
});
