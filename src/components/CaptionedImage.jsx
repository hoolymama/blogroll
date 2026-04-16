"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Box, Typography, Link } from "@mui/material";

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    mb: 3,
  },
  caption: {
    color: "text.secondary",
    alignSelf: "center",
    textAlign: "center",
    width: "70%",
  },
};

const CaptionedImage = ({
  src,
  alt,
  size = 500,
  caption = null,
  showFullSizeLink = true,
  border = false,
  ...props
}) => {
  const { sx, ...rest } = props;

  return (
    <Box sx={{ ...styles.container, ...sx }} {...rest}>
      <Box
        sx={{
          border: border
            ? (theme) => `1px solid ${theme.palette.border.dark}`
            : "none",
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={size}
          height={size}
          style={{
            height: "auto",
            objectFit: "contain",
            width: "100%",
            maxWidth: size,
          }}
        />
      </Box>
      {caption && (
        <Typography variant="caption" sx={styles.caption}>
          {caption}
        </Typography>
      )}
      {showFullSizeLink && (
        <Link
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            fontSize: "0.75rem",
            color: "primary.main",
          }}
        >
          View full size
        </Link>
      )}
    </Box>
  );
};

export default CaptionedImage;
