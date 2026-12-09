"use client";

import { DoodleBlobAvatar } from "@/components/doodle/doodle-blob-avatar";
import { getComponentRoundness } from "@/lib/theme";

interface AvatarProps {
  name: string | null | undefined;
  loginName: string;
  imageUrl?: string;
  size?: "small" | "base" | "large";
  shadow?: boolean;
}

export function getInitials(name: string, loginName: string) {
  if (name) {
    const split = name.split(" ");
    return split[0].charAt(0) + (split[1] ? split[1].charAt(0) : "");
  }

  const username = loginName.split("@")[0];
  let separator = "_";
  if (username.includes("-")) {
    separator = "-";
  }
  if (username.includes(".")) {
    separator = ".";
  }
  const split = username.split(separator);
  return split[0].charAt(0) + (split[1] ? split[1].charAt(0) : "");
}

function getAvatarRoundness(): string {
  return getComponentRoundness("avatar");
}

export function Avatar({ size = "base", name, loginName, imageUrl, shadow }: AvatarProps) {
  const avatarRoundness = getAvatarRoundness();

  if (imageUrl) {
    return (
      <div
        className={`pointer-events-none flex h-full w-full flex-shrink-0 cursor-default items-center justify-center overflow-hidden ${avatarRoundness} ${
          shadow ? "shadow" : ""
        } ${
          size === "large"
            ? "h-20 w-20"
            : size === "base"
              ? "h-[38px] w-[38px]"
              : size === "small"
                ? "!h-[32px] !w-[32px]"
                : "h-12 w-12"
        }`}
      >
        <img
          height={48}
          width={48}
          alt="avatar"
          className={`border-divider-light dark:border-divider-dark h-full w-full border object-cover ${avatarRoundness}`}
          src={imageUrl}
        />
      </div>
    );
  }

  return (
    <DoodleBlobAvatar
      loginName={loginName}
      name={name}
      size={size}
      className={shadow ? "shadow" : ""}
    />
  );
}
