# Volume Booster

A Chrome extension with volume up to 600% and settings that are applied by themselves for each website. Its own texts are in Dutch.

## What it does

- Volume from 0 to 600%, with buttons from 100% to 600%.
- Bass (-10 to +15 dB), voice (+0 to +12 dB) and a limiter against crackling with three settings: Off, Auto (default: only above 150%) and On.
- **Night mode** (off / light / strong, only when you choose it for a site): makes soft dialogue louder and loud scenes softer. Handy for films with a big difference between the two.
- **Status in the pop-up**: how many videos and sounds on the page were found and boosted, what was skipped and why, and whether you have to click in the page first.
- On or off for each website, with its own sound settings.
- Only on the websites you choose, or on all websites with exceptions.
- A settings page with all saved websites.
- The toolbar icon shows the percentage. Shortcuts: Alt+Shift+Up/Down (25 points) and Alt+Shift+M (on/off).
- Settings are kept in Chrome's storage.sync, separately for each website. After the first installation disneyplus.com is on, with 250% volume and +4 dB voice.

## Good to know

It uses the Web Audio API on the audio and video in the page, not a recording of the tab. That is why settings can be applied by themselves, but also why not every source can be boosted: sources from another site without CORS are skipped. The toolbar icon shows the percentage you set; the status in the pop-up shows whether sound is really boosted.

Settings are for each hostname; `www.` is ignored and other subdomains are separate websites. The limiter softens peaks but does not promise sound without distortion.

## Privacy and permissions

No analytics and no connection to a server. `storage` keeps your settings; `tabs` reads the active website and updates the toolbar icon; `favicon` shows the logo of a site; access to websites is needed to load the audio engine into pages. Chrome can sync the settings through your own account.

## Versions

- **1.2.2**: new icons, and an icon of its own for the toolbar
- **1.2.1**: limiter with three settings (Off / Auto / On), Auto by default
- **1.2.0**: smaller pop-up, percentage in the toolbar icon, night mode never on by itself
- **1.1.1**: new icon
- **1.1.0**: night mode, status in the pop-up, settings saved for each website
- **1.0.0**: first version
