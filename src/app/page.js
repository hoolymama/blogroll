import { Box, Typography, Card, CardContent, CardActionArea } from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import Article from "@/components/Article";
import config from "../../site.config.js";
import { getAllFrontmatter } from "@/lib/mdx";

const HomePage = () => {
  const allFrontmatter = getAllFrontmatter();
  const frontmatterMap = Object.fromEntries(
    allFrontmatter.map((fm) => [fm.slug, fm])
  );

  return (
    <Article>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          alignItems: "center",
          justifyContent: "center",
          mt: 2,
        }}
      >
        {config.avatar && (
          <Image
            src={config.avatar}
            alt={config.name}
            width={200}
            height={200}
            style={{
              borderRadius: "50%",
              objectFit: "cover",
              width: 200,
              height: 200,
            }}
          />
        )}
        <Typography variant="h2">{config.name}</Typography>
        <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 600 }}>
          {config.bio}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "100%",
            maxWidth: 600,
            mt: 2,
          }}
        >
          {config.pages.map((page) => {
            const fm = frontmatterMap[page.slug];
            return (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                style={{ textDecoration: "none" }}
              >
                <Card>
                  <CardActionArea>
                    <CardContent>
                      <Typography variant="h5" sx={{ color: "primary.main" }}>
                        {fm?.title || page.label}
                      </Typography>
                      {fm?.description && (
                        <Typography variant="body2" sx={{ mt: 0.5 }}>
                          {fm.description}
                        </Typography>
                      )}
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Link>
            );
          })}
        </Box>
      </Box>
    </Article>
  );
};

export default HomePage;
