# Chrome extensions

Extensions for Google Chrome on Windows. You only install the ones you want.

**Easiest: [download Stream-Deck-Plugins.exe](https://github.com/StanvanDaalen/streamdeck-plugins/releases/latest/download/Stream-Deck-Plugins.exe).** One small app that installs and updates all of these, and the Stream Deck plugins they belong to. You do not need a Stream Deck for Volume Booster and Video Snap.

Or download one installer:

| Extension | Download | What it's for |
|---|---|---|
| [Volume Booster](volume-booster) | [Install-VolumeBooster.exe](https://github.com/StanvanDaalen/chrome-extensions/releases/latest/download/Install-VolumeBooster.exe) | Volume up to 600%, with settings for each website |
| [Video Snap](video-snap) | [Install-VideoSnap.exe](https://github.com/StanvanDaalen/chrome-extensions/releases/latest/download/Install-VideoSnap.exe) | A video on one side of the screen, without black bars, and the rest free. Works without a Stream Deck too |
| [Stream Deck Now Playing](now-playing) | [Install-NowPlaying.exe](https://github.com/StanvanDaalen/chrome-extensions/releases/latest/download/Install-NowPlaying.exe) | Shows what a streaming site really plays, in Windows and on your Stream Deck |

These two belong to a Stream Deck plugin and do nothing without it, so the installer has the plugin as well:

| Extension | Download | What it's for |
|---|---|---|
| [Stream Deck Setup](setup) | [Install-Setup.exe](https://github.com/StanvanDaalen/chrome-extensions/releases/latest/download/Install-Setup.exe) | Saves the tabs of each Chrome window and opens them again, for the Setup key |
| [Stream Deck VPN](vpn) | [Install-VPNControl.exe](https://github.com/StanvanDaalen/chrome-extensions/releases/latest/download/Install-VPNControl.exe) | Sends Chrome through NordVPN, for VPN Control |

What the plugins do is described in [streamdeck-plugins](https://github.com/StanvanDaalen/streamdeck-plugins), together with [Video Snap](https://github.com/StanvanDaalen/streamdeck-plugins/blob/main/docs/plugins/video-snap.md).

## Installing

1. Download the installer of the extension you want and double-click it. It shows whether you have it already and in which version, and installs or updates only what is needed.
2. Chrome lets no program install an extension like these. The installer puts the files in the right folder and shows the last steps: turn on **Developer mode** in `chrome://extensions`, click **Load unpacked** and paste the folder. It sees by itself when Chrome has it. You do this once.

The installers are not signed, so Windows can warn about an unknown publisher. To see what is loaded, an installer reads the list of extensions in your Chrome profiles, on your own PC. It sends nothing and changes nothing there.

**Without the installer**: download the zip of an extension from the [latest release](https://github.com/StanvanDaalen/chrome-extensions/releases/latest), unpack it to a folder that stays, and load that folder. Video Snap also needs its Windows helper, so it has no zip.

**Updating**: open the app above, which shows what has an update, or run the newest installer. **Removing**: click **Remove** in `chrome://extensions`, then delete the folder.

**You had Volume Booster from this repository?** It moved to the folder `volume-booster`, so after a `git pull` Chrome no longer finds it. Settings that Chrome synced stay with the old one: the extension you load from another folder starts with its own.

## Where the code is

`volume-booster` is made here. The other folders are copies: their source is in [streamdeck-plugins](https://github.com/StanvanDaalen/streamdeck-plugins), whose `publish.ps1` copies them here and makes a release when a version changes. Do not change them here.
