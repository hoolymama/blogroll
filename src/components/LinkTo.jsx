import Link from "next/link";

const LinkTo = ({ href, children, newTab = false, ...props }) => {
  const targetProps = newTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={href}
      style={{ color: "#05d3c3", textDecoration: "none", fontWeight: 700 }}
      {...targetProps}
      {...props}
    >
      {children}
    </Link>
  );
};

export default LinkTo;
