"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const UnlockForm = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const section = params.get("section") || "";
  const redirect = params.get("redirect") || `/${section}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    setLoading(true);

    const res = await fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ section, password }),
    });

    if (res.ok) {
      router.push(redirect);
    } else {
      setError(true);
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        px: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: 360,
          width: "100%",
        }}
      >
        <LockOutlinedIcon sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
        <Typography variant="h5" sx={{ mb: 1 }}>
          Protected section
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, textAlign: "center" }}>
          Enter the password to access this content.
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
          <TextField
            fullWidth
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            error={error}
            helperText={error ? "Wrong password" : " "}
            autoFocus
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": {
                "& .MuiInputBase-input": { padding: "10px 14px" },
              },
            }}
          />
          <Button
            type="submit"
            fullWidth
            variant="outlined"
            disabled={loading || !password}
            sx={{
              color: "primary.main",
              borderColor: "primary.main",
              "&:hover": {
                borderColor: "primary.brighter",
                backgroundColor: "rgba(245, 131, 67, 0.08)",
              },
            }}
          >
            {loading ? "Unlocking..." : "Unlock"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default UnlockForm;
