import { Circles } from "../components/Circles";
import { Page } from "../components/ui/Page";
import { SettingsBox } from "../components/SystemSettings/SettingsBox";

const SystemSettings = () => {
  return (
    <Page>
      <Circles />
      <SettingsBox />
    </Page>
  );
};

export default SystemSettings;
