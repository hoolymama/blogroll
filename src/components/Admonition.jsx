"use client";

import { Box, Typography } from "@mui/material";

const Admonition = ({ title = "Note", children }) => {
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paperShade,
        borderLeft: (theme) => `4px solid ${theme.palette.primary.main}`,
        p: 2,
        my: 3,
        borderRadius: 1,
      }}
    >
      <Typography
        variant="h6"
        sx={{ color: (theme) => theme.palette.primary.main, mb: 1 }}
      >
        {title}
      </Typography>
      <Typography variant="body1" component="div">{children}</Typography>
    </Box>
  );
};

export default Admonition;
