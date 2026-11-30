export default {
  devIndicators: false,
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  output: process.env.STATIC_EXPORT === "true" ? "export" : undefined,
};
