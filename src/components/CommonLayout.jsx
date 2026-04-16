"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import MenuIcon from "@mui/icons-material/Menu";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import SearchBox from "@/components/SearchBox";
import config from "../../site.config.js";

const SIDEBAR_WIDTH = 200;

const navItems = [
  { slug: "", label: "Home", route: "/" },
  ...config.pages.map((p) => ({
    slug: p.slug,
    label: p.label,
    route: `/${p.slug}`,
    protected: !!p.password,
  })),
];

const NavList = ({ value, onNav }) => (
  <List sx={{ pt: 2 }}>
    {navItems.map((item, i) => (
      <ListItemButton
        key={item.slug}
        selected={value === i}
        onClick={() => onNav(i)}
        sx={{
          py: 0.75,
          "&.Mui-selected": {
            backgroundColor: "rgba(245, 131, 67, 0.1)",
          },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.05)",
          },
        }}
      >
        <ListItemText
          primary={item.label}
          slotProps={{
            primary: {
              sx: {
                color: value === i ? "primary.main" : "text.primary",
                fontWeight: value === i ? 600 : 400,
                fontSize: "0.9rem",
              },
            },
          }}
        />
        {item.protected && (
          <ListItemIcon sx={{ minWidth: "auto", ml: 1 }}>
            <LockOutlinedIcon
              sx={{ fontSize: 14, color: "text.secondary", opacity: 0.6 }}
            />
          </ListItemIcon>
        )}
      </ListItemButton>
    ))}
  </List>
);

const CommonLayout = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const getActiveIndex = () => {
    const index = navItems.findIndex((item) =>
      item.route === "/" ? pathname === "/" : pathname.startsWith(item.route)
    );
    return index >= 0 ? index : false;
  };

  const [value, setValue] = useState(getActiveIndex());

  useEffect(() => {
    setValue(getActiveIndex());
  }, [pathname]);

  const handleNav = (index) => {
    setValue(index);
    router.push(navItems[index].route);
    setDrawerOpen(false);
  };

  const sidebarContent = (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        height: "100%",
        borderRight: 1,
        borderColor: "border.dark",
        backgroundColor: "background.default",
      }}
    >
      <SearchBox />
      <NavList value={value} onNav={handleNav} />
    </Box>
  );

  return (
    <Box sx={sx.container}>
      {isMobile ? (
        <>
          <Box sx={sx.mobileNav}>
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ color: "text.primary" }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ color: "primary.main", fontWeight: 600, fontSize: "0.9rem", ml: 1 }}>
              {value !== false ? navItems[value].label : ""}
            </Box>
          </Box>
          <Drawer
            anchor="left"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            PaperProps={{
              sx: {
                backgroundColor: "background.default",
                borderRight: 1,
                borderColor: "border.dark",
                width: SIDEBAR_WIDTH,
              },
            }}
          >
            <SearchBox onNavigate={() => setDrawerOpen(false)} />
            <NavList value={value} onNav={handleNav} />
          </Drawer>
        </>
      ) : null}
      <Box sx={sx.center}>
        {!isMobile && sidebarContent}
        <Box sx={sx.mainContent}>{children}</Box>
      </Box>
      <Footer />
    </Box>
  );
};

const sx = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: (theme) => theme.palette.background.default,
  },
  mobileNav: {
    display: "flex",
    alignItems: "center",
    px: 1,
    py: 0.5,
  },
  center: {
    display: "flex",
    flexDirection: "row",
    flex: 1,
    overflowY: "hidden",
  },
  mainContent: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    width: "100%",
    backgroundColor: (theme) => theme.palette.background.default,
    overflowY: "auto",
    px: { xs: 1, sm: 2 },
  },
};

export default CommonLayout;
