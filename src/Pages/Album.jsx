import { AlbumBox } from "../components/Album/AlbumBox";
import { Circles } from "../components/Circles";
import { Page } from "../components/ui/Page";

const Album = () => {
  return (
    <Page>
      <Circles />
      <AlbumBox />
    </Page>
  );
};

export default Album;
