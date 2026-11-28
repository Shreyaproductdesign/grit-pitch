# GRIT · Report a barrier · pitch

Landing page for the pitch to GRIT (Gender Rights in Tech): a WhatsApp and SMS way for survivors to report services that turned them away.

![The demo section: three steps beside a phone running the WhatsApp conversation](assets/demo-section.png)

- Open locally: `bun server.ts` then http://localhost:3002
- Live: https://shreyaproductdesign.github.io/grit-pitch/
- `demo/` is the clickable prototype (WhatsApp + SMS skins). `demo/?embed` shows only the phone.
- Plain HTML, CSS and JS. No build step. Design brief in `.impeccable.md`.
- `dashboard/` is the hotspot dashboard (live: https://shreyaproductdesign.github.io/grit-pitch/dashboard/). It reads `data/grit_reports_fictional.csv` (500 fictional reports, columns in `data/README.md`), plus any report sent in the demo in the same browser.
- The USSD screens and the facility list on the landing page are illustrative, with sample data.
- `scene/` is the 16-second animated story (a woman asks for help, is told to come back tomorrow). Rendered to `assets/scene.mp4` / `assets/scene.webm` (1920×1080, no sound) and shown in the hero. Re-record it with Playwright after editing `scene/index.html`.
- `assets/hero.mp4` / `assets/hero.webm`: a 4-second recording of the hero text animation.
- Hero avatar: to use a photo, add `assets/leonora.jpg` and put `<img src="assets/leonora.jpg" alt="">` inside the `avatar lt` span in `index.html`.
