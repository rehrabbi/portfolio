# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.22.0] - 2027-01-02

### Added

- Five flights between the places. As you scroll, the camera glides from one place into the next, and it runs backwards when you scroll back up:
  - About to Experience: over the keyboard and down into the toy town
  - Experience to Work: the town sinks behind the desk while the lamp, the papers and the mug slide in
  - Stack to Services: the pegboard lifts like a curtain, the blocks tumble away, and the shop and the stall build themselves
  - Books to the sparrow: up past the books and out of the window into the evening
  - The sparrow to Contact: night falls over the same town and the room comes back around it
- Each flight waits until its place is close before it downloads, the menu skips it, and with reduced motion the page stays as it was

### Changed

- The menu and the line numbers turn dark as night falls on the way to Contact, not after it
- On a phone held sideways, the folder names in Experience no longer run into each other and the line under What I build is readable over the houses
- Where two places still fade, the light over the old one leaves with it, so the picture no longer brightens for a moment at the end

## [0.21.1] - 2027-01-02

### Fixed

- The small About card, before it grows to fill the screen. The chess board and the terminal had slid out of it to the left, and its words lay on a close-up of the keyboard. The card now shows the whole scene, with the title on the sky and the board and terminal on paper below it, at every size from a small phone to a wide screen
- The painted sky behind that card is no longer squeezed on phones and tablets
- On phones, the Contact me button has the same room around its words as the others, and the Inquire arrow stays on one line

## [0.21.0] - 2027-01-02

### Added

- The places have real depth. When the pointer moves, the desk and the mug move the most, the houses less, and the sky goes the other way. On phones the view drifts gently from side to side with the scroll

### Changed

- Small words that were hard to read stand on paper or are darker: the folder labels and dates in the experience section, the line numbers, the project names, the tool counts and codes, the services, the email and the last line of the page
- The number on the project picture has its own background. It took the opposite colour of the picture before, which made it disappear on grey ones

### Fixed

- He no longer stands in front of the words in the experience section while a chapter slides past him
- The services section is centred on phones and tablets

## [0.20.0] - 2027-01-02

### Added

- Every section is now a place. He, the cat and the sparrow are toy sized and live on a giant desk by a window, with a wooden toy town standing on it. The day starts at the desk at dawn, goes over the keyboard, through the town street, the busy side of the desk, the workshop, the market square, the books and the rooftops, and ends at the same desk at night with the windows lit
- The places hold still while the words scroll, fade into each other, and move a little with the pointer. Phones get their own tall pictures

### Changed

- Words that lie on the desk, the keys or the town are written on paper, so they stay easy to read
- He has a shadow on the ground in the experience section
- The picture that other sites show for the link is the new desk

### Fixed

- The headings in the experience section straighten again when the scroll stops. After a jump from the menu they stayed slanted
- The menu works while the key in the about section is still playing. For about five seconds a click did nothing, or the page stopped partway
- The sparrow made of words shows up on slow connections too. Its small picture had to wait for three big ones, and the last scene could stay empty

## [0.19.0] - 2027-01-02

### Changed

- The cat and the sparrow turn round as solid animals. You see them from the front halfway, the cat stepping on its paws and the sparrow beating its wings in the air. Before, the flat picture was squeezed and flipped
- The sparrow also turns this way in the last scene, when it comes in from the other side

## [0.18.1] - 2027-01-02

### Fixed

- His head now follows the pointer smoothly in every direction. The code that blends between the head pictures failed to start, so he snapped from one picture to the next. Looking up and looking down now also take the same time
- He stands in the middle of the light in the about section at every window size. On some sizes he moved 230 pixels to the right as soon as the mouse moved

## [0.18.0] - 2027-01-02

### Added

- A Siamese cat and a sparrow that live on the page. They nap, wash, play tag and climb on what each section has: the editor window, the book, a heading, a tile. They keep moving while you read, and they never sit on words or buttons
- When you scroll, the sparrow flies ahead and the cat runs after it, in the direction you scroll. From the menu they run off and come back in at the new section
- Click the cat to put it to sleep or wake it. The sparrow flies away from the pointer
- A paw button in the bar, and in the menu on phones, keeps both of them still. They are always still with reduced motion, and they do not load when the browser asks to save data

### Changed

- The sparrow at the end is no longer a drawing. The small sparrow flies up, grows, lands on a branch and turns into the words from the feet up, and scrolling back turns it into a bird again

## [0.17.0] - 2027-01-01

### Added

- Colour. The page is now one whole day, from dawn on the first screen to night at the contact section, in calm pastels
- A floating menu bar. It is clear at the top of the page, then shrinks into a rounded frosted bar when you scroll, and turns dark over the night section
- The page leans a little with the pointer: the background least, headings more, the character the most. Text you read stays still. It is off on phones and with reduced motion
- A check on every pull request that each script parses and every file the site uses exists, and a scan for committed secrets
- A license file, a security policy and monthly updates for the workflow actions

### Changed

- The character turns his whole head toward the pointer, in every direction, and moves smoothly between angles instead of jumping from picture to picture
- The character is in colour and has no dark box around him
- In the about section only the R key is pressed, and the R it leaves behind is bigger
- The repository is public. The README and design notes describe the site as it is now

### Fixed

- The menu marks the section you are in for About, Experience, and every other section that holds still while you scroll

## [0.16.2] - 2026-12-28

### Added

- A robots.txt and a sitemap, so search engines can find the page
- Structured data that says who the site is about, with links to GitHub, LinkedIn and Instagram

### Changed

- Search engines may now list the site. It was kept out of search while the copy was sample text, and that copy is long gone
- The page title and description say what I do, not only my name
- The name in the hero is the main heading of the page. It looks the same

## [0.16.1] - 2026-12-23

### Fixed

- The about card follows the window when it is resized or a phone is turned, instead of keeping its first size until a reload

## [0.16.0] - 2026-12-22

### Added

- Scrolling down from the hero flies into the character's glasses. The about section is already inside his lens, small at first, and the lens grows until it fills the screen. Scroll back up to fly out again. With reduced motion the page scrolls as it did before

### Changed

- Menu links land at the start of a section that holds still while you scroll, also when you come back to it from further down

## [0.15.0] - 2026-12-22

### Added

- The 3D character in the books section. He stands behind the open book and turns its pages himself as you scroll, forwards and back. Click to turn the next page, or pick a file in the list to open its chapter. Between pages he follows the pointer. With reduced motion he stands still and the book simply opens at the right page
- A last page under the book, so its right side is no longer empty at the end

### Changed

- On phones the file list in the books section makes room for him
- The book's first page says "highlights in white", which is what they are

### Fixed

- Phones: the text on the book's pages no longer runs off the bottom

## [0.14.0] - 2026-12-22

### Added

- The 3D character in the stack section. He stands behind the moving strip, raises his palm and throws a cube that bursts into the tools table. Each face of the cube is one category with its real icons. Click, and the tools on screen fly up into his hand and he throws them again. With reduced motion he stands still and the table is simply there

## [0.13.0] - 2026-12-22

### Added

- The 3D character in the experience section, full body for the first time. He walks along the timeline as the chapters slide past, turns round when you scroll back, and faces you when you stop. A click makes him hop and wink. With reduced motion he stands still
- A ground line under the chapters that moves with them. The folders stand on it, and on phones he walks on top of the folders

### Fixed

- Short phones and phones held sideways: the last lines of each chapter no longer slide under the folders

## [0.12.0] - 2026-12-22

### Added

- The 3D character in the work section. He sits at a laptop on top of the editor and types whenever a file is opened, with bits of code floating up around him. With reduced motion he is one still picture

### Changed

- The character now watches the pointer in every section he is in, up and down as well as left and right, wherever it is on the page. On touch screens he watches the finger while it is down
- A click or tap on any empty spot in his section plays his animation, not only a click on him

## [0.11.0] - 2026-12-22

### Added

- The 3D character in the about section. He steps into the spotlight under the r key, puzzles over it, then looks up and smiles as the key flares. Clicking or tapping him or the key plays it again. With reduced motion he is one still picture

### Changed

- The r key now lands above him, with its legend beside it on wide screens and under it on phones

### Fixed

- The top line of the about section no longer hides under the menu bar on small phones and short windows

## [0.10.0] - 2026-12-22

### Added

- A 3D character of me in the hero. He compiles from code characters like the old portrait, then renders in 3D from the top down. His head follows the cursor, and he winks when clicked. On a phone he looks around as you scroll and winks on a tap
- The same character waves from behind "Let's talk" when you reach the contact section, and again when you point at the contact button or tap him
- With reduced motion both are still pictures, and none of the other poses are downloaded

### Changed

- The hero scan and the click ring now open the 3D picture and show the code underneath
- On phones and upright tablets the hero text sits above the character instead of on top of him, and the contact headline is centred
- The hero loads a 19 KB still in place of the 624 KB photo. The other poses load after it

## [0.9.0] - 2026-12-20

### Added

- A scan passes down the hero portrait every few seconds, lighting the characters it crosses and tearing their rows a little, like a screen being read. A tap or click anywhere in the hero sends a ring through the portrait, so it reacts on phones too
- A reel above the work editor with all 15 projects on a gently curved strip. It drifts, can be dragged, shows each page in black and white until you point at it, and opens the project in the editor when picked. With reduced motion it is a plain row you can scroll
- Corner brackets and a large project counter on the editor preview, which close in each time a new page loads
- Slow sonar rings behind "Let's talk" in the contact section

### Changed

- The stack tiles now arrive as a loose swirl that winds into the grid, instead of flipping up row by row

## [0.8.2] - 2026-12-15

### Added

- A menu for phones and tablets. The section links were hidden below desktop width, so there was no way to jump around. A "menu" button now opens the sections as a file listing, with the social links

### Fixed

- Every project picture in the work editor now shows a complete screen with nothing cut at the edges. APCIS shows its People screen, the Sales Invoice shows the whole page, and SentinelOps, APC Links, Business Systems, Order Desk and Labbook are cut on a clean line. The frame narrows for tall pages so the editor still fits the screen
- Jumping to a section from a menu no longer stops at the About scene
- On phones: the hero name and the experience titles fit the screen, the books window no longer runs off the edge, small labels are at least 10px, and the email and "Inquire" links are easier to tap

## [0.8.1] - 2026-12-15

### Fixed

- Project pages in the work editor were cut off at the bottom on wide screens and trimmed at the sides for the APC dashboards. The browser frame now takes the shape of each page and sizes itself to the screen, so the whole page always shows

## [0.8.0] - 2026-12-15

### Changed

- The work index is now a code editor. Folders are who the project was for, each project is a file, and opening one loads its real home page or dashboard in a browser pane while the address types out. Tabs, a find box and arrow keys work like an editor
- Every project shows its actual hero or main screen, never a sign-in page. Public sites were captured live, the rest come from demo data

### Fixed

- The Amaztra case file linked to an address that no longer exists. It now points to amaztra.vercel.app

## [0.7.0] - 2026-12-15

### Added

- A work index: all 15 projects as files in one section, with filters for who it was for and what kind of thing it is, a grid or list view, cards that lean toward the cursor, and a screenshot that follows the cursor in the list
- Case files for HookD, a phishing detector, and Visit Albay, a tourism and booking site, with screenshots from local runs on demo data
- The three long stories (SentinelOps, APC Inventory, CIB Detection) now live inside their case files as three steps: the problem, the wall and the fix. The race count, the chess game and the flagged crowd still play

### Changed

- The page is less than half as long: the nine story sections, the Shipped carousel and the Works ring are replaced by the work index
- The menu has one Work link in place of Loops, Projects and Works, and the About button now points to the work

### Fixed

- Removed the "placeholder" label from the CIB Detection image

## [0.6.1] - 2026-12-15

### Changed

- The enter screen leads with rabbyte typed on large, bold keys that stay lit as each letter is pressed, then reset and type again
- Removed the full name, the corner labels, the frame and the grid from the enter screen

## [0.6.0] - 2026-12-15

### Added

- The enter screen is now a short introduction: name, role, a one-line intro, a live Manila clock and keycaps that spell rabbyte, framed like an editor window
- The About keyboard types r-a-b-b-y-t-e one key at a time before R lights up and becomes the mark
- Experience chapters are a row of folders: the folder for the panel you are on opens as you scroll, and clicking a folder jumps to that chapter
- The Stack section is rebuilt as a table of 36 tools in six categories, with each tool's logo, a drifting strip of logos that speeds up as you scroll, category filters, tiles that lean toward the cursor, and rows that flip in on arrival. Logos come from Simple Icons (CC0)

### Changed

- The Stack no longer tags each tool with projects
- The Experience intro says five chapters, matching the five panels

### Fixed

- Refreshing the page always starts at the top, so the intro is followed by the hero instead of the section you were last on

## [0.5.0] - 2026-12-15

### Added

- An enter screen: the portfolio opens when the visitor clicks Enter or presses the Enter key, and only then does the boot animation play
- A keyboard intro in the About scene: the R key lights up, the other keys fall away, and R moves to the centre to become the mark under the spotlight
- A Stack section with the languages, frameworks, platforms and tools I use and have used, each tagged with the projects it shipped in; a tag opens that project's case file

### Removed

- The gym and guitar scenes, with the story lines around them rewritten so each loop runs straight from the wall to the fix

### Fixed

- On phones, the About legend no longer overlaps the bio

## [0.4.4] - 2026-12-14

### Added

- Link-preview tags (Open Graph and Twitter) and a 1200 × 627 preview image of the hero, so LinkedIn, Messenger and email show a card with a title, description and picture
- A canonical link to https://rabbyte-dev.vercel.app/

## [0.4.3] - 2026-12-14

### Fixed

- The LinkedIn link in the contact buttons and the IN icon had an extra digit and led to a missing page. It now opens the real profile
- resume.pdf carries the corrected LinkedIn link

## [0.4.2] - 2026-12-14

### Changed

- The hero now reads "I build business systems, automations and the web", with Automation and Business systems tags, and the page description says the same
- On phones the hero line and tags sit under the name instead of overlapping the boot text

### Fixed

- Removed the five placeholder labels from the story loops and the reading list
- The reading list shows the notes that match the book pages instead of stand-in file names
- The SOP coverage counter fills as its box scrolls into view, and shows 15 / 15 straight away with reduced motion
- A "todo" comment in the story's example diff no longer reads as unfinished work

## [0.4.1] - 2026-12-14

### Fixed

- The contact buttons and the GH, IN and IG icons in the top bar now open GitHub, LinkedIn and Instagram in a new tab, and Contact me opens an email
- The Résumé button opens an up-to-date one-page résumé (resume.pdf) with no phone number or address

### Added

- The email address written under the contact buttons

### Changed

- The SentinelOps and Labbook case files now match what each project's README says it does

## [0.4.0] - 2026-12-14

### Added

- Case files: click any project in Works '26 or the Shipped carousel to open a full-screen file with two to four screenshots, what the project does, its stack and its links. Arrow keys flip the screenshots and Esc closes it
- Thirteen case files: SentinelOps, APC Inventory, CIB Detection, AMAZTRA, Rowena @50 RSVP, APC Order Desk, APCIS, APC Sales Invoice, Partner applications, APC Links, Labbook, Business Systems and Umbrista
- Thirteen new screenshots, all with made-up data: APCIS clock-in and tickets, inventory expiry and batch trace, the delivery receipt, reseller packages, order lines, two Business Systems demos, the Labbook ticket and vault, and the Umbrista menu and staff demo
- Partner applications and APC Links in Works '26
- The Pivot Lab in the Experience timeline

### Changed

- The Amazing Pharma entry in Experience now names APCIS and counts eight systems and sites
- Works '26 cards say "open the case file" next to the live link and the loop link

## [0.3.0] - 2026-12-14

### Added

- Five new shots in the Built for Amazing Pharma carousel: APCIS attendance and performance, the inventory Today screen, the partner applications dashboard and the Sales Invoice
- Five new entries in Works '26: APCIS, APC Sales Invoice, Labbook (shown with made-up data), Business Systems and Umbrista; the last two open their live sites
- Services item 05, business systems and client portals, linking to the twelve systems demo

### Changed

- The works ring scales its cards to fit more projects, and the scroll through the drum grows with the list
- On phones the works list shows only the active project, under the drum, instead of the full list over the cards
- Scripts and styles load as version 0.3.0 so returning visitors get the new list

## [0.2.2] - 2026-10-24

### Changed

- Once the About card fills the screen, the logo reveal plays on its own instead of following the scroll, and scrolling pauses the first time until it finishes. The About section is a shorter scroll as a result

### Removed

- The bottom status bar (branch, technique, cursor position, sample copy note) and the loop counter in the top bar

### Fixed

- The hero no longer shows before the loading screen: the page stays covered in the loading screen's colour from first paint until the loading screen takes over, and the cover lifts after 8s if the scripts never arrive

## [0.2.1] - 2026-10-24

### Changed

- About card pairs a mini chessboard, where a knight tours square by square, with the terminal; `./knight --tour` reports the knight's square live
- The sparrow and branch in the night painting are rim lit and the sparrow sits on the branch, so both read against the moving streaks

### Fixed

- Scripts and styles are revalidated on every visit instead of cached for a day, so a release reaches returning visitors straight away

## [0.2.0] - 2026-10-24

### Added

- Loading screen draws a knight's tour across a faint chessboard behind the name, with the moves printed live in the boot terminal
- About card runs a looping terminal between ABOUT and ME (`whoami`, `ls ~/loops`, a scholar's mate line)
- The painted night sky behind the About card now moves: streaks follow the swirls, star halos turn and the cores glow; it stays static with reduced motion on

### Fixed

- Landing on the page no longer keeps the CPU busy: the code portrait stops redrawing once it has compiled, and canvas loops stop when their section is off screen
- Scroll speed effect and line gutter no longer trigger a full page style recalculation every frame
- The finale sparrow redraws at 20fps while the scroll is paused mid-compile
- Phones no longer scroll sideways: full bleed sections stop reaching under the hidden gutter and the inventory ledger scrolls inside its window
- About card is readable on phones

## [0.1.1] - 2026-10-24

### Changed

- The block cursor replaces `{rb}` as the logo in the top bar and the About card

### Fixed

- Automatic branch deletion turned off after it removed `develop` on the first release

## [0.1.0] - 2026-10-24

### Added

- Repository foundation with README, contribution workflow, changelog, issue and pull request templates
- Branching and deployment model recorded in ADR 0001
- Design notes covering the loop story, look, motion principles and art direction history
- Scroll prototypes v1 to v4, from the first sketch to the dark editor direction with the APC Inventory loop
- Dark editor visual direction recorded in ADR 0002
- README badges, story and design overview
- `design/` branch prefix in the contribution guide
- Two v5 prototypes for review, build A on the reference reel's structure and build B on the v4 loop story, sharing one component kit and real project screenshots
- Build C combining A and B, with the sparrow quote kept to the finale only
- Pure black and white build C with the {rb} logo, block cursor favicon and an About card built around the mark
- Logo and colour explorations in docs/design/logo
- Static site in `site/` built from the pure black and white build C, with page metadata and a noindex tag while copy is sample text
- Vercel configuration with security headers and asset caching
