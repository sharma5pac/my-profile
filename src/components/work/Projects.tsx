import { getPosts } from "@/utils/utils";
import { Grid } from "@once-ui-system/core";
import { ProjectCard } from "@/components";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
}

// 16:9 media slots for the learning projects. Missing files render a placeholder.
const mediaSlots: Record<string, string> = {
  "dark-gpt": "/projects/darkgpt.png",
  "muyondo-av": "/projects/muyondoav.png",
  "web-api-security-exercises": "/projects/web-security.png",
  "web-development-projects": "/projects/web-dev.png",
};

export function Projects({ range, exclude }: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", "projects"]);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Grid
      fillWidth
      gap="24"
      marginBottom="40"
      paddingX="l"
      columns="4"
      m={{ columns: "2" }}
      s={{ columns: "1" }}
    >
      {displayedProjects.map((post) => (
        <ProjectCard
          key={post.slug}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          tag={post.metadata.tag}
          link={post.metadata.link || ""}
          mediaSrc={mediaSlots[post.slug]}
          mediaAlt={`${post.metadata.title} project preview`}
          mediaHref={post.metadata.link || undefined}
        />
      ))}
    </Grid>
  );
}
