import { Circles } from "../components/Circles";
import { Page } from "../components/ui/Page";
import { Wordmark } from "../components/ui/Wordmark";
import { StatusBar } from "../components/ui/StatusBar";
import { MenuBox } from "../components/Menu/MenuBox";
import { OptionsBox } from "../components/Menu/OptionsBox";
import { ControllerIcon } from "../components/Menu/MenuComponents/ControllerIcon";
import { ControlButtons } from "../components/Menu/MenuComponents/ControlButtons";
import { PageLayout } from "../components/PageLayout";

const Menu = () => {
  return (
    <Page>
      <ControllerIcon />
      <Circles />
      <StatusBar />
      <PageLayout>
        <Wordmark
          size="clamp(2.4rem, 5vw, 5rem)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
        <MenuBox />
        <OptionsBox />
      </PageLayout>
      <ControlButtons />
    </Page>
  );
};

export default Menu;
