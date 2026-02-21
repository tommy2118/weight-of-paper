import fs from "fs";
import path from "path";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";
import cssnano from "cssnano";

export default function (eleventyConfig) {
  // ---------------------------------------------------------------------------
  // PASSTHROUGH COPIES
  // ---------------------------------------------------------------------------

  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/images": "assets/images" });

  // ---------------------------------------------------------------------------
  // CSS PROCESSING (Tailwind 4 via PostCSS)
  // ---------------------------------------------------------------------------

  const cssProcessor = postcss([
    tailwindcss(),
    ...(process.env.NODE_ENV === "production" ? [cssnano({ preset: "default" })] : []),
  ]);

  eleventyConfig.on("eleventy.before", async () => {
    const inputPath = path.resolve("./src/assets/css/main.css");
    const outputPath = "./dist/assets/css/main.css";
    const outputDir = path.dirname(outputPath);

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const cssContent = fs.readFileSync(inputPath, "utf8");
    const result = await cssProcessor.process(cssContent, {
      from: inputPath,
      to: outputPath,
    });

    fs.writeFileSync(outputPath, result.css);

    if (result.map) {
      fs.writeFileSync(`${outputPath}.map`, result.map.toString());
    }
  });

  // ---------------------------------------------------------------------------
  // WATCH TARGETS
  // ---------------------------------------------------------------------------

  eleventyConfig.addWatchTarget("./src/assets/css/");
  eleventyConfig.addWatchTarget("./src/assets/js/");

  // ---------------------------------------------------------------------------
  // FILTERS
  // ---------------------------------------------------------------------------

  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  eleventyConfig.addFilter("isoDate", (dateObj) => {
    return new Date(dateObj).toISOString();
  });

  // ---------------------------------------------------------------------------
  // SHORTCODES
  // ---------------------------------------------------------------------------

  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  // ---------------------------------------------------------------------------
  // CONFIGURATION
  // ---------------------------------------------------------------------------

  return {
    dir: {
      input: "src",
      output: "dist",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.GITHUB_ACTIONS ? "/weight-of-paper/" : "/",
  };
}
