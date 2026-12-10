"use client";

import { Carousel, Column, Heading, Row, SmartLink, Tag, Text } from "@once-ui-system/core";

interface ProjectCardProps {
  images: string[];
  title: string;
  description: string;
  tag?: string;
  link: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  images = [],
  title,
  description,
  tag,
  link,
}) => {
  return (
    <Column fillWidth fillHeight gap="m">
      {images.length > 0 && (
        <Carousel
          aspectRatio="4 / 3"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          items={images.map((image) => ({
            slide: image,
            alt: title,
          }))}
        />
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
