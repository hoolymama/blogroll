"use client";

import { useState, useRef, useEffect } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import ReplayIcon from "@mui/icons-material/Replay";

const CaptionedVideo = ({ src, size = 500, alt, caption }) => {
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef(null);

  const handlePlayPause = () => {
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const handleRewind = () => {
    videoRef.current.currentTime = 0;
  };

  useEffect(() => {
    const el = videoRef.current;
    const onTimeUpdate = () => setCurrentTime(el.currentTime);
    el?.addEventListener("timeupdate", onTimeUpdate);
    return () => el?.removeEventListener("timeupdate", onTimeUpdate);
  }, []);

  const isAtBeginning = currentTime < 0.5;

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        mb: 3,
      }}
    >
      <video
        ref={videoRef}
        src={src}
        width={size}
        style={{ width: "100%", maxWidth: size, height: "auto" }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={handlePlayPause}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "30px",
          display: "flex",
          justifyContent: "center",
          width: "140px",
          backgroundColor: "rgba(0,0,0,0.3)",
          borderRadius: "50px",
        }}
      >
        <IconButton onClick={handleRewind} disabled={isAtBeginning}>
          <ReplayIcon
            sx={{
              color: isAtBeginning ? "rgba(63, 81, 181, 0.4)" : "primary.main",
              fontSize: "2rem",
            }}
          />
        </IconButton>
        <IconButton onClick={handlePlayPause}>
          {playing ? (
            <PauseIcon sx={{ color: "primary.main", fontSize: "2rem" }} />
          ) : (
            <PlayArrowIcon sx={{ color: "primary.main", fontSize: "2rem" }} />
          )}
        </IconButton>
      </Box>
      {caption && (
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            textAlign: "center",
            width: "70%",
            mt: 1,
          }}
        >
          {caption}
        </Typography>
      )}
    </Box>
  );
};

export default CaptionedVideo;
