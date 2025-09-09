import { Footer } from "./components/Footer";
import { ProfileHeader } from "./components/ProfileHeader";
import { LinkButton } from "./components/ProfileHeader/LinkButton";
import { Links } from "./styles/data/Links";
import { LinksContainer, MainContainer } from "./styles/pages/Home/home.style";

export function App() {
  return (
    <>
      <MainContainer>
        <ProfileHeader />
        <LinksContainer>
          {Links.map(({ id, link, text }) => (
            <LinkButton key={id} link={link} text={text} />
          ))}
        </LinksContainer>
        <Footer />
      </MainContainer>
    </>
  );
}
