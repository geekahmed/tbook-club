import type { NextConfig } from "next";

/**
 * The site is exported as plain static files (HTML, CSS, JS) so it can be
 * hosted on GitHub Pages. That means no API routes and no custom response
 * headers: see README.md ("Hosting on GitHub Pages").
 *
 * NEXT_PUBLIC_BASE_PATH is "" for a custom domain, or "/<repository-name>"
 * for a project site at https://<owner>.github.io/<repository-name>/.
 * The GitHub workflow sets it for you.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "");
if (basePath !== "" && !/^\/[A-Za-z0-9._-]+$/.test(basePath)) {
  throw new Error(`NEXT_PUBLIC_BASE_PATH must look like "/my-repo" (got "${basePath}").`);
}

const nextConfig: NextConfig = {
  output: "export",
  // /privacy/ -> privacy/index.html, which GitHub Pages serves without surprises.
  trailingSlash: true,
  basePath: basePath || undefined,
  poweredByHeader: false,
  reactStrictMode: true,
  // The image optimiser needs a server. Photos should be resized before they are added.
  images: { unoptimized: true },
  // Several root layouts (Arabic at /, English at /en/) need one shared 404 page.
  experimental: { globalNotFound: true },
};

export default nextConfig;
