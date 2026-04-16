import VideoViewer from "./VideoViewer";

const ViewPage = async ({ searchParams }) => {
  const params = await searchParams;
  const src = typeof params?.src === "string" ? params.src : null;
  if (!src) return null;
  return <VideoViewer src={src} />;
};

export default ViewPage;
