import { Box } from "@mui/material";

const Article = ({ children, width = 900, sx = {} }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "100%",
        maxWidth: `${width}px`,
        margin: "auto",
        minHeight: "100%",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
};

export default Article;
