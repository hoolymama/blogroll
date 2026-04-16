import Link from "next/link";
import config from "../../site.config.js";

const LinkTo = ({ href, children, newTab = false, ...props }) => {
  const targetProps = newTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={href}
      style={{ color: config.colors.link, textDecoration: "none", fontWeight: 700 }}
      {...targetProps}
      {...props}
    >
      {children}
    </Link>
  );
};

export default LinkTo;
