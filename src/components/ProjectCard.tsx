"use client";

import { Carousel, Column, Heading, Row, SmartLink, Tag, Text } from "@once-ui-system/core";
import { ProjectMedia } from "@/components/ProjectMedia";

interface ProjectCardProps {
  images: string[];
  title: string;
  description: string;
  tag?: string;
  link: string;
  mediaSrc?: string;
  mediaAlt?: string;
  mediaHref?: string;
  mediaCaption?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  images = [],
  title,
  description,
  tag,
  link,
  mediaSrc,
  mediaAlt,
  mediaHref,
  mediaCaption,
}) => {
  return (
    <Column fillWidth fillHeight gap="m">
      {mediaSrc ? (
        <ProjectMedia
          src={mediaSrc}
          label={title}
          alt={mediaAlt}
          href={mediaHref}
          caption={mediaCaption ?? "Click to preview"}
        />
      ) : (
        images.length > 0 && (
          <Carousel
            aspectRatio="4 / 3"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            items={images.map((image) => ({
              slide: image,
              alt: title,
            }))}
          />
        )
      )}
      <Column fillWidth fillHeight paddingX="s" paddingTop="12" paddingBottom="24" gap="8">
        {tag && (
          <Row>
            <Tag size="s">{tag}</Tag>
          </Row>
        )}
        <Heading as="h2" wrap="balance" variant="heading-strong-s">
          {title}
        </Heading>
        {description?.trim() && (
          <Text wrap="balance" variant="body-default-xs" onBackground="neutral-weak">
            {description}
          </Text>
        )}
        {link && (
          <Row style={{ marginTop: "auto" }} paddingTop="8">
            <SmartLink
              suffixIcon="arrowUpRightFromSquare"
              style={{ margin: "0", width: "fit-content" }}
              href={link}
            >
              <Text variant="body-default-xs">View project</Text>
            </SmartLink>
          </Row>
        )}
      </Column>
    </Column>
  );
};
