"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Fuse from "fuse.js";

const SearchBox = ({ onNavigate }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [fuse, setFuse] = useState(null);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const boxRef = useRef(null);

  useEffect(() => {
    const loadIndex = async () => {
      try {
        const res = await fetch("/data/search-index.json");
        const data = await res.json();
        setFuse(
          new Fuse(data, {
            keys: [
              { name: "title", weight: 2 },
              { name: "description", weight: 1.5 },
              { name: "text", weight: 1 },
            ],
            threshold: 0.3,
            ignoreLocation: true,
            minMatchCharLength: 2,
            includeMatches: true,
          })
        );
      } catch (e) {
        // Search index not available — silently degrade
      }
    };
    loadIndex();
  }, []);

  useEffect(() => {
    if (!fuse || !query.trim()) {
      setResults([]);
      return;
    }
    setResults(fuse.search(query).slice(0, 5));
  }, [query, fuse]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (slug) => {
    setQuery("");
    setOpen(false);
    router.push(`/${slug}`);
    onNavigate?.();
  };

  return (
    <Box ref={boxRef} sx={{ position: "relative", px: 1, pt: 2, pb: 1 }}>
      <TextField
        fullWidth
        size="small"
        placeholder="Search..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => query && setOpen(true)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 18, color: "text.secondary" }} />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            fontSize: "0.85rem",
            "& .MuiInputBase-input": { padding: "6px 8px" },
          },
        }}
      />
      {open && results.length > 0 && (
        <Box
          sx={{
            position: "absolute",
            top: "100%",
            left: 8,
            right: 8,
            zIndex: 1300,
            backgroundColor: "background.paper",
            border: 1,
            borderColor: "border.dark",
            borderRadius: 1,
            maxHeight: 300,
            overflowY: "auto",
          }}
        >
          {results.map((r) => (
            <Box
              key={r.item.slug}
              onClick={() => handleSelect(r.item.slug)}
              sx={{
                px: 2,
                py: 1,
                cursor: "pointer",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.05)" },
                borderBottom: 1,
                borderColor: "border.dark",
                "&:last-child": { borderBottom: 0 },
              }}
            >
              <Typography variant="body2" sx={{ color: "primary.main", fontWeight: 600, fontSize: "0.85rem" }}>
                {r.item.title}
              </Typography>
              {r.item.description && (
                <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
                  {r.item.description}
                </Typography>
              )}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default SearchBox;
