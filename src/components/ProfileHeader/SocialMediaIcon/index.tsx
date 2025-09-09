import type { ReactElement } from "react";
import { SocialMediaLink } from "../../../styles/components/ProfileHeader/SocialMediaIcon/SocialMediaIcon";

interface SocialmediaIconProps {
  link: string;
  icon: ReactElement;
}

export function SocialMediaIcon({ link, icon }: SocialmediaIconProps) {
  return (
    <SocialMediaLink href={link} target="_blank">
      {icon}
    </SocialMediaLink>
  );
}
