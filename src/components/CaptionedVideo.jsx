"use client";

import { useState, useRef, useEffect } from "react";
import { Box, Typography, IconButton, Link } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import ReplayIcon from "@mui/icons-material/Replay";
import FullscreenIcon from "@mui/icons-material/Fullscreen";

const CaptionedVideo = ({ src, size = 500, alt, caption, showFullSizeLink = true }) => {
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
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

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.webkitEnterFullscreen) {
      el.webkitEnterFullscreen();
    } else if (el.requestFullscreen) {
      el.requestFullscreen();
    }
  };

  useEffect(() => {
    const el = videoRef.current;
    const onTimeUpdate = () => setCurrentTime(el.currentTime);
    el?.addEventListener("timeupdate", onTimeUpdate);
    return () => el?.removeEventListener("timeupdate", onTimeUpdate);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(
        !!(document.fullscreenElement || document.webkitFullscreenElement)
      );
    };
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("webkitfullscreenchange", onFsChange);
    };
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
        controls={isFullscreen}
        playsInline
        style={{ width: "100%", maxWidth: size, height: "auto" }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={isFullscreen ? undefined : handlePlayPause}
      />
      {!isFullscreen && (
        <Box
          sx={{
            position: "absolute",
            bottom: "30px",
            display: "flex",
            justifyContent: "center",
            width: "200px",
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
          <IconButton onClick={handleFullscreen} aria-label="Enter fullscreen">
            <FullscreenIcon sx={{ color: "primary.main", fontSize: "2rem" }} />
          </IconButton>
        </Box>
      )}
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
      {showFullSizeLink && (
        <Link
          href={`/view?src=${encodeURIComponent(src)}`}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ fontSize: "0.75rem", color: "primary.main", mt: 0.5 }}
        >
          View at actual size
        </Link>
      )}
    </Box>
  );
};

export default CaptionedVideo;
