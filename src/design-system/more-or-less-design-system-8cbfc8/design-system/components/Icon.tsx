import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import "./Icon.css";

const iconSources = import.meta.glob<string>("../../assets/icons/*.svg", {
  eager: true, query: "?url", import: "default",
});

export type IconName = "back" | "bolt" | "calendar" | "check" | "chevronRight" | "close" | "contrast" | "copy" | "cutthroat" | "deck" | "duel" | "edit" | "email" | "error" | "flag" | "flame" | "forward" | "gift" | "heart" | "history" | "info" | "keyboard" | "lock" | "mic" | "motionOff" | "music" | "musicOff" | "mute" | "notifications" | "party" | "partyPopper" | "people" | "person" | "personAdd" | "play" | "profile" | "replay" | "school" | "screenReader" | "search" | "settings" | "share" | "shield" | "soundOff" | "soundOn" | "textSize" | "timer" | "trending" | "trophy" | "unmute" | "vault" | "verified" | "vibration" | "visibility" | "visibilityOff" | "warning";
export type IconSize = "sm" | "md" | "lg";

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Bundled More or Less glyph. */
  name: IconName;
  /** Token-backed size. */
  size?: IconSize;
  /** Accessible name; omit for decorative icons. */
  title?: string;
}

/** A bundled single-ink brand icon that inherits the section's text color. */
export const Icon = forwardRef<HTMLSpanElement, IconProps>(
  ({ name, size = "md", title, className, style, ...props }, ref) => {
    const source = iconSources[`../../assets/icons/${name}.svg`];
    const assetStyle = { "--ds-icon-source": `url("${source ?? ""}")`, ...style } as CSSProperties;
    return <span ref={ref} role={title ? "img" : undefined} aria-label={title}
      aria-hidden={title ? undefined : true} className={cn("ds-icon", `ds-icon--${size}`, className)}
      style={assetStyle} {...props} />;
  },
);
Icon.displayName = "Icon";
