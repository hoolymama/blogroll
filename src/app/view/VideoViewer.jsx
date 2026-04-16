"use client";

const VideoViewer = ({ src }) => {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <video
        src={src}
        controls
        autoPlay
        playsInline
        style={{ maxWidth: "100vw", maxHeight: "100vh" }}
      />
    </div>
  );
};

export default VideoViewer;
