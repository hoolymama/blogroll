import { Box, Typography } from "@mui/material";
import Image from "next/image";

const Quotation = ({ quote, author }) => {
  return (
    <Box
      sx={{
        position: "relative",
        my: 4,
        mx: 4,
        p: 3,
        borderRadius: "16px",
        backgroundColor: "rgba(255, 255, 255, 0.06)",
      }}
    >
      <Box sx={{ position: "absolute", top: 0, left: 0, width: 70, height: 70, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Box sx={{ opacity: 0.06, width: 60, height: 60 }}>
          <Image src="/svg/quote-right.svg" alt="" width={60} height={60} />
        </Box>
      </Box>
      <Typography variant="body1" sx={{ fontWeight: "bold", fontStyle: "italic", pl: 4 }} color="primary.dark">
        {quote}
      </Typography>
      <Box sx={{ position: "absolute", bottom: 0, right: 0, width: 70, height: 70, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Box sx={{ opacity: 0.06, width: 60, height: 60 }}>
          <Image src="/svg/quote-left.svg" alt="" width={60} height={60} />
        </Box>
      </Box>
      <Typography variant="subtitle2" sx={{ textAlign: "right", mt: 1, fontStyle: "italic" }}>
        {author}
      </Typography>
    </Box>
  );
};

export default Quotation;
