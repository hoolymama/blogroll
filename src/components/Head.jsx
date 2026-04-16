import { Typography } from "@mui/material";

const Head = ({ children, level = 4, id, gutterBottom = true, ...props }) => {
  const headingId =
    id ||
    (typeof children === "string"
      ? children.toLowerCase().replace(/\s+/g, "-")
      : undefined);

  return (
    <Typography
      variant={`h${level}`}
      component={`h${level}`}
      id={headingId}
      gutterBottom={gutterBottom}
      {...props}
    >
      {children}
    </Typography>
  );
};

export default Head;
