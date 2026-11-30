// Every System Settings screen, described as data. SettingsBox turns this
// into the menu on the left and the rows on the right.
//
// Row types:
//   toggle  - On/Off switch. `systemKey` links it to real console state
//             (see context/SystemContext.js); otherwise it's just remembered.
//   choice  - Clicking cycles through `options`.
//   action  - A button-like row; `message` pops up as a notification.
//   info    - A label with a value that can't be changed here.
//   theme   - The Basic White / Basic Black picker.
//   intro   - An image with some text (used on the amiibo screen).
//   bullets - A heading with a bulleted list.
// Any row can have a `description` (shown under it) and `note` (◆ tip).

import amiibo from "../img/CoverArt/amiibo.webp";

export const settingsSections = [
  {
    id: "themes",
    title: "Themes",
    rows: [{ type: "theme" }],
  },
  {
    id: "amiibo",
    title: "amiibo",
    rows: [
      { type: "intro", image: amiibo, text: "You can edit and delete data saved to amiibo." },
      { type: "action", label: "Register Owner and Nickname", message: "Touch an amiibo to the NFC reader to continue." },
      { type: "action", label: "Delete Game Data", message: "Touch an amiibo to the NFC reader to continue." },
      { type: "action", label: "Reset amiibo", message: "Touch an amiibo to the NFC reader to continue." },
    ],
  },
  {
    id: "bluetooth",
    title: "Bluetooth® Audio",
    rows: [
      { type: "action", label: "Pair Device", message: "Searching for Bluetooth audio devices…" },
      {
        type: "bullets",
        heading: "To use Bluetooth audio, you must first pair a device.",
        items: [
          "Up to two wireless controllers can connect while using Bluetooth audio.",
          "Bluetooth audio will be disconnected during local communication.",
          "Bluetooth microphones cannot be used.",
          "You may experience audio latency depending on your Bluetooth device.",
        ],
      },
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    rows: [
      { type: "toggle", label: "“Download Complete” Notifications", default: true },
      { type: "action", label: "Friend Notifications", message: "All friend notifications are on." },
      { type: "action", label: "Platinum Point Notifications", message: "Platinum Point notifications are on." },
      {
        type: "action",
        label: "Alarm Notifications",
        message: "No alarms have been set.",
        description: "After setting an alarm, you will get a notification at the date and time of your choosing.",
      },
      { type: "toggle", label: "Notification Sound", default: true },
    ],
  },
  {
    id: "tv",
    title: "TV Settings",
    rows: [
      { type: "choice", label: "TV Resolution", options: ["Automatic", "1080p", "720p", "480p"] },
      { type: "choice", label: "RGB Range", options: ["Full Range", "Limited Range", "Automatic"] },
      { type: "action", label: "Adjust Screen Size", message: "Connect the console to a TV to adjust the screen size." },
      {
        type: "toggle",
        label: "Screen Burn-In Reduction",
        default: true,
        description: "Reduce screen brightness after five minutes of inactivity.",
      },
      {
        type: "toggle",
        label: "Match TV Power State",
        default: true,
        description:
          "When switching to TV mode with the console docked or when the console exits sleep mode, the TV will turn on. Turning off the TV will put the console in sleep mode.",
        note: "HDMI settings must also be enabled on your TV. Some TV models may be unable to use this feature.",
      },
      { type: "choice", label: "TV Sound", options: ["Stereo", "Surround", "Automatic"] },
    ],
  },
  {
    id: "sleep",
    title: "Sleep Mode",
    rows: [
      {
        type: "choice",
        label: "Auto-Sleep (Playing on Console Screen)",
        options: ["10 min", "30 min", "Never", "1 min", "3 min", "5 min"],
      },
      {
        type: "choice",
        label: "Auto-Sleep (Connected to TV)",
        options: ["1 hour", "2 hours", "3 hours", "6 hours", "12 hours", "Never"],
      },
      {
        type: "toggle",
        label: "Suspend Auto-Sleep While Playing Media Content",
        default: false,
        description:
          "Prevents auto-sleep from activating while media content is playing. If this option is disabled, the console will still go to sleep after four hours of media playback.",
      },
      {
        type: "toggle",
        label: "Maintain Internet Connection in Sleep Mode",
        default: true,
        description:
          "If this option is enabled, downloads initiated from your PC or smartphone will start right away, even when the console is in sleep mode. Disabling this option will reduce the console's energy consumption during sleep mode.",
        note: "This will have an effect only when connected to the Internet via wired connection.",
      },
      {
        type: "toggle",
        label: "Wake When AC Adapter Is Disconnected",
        default: true,
        description: "If this option is enabled, the console will wake from sleep mode when it is removed from the dock.",
      },
    ],
  },
  {
    id: "lock",
    title: "Screen Lock",
    rows: [
      {
        type: "toggle",
        label: "Lock Console in Sleep Mode",
        systemKey: "lockInSleep",
        description:
          "Lock the console so that the same button must be pressed three times to proceed when you exit sleep mode. The console will not lock when connected to a TV.",
      },
    ],
  },
  {
    id: "system",
    title: "System",
    rows: [
      {
        type: "action",
        label: "System Update",
        description: "Current version: 14.1.2",
        message: "Your system is up to date.",
      },
      {
        type: "action",
        label: "Update Dock",
        description: "Update the Nintendo Switch dock firmware.",
        message: "Place the console in the dock to update it.",
      },
      { type: "info", label: "Console Nickname", systemKey: "nickname" },
      { type: "choice", label: "Language", options: ["English", "Español", "Français", "Deutsch", "日本語"] },
      { type: "choice", label: "Region", options: ["The Americas", "Europe", "Japan", "Australia / New Zealand"] },
      { type: "info", label: "Date and Time", live: "datetime" },
      {
        type: "toggle",
        label: "Console Battery (%)",
        systemKey: "showBatteryPercent",
        description: "The console battery will be displayed on the HOME Menu as a percentage.",
      },
      {
        type: "toggle",
        label: "Sound Effects",
        systemKey: "soundEffects",
        description: "Play sounds when you move between and select items. Adjust the volume in Quick Settings.",
      },
      {
        type: "choice",
        label: "Console Sound",
        options: ["Stereo", "Mono", "Surround"],
        description: "You can configure sound in the TV Settings menu when the console is connected to a TV.",
      },
      { type: "toggle", label: "Mute When Headphones Are Disconnected", default: true },
      {
        type: "toggle",
        label: "Lower Max Headphone Volume",
        default: true,
        description: "Set a maximum volume for headphones or speakers connected to the console.",
      },
    ],
  },
];
