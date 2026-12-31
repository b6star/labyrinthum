import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Labyrinthum",
  version: packageJson.version,
  copyright: `© ${currentYear}, Labyrinthum.`,
  meta: {
    title: "Labyrinthum — Bug Bounty Console",
    description: "Console for the LLM-driven autonomous penetration testing system",
  },
};
