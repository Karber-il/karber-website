# החלטות

כל שורה: מה הוחלט, למה, ומה נדחה.

1. **2026-12 · קו עיצובי בהשראת אאודי, בסכמה כהה.** אפור כהה, לבן וצהוב, כמו הלוגו בגרסה הכהה. נדחה: הגרסה הבהירה שנבנתה קודם.
2. **2026-12 · עמוד לכל טכנולוגיה** (קרח יבש, תרמי, יט״א וסוללות, חדרים נקיים), במקום עמוד אחד ארוך. נדחה: גלריה אחת בעמוד הבית.
3. **2026-12 · פריסה רחבה במחשב**, תמונה מובילה למעלה ולרוחב.
4. **2026-12 · הסרת השירות האברזיבי** מכל האתר, כולל meta, schema ו-llms.txt. במקומו: יט״א וסוללות קירור.
5. **2026-12 · לוגו KB חדש**, גרסה אחת בהירה על רקע כהה.
6. **2026-12 · תמונות מדורגות** (`images/g/`): הורדת רוויה והכהיה כדי לאחד טון, עד יום צילום מקצועי.
7. **2026-12 · תמונת שטח של קרח יבש בלי סרבל לבן הוסרה.** נדחה: עריכת התמונה כך שייראה סרבל, כי זה מציג מיגון שלא היה.
8. **שיווק שקט.** בלי המלצות, בלי לוגואים של לקוחות, בלי מספרים בלי מקור.
9. **אתר סטטי בלי שלב build.** קובצי ה-HTML בתיקייה הם מקור האמת. הסקריפטים שיצרו את העיצוב החדש לא נשמרו בריפו.
10. **משחק האימון** יושב תחת `/training` באותו אתר ונפרס יחד איתו.
11. **2026-12 · שכבת אפקטים משותפת** (`fx.css`, `fx.js`): תזוזת עומק בתמונה המובילה, שכבת ערפל שקופה, חשיפת תמונות בגלילה ורכיב לתמונה שקופה. בלי JavaScript שום דבר לא מוסתר, והכול נכבה במצב הפחתת תנועה ובמתג עצירת האנימציות. נדחה: ספריית אנימציה חיצונית וסצנת תלת־ממד חיה, בגלל משקל ותחזוקה.
12. **2026-12 · תמונות מבינה מלאכותית (Nano Banana 3)** רק לאיור, לשכבות אווירה ולחיתוך רקע מצילומים שלנו. לא בגלריית השטח ולא בלפני/אחרי. נדחה: יצירת תמונות עבודה שנראות כמו תיעוד, מאותה סיבה כמו החלטה 7.
13. **2026-12 · קווי שערה על צילומי שטח אמיתיים** (בהשראת landonorris.com): קווים דקים ובהירים על קצוות אמיתיים בצילום, שמצטיירים מימין לשמאל וממשיכים מעט מעבר למסגרת. הצילום עצמו לא מוכהה, לא מסונן ולא מטושטש. בלי מלל על התמונות. בעמוד הבית: התמונה הראשונה, תמונת המפעל וארבע תמונות הטכנולוגיות. לא בגלריה. נדחו, אחרי ניסיון: תוויות ונקודות חמות על הצילום, קווים עבים וצהובים, הכהיית הצילום, סימוני פינה, ערפל בעמוד הבית והגדלה במעבר עכבר. הצילום נראה קודם נקי, ורק אחרי כשנייה וחצי הקווים מצטיירים; כך בכל תמונה, גם בראשי עמודי הטכנולוגיה.
14. **2026-12 · רקע כהה יותר**: שלושת גווני הרקע הוכהו לכמעט-שחור עם נטייה קרירה קלה (`#141518`, `#1A1B1F`, `#0E0F11`), כדי שהלוגו, הצהוב והצילומים יבלטו. נבחר בהשוואה חיה בטלפון. נדחה: הכחול-שחור של אאודי, כי הוא מחמם את הצילומים האפורים ונראה כהעתקה.
15. **2026-12 · המלצות Cold Jet (קרולינה, שיווק)**: נוסף תפריט "טכנולוגיות" נפתח בכל העמודים עם קישור ישיר לכל עמוד טכנולוגיה, כי העמודים לא נמצאו מדף הבית. עמוד הקרח היבש הורחב (מנגנונים, יתרונות, השוואה לשיטות אחרות, שאלות ותשובות, סכמה). נוסף עמוד `cold-jet.html` אחד למכונות; המפרטים הם נתוני היצרן מ-coldjet.com בהמרה מטרית, עם קישור למקור. אין עמוד לכל דגם ואין צילומי יצרן עד שיגיעו חומרים מ-Brandfolder. "מתח חי ללא השבתה" נשאר, בהחלטת אביה.
16. **2026-12 · גרסה באנגלית**: עמודים נפרדים תחת `en/` (ולא החלפת שפה ב-JavaScript), כדי שמנועי חיפוש ו-AI יקבלו כתובת משלה לכל שפה, עם `hreflang` בין השפות. בכל עמוד יש כפתור EN / עב שמעביר לאותו עמוד בשפה השנייה. העמודים באנגלית לא נערכים ביד: הם נבנים מהעמודים בעברית ומהמילון `docs/en.json` על ידי `python docs/build_en.py`. אחרי כל שינוי בעמוד בעברית מריצים את הסקריפט; מחרוזת בלי תרגום מודפסת בסוף ונשארת בעברית.
17. **2026-12 · עמוד המכונות מהקטלוגים**: המפרטים, הנחירים, האביזרים ו-Cold Jet CONNECT נלקחו מקטלוגי Cold Jet שאביה צירף (Aero2 ULTRA Product Book 06/2026, Accessory Catalog 08/2026, TEC1200 Product Book 08/2026). שלוש תמונות המכונות ב-`images/coldjet/` חולצו מאותם קטלוגים, באישור Cold Jet לשימוש בחומרים. טענות ביצועים של היצרן מופיעות רק עם "לפי Cold Jet". ערכת Dry Ice + Abrasive לא מוזכרת (אין שירות שוחק באתר).
18. **2026-12 · תמונות אווירה של Cold Jet**: הדוב הלבן (ראש עמוד המכונות ובאנר בעמוד הקרח היבש), ידית ההתזה עם הכפפה (פרק ULTRA) והקרחון (פרק "על Cold Jet") חולצו מ-Aero2 ULTRA Product Book. בתמונת הדוב הוסר פס הכותרת הכחול של החוברת ומולא בשמיים; בעברית התמונה מוצגת במראה כדי שהדוב יהיה מול הטקסט. התמונות האלה רק בעמודים שעוסקים ב-Cold Jet; בדף הבית נשארים צילומי השטח.

## פתוח
- האם להשאיר את הגלריה בעמוד הבית.
- תמונה 48.png בעמוד קרח יבש: ייתכן שהיא חומר של Cold Jet. להחליף אם אין אישור.
- ניסוחים לבדיקה: צוות מוסמך לחלל מוקף ולגובה.
- התואר המדויק מול Cold Jet ("נציג מורשה" / מפיץ): לאשר עם קרולינה.
- טענות הנדסיות חדשות בעמוד קרח יבש ובעמוד המכונות: לאישור אביה.

## 19. Electrical panels page and model comparison table (23.12.2026)
- Ideas taken from other Cold Jet distributors (ColdBlast NL, Polar IceTech IE, Cryo Clean CL). Not copied: client logos and project counts.
- `cold-jet.html`: comparison table of the four models, same figures as the cards.
- New page `electrical.html` (+ `en/electrical.html`): cleaning electrical panels and switchgear with dry ice. Avia: the before/after record on these jobs is photos only, so the page promises photo documentation and no measurements (no insulation-resistance or thermography claims).
- Home page copy rewritten in plainer language on 23.12 (opening, cards, why Karber, how we work).
- For Avia to confirm: the step "coordination with the facility" on the electrical page; the general home-page line about a report with measurements before and after.

## 20. Karber design line first, Cold Jet contained (23.12.2026)
- Hairlines added to the hero of `electrical.html` (duct rail and slot row, both end at the left frame).
- Machine cut-outs on `cold-jet.html` get a height dimension line beside them (drawing language; the label is beside the picture, not on it).
- Dry-ice page: the Cold Jet block with the bear is reduced to one row with a link. The bear stays on the machines page only.
- Dry-ice page: facts band under the hero in an ice-white tone (#E4F0F5). This tone is secondary and stays on the dry-ice page only; yellow remains the brand colour.

## 21. Structure lines that draw themselves (23.12.2026)
- In `fx.css` + `fx.js`, for every page: the yellow bar above a heading draws in; the rule above each card and list row draws in the reading direction, one after the other; a faint vertical rule appears in the middle of the gap between cards in the same row (`.fx-col`, set by `fx.js`, re-measured on resize). On a phone, where cards stack, there are no vertical rules.
- These lines are off the photos. The rule for photos stays: few and quiet.
- Machines page: the height dimension lines open from the middle.
- Bug fixed: `cold-jet.html` had no lightbox elements, so the page script stopped and nothing below the hero appeared on scroll (Hebrew and English). The lightbox markup was added. Check added to the routine: scroll every page to the end and compare the number of `.fade-up` blocks with the number that became visible, and listen for page errors, not only console errors.

## 22. Cold Jet logo (23.12.2026)
- Shown in two places only: "About Cold Jet" on the machines page and the Cold Jet row on the dry-ice page. Always on a white plate, original colours, not recoloured.
- The file Avia sent comes from a logo site, not from Cold Jet. To replace with the official file from Brandfolder (a version for dark backgrounds, if there is one) and to confirm the usage rules with Karolina.

## 23. About page for people and for AI tools (23.12.2026)
- New page `about.html` (+ `en/about.html`): plain facts (name, field, founded 2026, service area, hours, Cold Jet representation, contact), who supervises the work, what Karber does with a link to each page, and four questions with FAQ data. All facts were already public on the site, in the structured data or in `llms.txt`.
- The "אודות" link in the menu, mobile menu and footer of every page now opens this page (before: the about block on the home page).
- Not on the page, waiting for Avia: the registered company name, the second founder, the year Avia started in the field.
- Outside the site (Avia): ask Cold Jet to list Karber on its distributors page; fix the LinkedIn company tagline; add the LinkedIn URL to `sameAs`.

## 24. Cold Jet as the stamp on the home page (24.12.2026)
- Avia: the point of going with Cold Jet is the stamp it gives Karber, and the home page did not show it enough. This replaces the part of decisions 18, 20 and 22 that kept Cold Jet off the home page.
- Home hero: Cold Jet logo on a white plate with "authorized Cold Jet representative in Israel", under the buttons.
- Home page, right after the hero: a Cold Jet section with the logo, the heading "the global leader in dry ice technology" (Cold Jet's own description), the bear picture and four figures: founded 1988, 250+ patents, 24,000+ machines installed, 60+ countries. Source: coldjet.com/about-cold-jet, read 24.12.2026. The source line stays under the figures.
- Footer of every page: small logo plate with the same line.
- Machines page: patents updated from "more than 100" (catalog) to "more than 250" (Cold Jet site).
- Still not written anywhere: "exclusive". The exact title is waiting for Karolina.
- 24.12 (later), Avia: the picture in the home Cold Jet section is the machines, not the bear, so that it is clear the technology is the advanced machine and not the dry ice itself. Picture: the two Aero2 ULTRA machines from the cover of the Aero2 ULTRA Product Book (`images/coldjet/aero2-ultra-pair.jpg`, the cover image without its text). The text of the section says the same. The bear stays on the machines page.
- 24.12, Avia: the machines picture has no frame. It fades into the section background and its smoke carries on, faintly, under the text. Desktop: `aero2-scene-rtl.webp` (Hebrew) / `aero2-scene-ltr.webp` (English) as a layer behind the section; phone and tablet: `aero2-ultra-pair-wide.jpg` in the flow with soft top and bottom. Styles in `fx.css` (`.cj-scene*`).

## 25. Cold Jet logo for dark backgrounds, and "American company" (24.12.2026)
- The white plate is gone everywhere. The logo is now Cold Jet's own version for dark backgrounds (white mark, green tagline), taken as vector from the cover of the Aero2 ULTRA Product Book: `images/coldjet/coldjet-logo-dark.svg`. Not redrawn and not recoloured. `coldjet-logo.webp` is no longer used. Replaces decision 22.
- Text says that Cold Jet is an American company (Loveland, Ohio): home hero, home Cold Jet section, dry-ice row, llms.txt. Do not write "made in USA": Cold Jet manufactures in the USA, Denmark and Poland (coldjet.com/about-cold-jet), and the machine Karber ordered ships from Poland.

## 26. Cold Jet in the top menu (24.12.2026)
- "Cold Jet" is an item of its own in the top menu (white; yellow on its own page) and in the phone menu, on every page, and opens the machines page. It is no longer inside the Technologies dropdown.
- Below 1200px the menu button replaces the full menu, which did not fit there (`fx.css`).
- Fixed: the open phone menu was cut at 480px and hid the FAQ, language and contact items.

## 27. Copy document from Avia (24.12.2026)
- Applied to the home page, `dry-ice`, `thermal` and `cold-jet`: short sentences, one per line; fewer repeats of "התאמה", "התערבות", "ייעודי". The remaining home cards were brought to the same style.
- Hero title is now "קרבר | ניקוי תעשייתי" (replaces the 9.12 decision to keep KARBER in Latin letters there).
- Changed from the document: "אין פסולת" -> "אין פסולת נוספת" (the removed dirt remains); "לפי התקנים" -> "לפי יעדי התקן"; "פרוטוקול ניקיון" -> "פרוטוקול ניקוי"; TEC1200 "עד 70% יותר, לפי Cold Jet"; 80°C kept.
- Reports: the general text says the report documents the condition before and after (electrical jobs are photos only). Chillers: cooling performance is measured. "Power consumption measurement" is not promised until Avia confirms it is measured.

## 28. Calmer page, by the Audi reference (24.12.2026)
- Avia: the page felt aggressive, out of proportion and crowded. Measured audi.com/en at his window size (about 1288x690): largest heading 36px, section heading 28px, text 16px, no text over the pictures, one short text and one link per block. Ours were 96 / 48.
- New sizes on every page: home title 48, page titles 48, section headings 36, card titles 20, figures 40. On a phone 32 / 30 / 24.
- Hero: title, one line, one button, one text link; the Cold Jet stamp sits alone on the other side. The phone number left the hero (it is in the phone menu, contact section and footer).
- Cold Jet section: shorter heading, two lines of text instead of five.
- Top bar: "Why", "Process" and "FAQ" moved out (they are in the phone menu and the footer).
- Always check new work at 1288x690 as well as at 1440, 1920 and phone.
- Second pass, same day: technology photos 3:2 (were 4:3 and filled the window), card titles 24, section padding 96 (was 128), floating buttons 44px inside the page margin, footer links in two columns. Lines removed from the AHU photo (they followed nothing in the picture) and two of the five on the cleanroom photo.
- Avia did not find the language option on the phone (it was only inside the menu). It is now a button in the top bar on every page, "English" / "עברית", next to the menu button.
