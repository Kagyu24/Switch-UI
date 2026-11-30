import { Circles } from "../components/Circles";
import { Page } from "../components/ui/Page";
import { ProfileBox } from "../components/Profile/ProfileBox";

const ProfilePage = () => {
  return (
    <Page>
      <Circles />
      <ProfileBox />
    </Page>
  );
};

export default ProfilePage;
