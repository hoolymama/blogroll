"use client";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import { Box, Link } from "@mui/material";
import config from "../../site.config.js";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  twitter: XIcon,
  // To add more platforms (vimeo, artstation, imdb), add SVG icon
  // components here and import them above. MUI only ships github,
  // linkedin, and X (twitter) icons.
};

const style = {
  footer: {
    backgroundColor: (theme) => theme.palette.background.default,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderTop: (theme) => `1px solid ${theme.palette.border.dark}`,
  },
  socialIcons: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    my: 1,
  },
  iconLink: {
    color: "primary.main",
    "&:hover": { color: "primary.dark" },
  },
  icon: {
    fontSize: "1.2rem",
  },
};

const Footer = () => {
  const socials = config.socials || {};

  return (
    <Box component="footer" sx={style.footer}>
      <Box sx={style.socialIcons}>
        {Object.entries(socials).map(([key, url]) => {
          const Icon = iconMap[key];
          if (!Icon || !url) return null;
          return (
            <Link key={key} href={url} target="_blank" rel="noopener" sx={style.iconLink}>
              <Icon sx={style.icon} />
            </Link>
          );
        })}
      </Box>
    </Box>
  );
};

export default Footer;
