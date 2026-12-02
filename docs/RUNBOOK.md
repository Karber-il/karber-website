# הפעלה

## פריסה
1. PowerShell: `cd C:\Project\karber-website`
2. `git add -A` ואז `git commit -m "תיאור קצר"`
3. `netlify.cmd deploy --prod --dir=.` (לא `netlify`, בגלל מדיניות ההרצה של PowerShell)
4. בדיקה בטלפון: karber.co.il ו-karber.co.il/training. אם רואים גרסה ישנה, לרענן פעמיים.
5. `git push`

הפריסה מעלה את כל התיקייה: האתר והמשחק יחד.

## חזרה לגרסה קודמת
1. מהיר: ב-app.netlify.com, אתר `karber`, Deploys, לבחור פריסה קודמת, Publish deploy.
2. בקוד: `git log --oneline`, ואז `git revert <מספר>` ופריסה מחדש.

## משחק האימון
- כל שינוי בקובץ תחת `training/` מחייב להעלות את המספר ב-`karber-vN` בתוך `training/sw.js`. בלי זה טלפונים ימשיכו להציג גרסה ישנה.

## פרטים
- Netlify: צוות `Karber`, אתר `karber`.
- GitHub: `Karber-il/karber-website`.
- טופס יצירת קשר: Netlify Forms.
