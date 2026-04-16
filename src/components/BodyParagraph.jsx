import { Box, Typography } from "@mui/material";

const BodyParagraph = ({ children, variant = "body1", mb = 2 }) => {
  return (
    <Box sx={{ mb }}>
      <Typography variant={variant} component="p" gutterBottom>
        {children}
      </Typography>
    </Box>
  );
};

export default BodyParagraph;
