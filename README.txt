VISIONCARE AI — FIRST VERSION

WHAT IS INCLUDED
- Marathi + English toggle
- Daily yoga / relaxation routine checklist
- Daily progress saved in this browser
- Add/remove daily reminders
- In-page reminder checking while this website is open
- Browser notification permission button
- 20-20-20 eye break timer
- Food guidance and Ayurveda safety notes
- PWA install support and offline cache
- Service worker is push-ready for a future push server

IMPORTANT LIMITATION
A static website cannot reliably wake itself up at an exact time after it is closed.
The included app checks reminder times while the page is open. The service worker can
display PUSH notifications when a push message is delivered by a server, but a server
and push subscription workflow are not included in this first free/local version.
For reliable closed-site reminders, add a push backend (for example, a small serverless
function + Web Push/VAPID) in a later stage. Do not promise exact alarm-clock reliability.

RUN LOCALLY
1. Extract the ZIP.
2. Open the folder in VS Code.
3. In VS Code install the "Live Server" extension.
4. Right-click index.html > Open with Live Server.
5. Open the shown http://127.0.0.1 address.
6. Click Enable alerts and allow notifications.
   Note: Notifications and service workers require localhost or HTTPS.

PUBLISH FREE WITH GITHUB PAGES
1. Create a new public GitHub repository named visioncare-ai.
2. Upload all files in this folder to the repository root (not the ZIP itself).
3. Open repository Settings > Pages.
4. Under Build and deployment choose Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for GitHub Pages to publish. Open the Pages URL using Chrome.
7. On Android Chrome, open the site > menu > Add to Home screen / Install app.
8. Open the installed site, allow notifications, and test with a reminder 2-3 minutes ahead.

DATA & PRIVACY
This is a personal single-device prototype. Alarm settings and daily checklist are stored
in browser localStorage on this device. Clearing browser data may erase them. There is no
login, cloud sync, medical record storage, or multi-user account.

MEDICAL SAFETY
This is a wellness habit tracker, not an AI diagnosis tool or medical treatment.
Food does not cure refractive errors, cataracts or eye diseases. Do not put homemade
triphala water, honey, ghee, rose water or herbal mixtures in the eyes.
Sudden vision loss, severe pain, flashes/new floaters, curtain-like shadow, injury or
chemical exposure require urgent professional eye care.
