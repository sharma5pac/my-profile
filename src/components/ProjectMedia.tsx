"use client";

import { useEffect, useState } from "react";
import { Column, Icon, Media, Row, SmartLink, Text } from "@once-ui-system/core";
import styles from "./ProjectMedia.module.scss";

interface ProjectMediaProps {
  /** Public path to the image, e.g. /projects/darkgpt.png */
  src: string;
  /** Project name, used in the fallback placeholder and default alt text */
  label: string;
  /** Accessible description of the image */
  alt?: string;
  /** Optional external link shown over the media */
  href?: string;
  /** Optional caption shown on hover / focus */
  caption?: string;
}

/**
 * 16:9 media slot for a project card. Renders a click-to-enlarge image when the
 * file exists, and a stable placeholder card otherwise (same aspect ratio, so
 * no layout shift when the real image is added later).
 */
export const ProjectMedia: React.FC<ProjectMediaProps> = ({
  src,
  label,
  alt,
  href,
  caption,
}) => {
  const [status, setStatus] = useState<"checking" | "available" | "missing">("checking");

  useEffect(() => {
    let active = true;
    setStatus("checking");

    fetch(src, { method: "HEAD" })
      .then((response) => {
        if (active) setStatus(response.ok ? "available" : "missing");
      })
      .catch(() => {
        if (active) setStatus("missing");
      });

    return () => {
      active = false;
    };
  }, [src]);

  return (
    <Column
      className={styles.frame}
      fillWidth
      overflow="hidden"
      radius="m"
      border="neutral-alpha-weak"
      background="surface"
    >
      {status === "available" ? (
        <Media
          src={src}
          alt={alt ?? `${label} project preview`}
          aspectRatio="16 / 9"
          objectFit="cover"
          enlarge
          radius="m"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          style={{ aspectRatio: "16 / 9" }}
        />
      ) : (
        <Column
          fillWidth
          fillHeight
          horizontal="center"
          vertical="center"
          gap="8"
          role="img"
          aria-label={`Image placeholder for ${label}. Add an image at ${src}.`}
        >
          <Icon name="gallery" size="m" onBackground="brand-weak" />
          <Text variant="label-default-s" onBackground="neutral-strong">
            Add Image
          </Text>
          <Text variant="label-default-xs" onBackground="neutral-weak">
            {label}
          </Text>
        </Column>
      )}

      {(status === "available" && caption) || href ? (
        <Column className={styles.caption} gap="4" padding="8" background="surface" radius="s">
          {status === "available" && caption && (
            <Text variant="label-default-xs" onBackground="neutral-weak">
              {caption}
            </Text>
          )}
          {href && (
            <SmartLink
              href={href}
              suffixIcon="arrowUpRightFromSquare"
              style={{ margin: "0", width: "fit-content" }}
            >
              <Text variant="label-default-xs">View project</Text>
            </SmartLink>
          )}
        </Column>
      ) : null}
    </Column>
  );
};
