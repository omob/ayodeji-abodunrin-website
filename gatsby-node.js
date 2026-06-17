const path = require("path");

const availableTypesWithPages = ["portfolios", "blogs"];

exports.createPages = async ({ graphql, actions }) => {
  const { createPage, createRedirect } = actions;
  const { data } = await graphql(`
    {
      portfolios: allMarkdownRemark {
        nodes {
          frontmatter {
            slug
            type
          }
        }
      }
    }
  `);

  data.portfolios.nodes.forEach(portfolio => {
    const type = portfolio.frontmatter.type;
    if (!availableTypesWithPages.includes(type)) return;
    createPage({
      path: `/${type}/${portfolio.frontmatter.slug}`,
      component: path.resolve(`src/templates/${type}-detail.js`),
      context: {
        slug: portfolio.frontmatter.slug,
      },
    });
  });

  const legacyRedirects = [
    { fromPath: "/portfolios", toPath: "/work" },
    { fromPath: "/portfolios/", toPath: "/work" },
    { fromPath: "/work-history", toPath: "/work" },
    { fromPath: "/work-history/", toPath: "/work" },
    { fromPath: "/hobbies", toPath: "/" },
    { fromPath: "/hobbies/", toPath: "/" },
  ];

  legacyRedirects.forEach(({ fromPath, toPath }) => {
    createRedirect({ fromPath, toPath, isPermanent: true, redirectInBrowser: true });
  });
};
