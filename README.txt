OUR LITTLE DATE — SETUP GUIDE



FILES
- index.html: the website (includes the personal note, YES/NO interaction and date planner)
- Code.gs: Google Apps Script that saves submissions into your Google Sheet

PART 1 — MAKE THE GOOGLE SHEET
1. Sign into the Google account where you want the responses stored.
2. Create a blank Google Sheet. Name it "Our Little Date Responses".
3. In the sheet, click Extensions > Apps Script.
4. Delete the starter code and paste the entire contents of Code.gs.
5. Click Save.

PART 2 — DEPLOY THE SCRIPT
1. In Apps Script, click Deploy > New deployment.
2. Click the gear/type selector and choose Web app.
3. Set "Execute as" to Me.
4. Set "Who has access" to Anyone (Arya should not need to sign in).
5. Click Deploy and approve Google's permission prompt.
6. Copy the Web app URL. It should end in /exec.

PART 3 — CONNECT THE WEBSITE
1. Open index.html in Notepad or another text editor.
2. Find this line:
   const GOOGLE_SCRIPT_URL="PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
3. Replace only the placeholder text inside the quotes with the URL you copied.
4. Save the file.

PART 4 — PUBLISH THE WEBSITE
The HTML page needs to be hosted online before Arya can open it from her phone.
You can use a static website host such as GitHub Pages or Netlify. Upload index.html as the site page.
Do NOT upload Code.gs publicly; keep it in your Apps Script project.

TEST IT
Open the published website yourself, submit a test date plan, and check that a new row appears in the Google Sheet before sending Arya the link.

PRIVACY / LIMITATIONS
- Keep your Google Sheet private. Do not share its link with Arya.
- The Apps Script web-app URL is an endpoint that accepts submissions from people who have it; do not put secrets in this project.
- The form does not verify that the submitter is Arya.
- The browser uses a no-cors request, so it cannot read Google's response. The thank-you screen means the request was sent, not guaranteed saved. Always verify the test row in the Sheet.
