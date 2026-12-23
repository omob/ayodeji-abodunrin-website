import { graphql, Link } from "gatsby";
import React from "react";
import styled from "styled-components";
import Layout from "../components/layout";
import Seo from "../components/seo";

const SectionWrapper = styled.section`
  padding-left: 10%;
  padding-right: 10%;
  padding-top: 4em;
  padding-bottom: 4em;

  h4 {
    font-weight: normal;
  }

  a {
    color: inherit;
  }
  @media (max-width: 768px) {
    ${"" /* p {
      font-size: 1.26em;
    } */}
  }
`;

const HeaderBanner = styled(SectionWrapper)`
  height: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;

  h1 {
    font-size: 4em;
    margin-bottom: 0px;
    font-weight: bolder;

    @media (max-width: 768px) {
      font-size: 3em;
    }
  }
`;
const Content = styled(SectionWrapper)`
  padding-top: 0;
  height: contain;
  font-size: 16px;

  > * {
    max-width: 680px;
  }

  p,
  li {
    font-family: Charter, "Bitstream Charter", "Sitka Text", Cambria, Georgia,
      serif;
    font-size: 20px;
    line-height: 1.7;
    color: #e6e6e6;
  }

  li {
    margin-bottom: 0.4em;
  }

  h2,
  h3,
  h4 {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      "Helvetica Neue", sans-serif;
    font-weight: 700;
    line-height: 1.3;
    margin: 2em 0 0.6em;
  }

  h2 {
    font-size: 28px;
  }

  h3 {
    font-size: 22px;
  }

  h4 {
    font-size: 20px;
  }

  a {
    text-underline-offset: 0.15em;
  }

  @media (max-width: 768px) {
    p,
    li {
      font-size: 18px;
    }

    h2 {
      font-size: 24px;
    }

    h3 {
      font-size: 20px;
    }
  }

  table th,
  table td {
    vertical-align: top;
    border-bottom: 1px solid #2a2a2a;
  }

  table th {
    color: #888;
    font-size: 14px;
    line-height: 1.4;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  table td {
    font-size: 16px;
    line-height: 1.4;
  }

  table td:first-child {
    font-weight: bold;
  }

  @media (max-width: 767px) {
    table thead {
      display: none;
    }

    table,
    table tbody,
    table tr,
    table td {
      display: block;
    }

    table td {
      padding: 0;
      border-bottom: none;
    }

    table tr {
      padding: 0.8em 0;
      border-bottom: 1px solid #2a2a2a;
    }

    table td:last-child {
      color: #888;
    }
  }

  @media (min-width: 768px) {
    table td {
      font-size: 18px;
      line-height: 1.5;
    }
  }

  code {
    background-color: #2c1d1d;
  }
`;

const BreadCrumbs = styled.div`
  color: gray;
  font-weight: 300;
  font-size: 1.2em;
  position: relative;
  top: 20px;
  a {
    color: inherit;
    transition: 0.5s ease;
  }

  a:hover {
    background-color: ${({ theme }) => theme.text};
    color: ${({ theme }) => theme.bodyBg};
  }
`;

const BlogDetail = ({ data: { blog } }) => {
  return (
    <Layout>
      <Seo
        title={blog.frontmatter.title}
        description={blog.frontmatter.description}
        image={blog.frontmatter.ogImage}
      />

      <HeaderBanner>
        <h1>{blog.frontmatter.title}</h1>
        <BreadCrumbs>
          <Link to="/">Home</Link> {">"} <Link to="/blogs"> Blogs </Link>
          {">"} {blog.frontmatter.title}
        </BreadCrumbs>
      </HeaderBanner>
      <Content dangerouslySetInnerHTML={{ __html: blog.html }} />
    </Layout>
  );
};

export const query = graphql`
  query GetSingleBlog($slug: String) {
    blog: markdownRemark(frontmatter: { slug: { eq: $slug } }) {
      frontmatter {
        slug
        stack
        title
        description
        ogImage
      }
      html
    }
  }
`;

export default BlogDetail;
