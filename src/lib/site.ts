/**
 * The site's name, description and address. Edit this file for a new project: page titles, link
 * previews, the social image and canonical URLs all come from here.
 */

// Set by Vercel at build time: the project's production domain, without https://
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Fullstack Template",
  description: "An opinionated Next.js starter.",
  // To fix the address yourself, replace this with a string: "https://example.com"
  url: vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000",
};
