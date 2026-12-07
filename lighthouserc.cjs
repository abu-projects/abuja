module.exports = {
  ci: {
    collect: {
      staticDistDir: "dist-local",
      url: ["/", "/en.html"],
      numberOfRuns: 2,
      settings: {
        // The artifact check validates robots.txt, including the discovery extension.
        skipAudits: ["robots-txt"],
        onlyCategories: ["performance", "accessibility", "seo"],
        chromeFlags: "--headless --disable-gpu",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.85, aggregationMethod: "median" }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "largest-contentful-paint": ["warn", { maxNumericValue: 2500, aggregationMethod: "median" }],
        "cumulative-layout-shift": ["warn", { maxNumericValue: 0.1, aggregationMethod: "median" }],
      },
    },
    upload: { target: "filesystem", outputDir: ".local-checks/seo/lhci" },
  },
};
