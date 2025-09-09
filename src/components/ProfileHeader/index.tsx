import { IoLogoInstagram } from "react-icons/io";
import {
  ProfileContainer,
  SocialMediaIconContainer,
} from "../../styles/components/ProfileHeader/ProfileHeader";
import { SocialMediaIcon } from "./SocialMediaIcon";
import { AiOutlineFacebook } from "react-icons/ai";
import { SlSocialGithub } from "react-icons/sl";
import { TbBrandLinkedin } from "react-icons/tb";

export function ProfileHeader() {
  return (
    <ProfileContainer>
      <img src="/lp_logo.jpeg" alt="logo" />
      <h2>Léo Proença Tattoo</h2>
      <p>Tatuador | Ilustrador | Desinger</p>
      <SocialMediaIconContainer>
        <SocialMediaIcon
          link="https://www.instagram.com/leoproenca.tattoo/"
          icon={<IoLogoInstagram />}
        />
        <SocialMediaIcon link="#" icon={<SlSocialGithub />} />
        <SocialMediaIcon link="#" icon={<TbBrandLinkedin />} />
        <SocialMediaIcon
          link="https://www.facebook.com/leoproencatattoo/"
          icon={<AiOutlineFacebook />}
        />
      </SocialMediaIconContainer>
    </ProfileContainer>
  );
}
