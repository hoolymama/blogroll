import ThemeRegistry from "@/components/ThemeRegistry";
import CommonLayout from "@/components/CommonLayout";
import config from "../../site.config.js";
import "./globals.css";

const fontsUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(config.fonts.heading)}:wght@400;500;600;700&family=${encodeURIComponent(config.fonts.body)}:wght@400;500;700&display=swap`;

export const metadata = {
  title: config.title,
  description: config.bio,
};

const RootLayout = ({ children }) => {
  return (
    <html
      lang="en"
      style={{ margin: 0, padding: 0, height: "100%", overflow: "hidden" }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={fontsUrl} rel="stylesheet" />
        <style>{`
          :root {
            --font-heading: '${config.fonts.heading}', sans-serif;
            --font-body: '${config.fonts.body}', sans-serif;
          }
        `}</style>
      </head>
      <body style={{ height: "100%", margin: 0, padding: 0, fontFamily: `'${config.fonts.body}', sans-serif` }}>
        <ThemeRegistry>
          <CommonLayout>
            {children}
          </CommonLayout>
        </ThemeRegistry>
      </body>
    </html>
  );
};

export default RootLayout;
