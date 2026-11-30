import { ControllerIcon } from "../components/Menu/MenuComponents/ControllerIcon";
import { StatusBar } from "../components/ui/StatusBar";
import { LibraryTitle } from "../components/GamesLibrary/LibraryComponents/LibraryTitle";
import { LibraryBox } from "../components/GamesLibrary/LibraryBox";
import { Circles } from "../components/Circles";
import { Page } from "../components/ui/Page";
import { PageLayout } from "../components/PageLayout";

const GamesLibrary = () => {
  return (
    <Page>
      <Circles />
      <ControllerIcon />
      <StatusBar />
      <PageLayout>
        <LibraryTitle />
        <LibraryBox />
      </PageLayout>
    </Page>
  );
};

export default GamesLibrary;
