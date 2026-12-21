import { Link } from "gatsby";
import React from "react";

const ContentLink = ({ href, children, ...rest }) =>
  href.startsWith("/") ? (
    <Link to={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" {...rest}>
      {children}
    </a>
  );

export default ContentLink;
