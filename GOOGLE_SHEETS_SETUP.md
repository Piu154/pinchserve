# PINCHSERVE — Google Sheets Lead Collection Setup

Follow these steps to connect or update the PINCHSERVE interest form with your Google Sheet:

1. **Create a Google Sheet**
   - Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet.
   - Rename the first sheet tab to `Leads`.
   - Add these exact column headers in Row 1:
     `Timestamp | Full Name | Business Name | Email | Phone | Business Category | Interest Level | Additional Comments | Marketing Consent`
   - Copy the Spreadsheet ID from the URL (`https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`).

2. **Open Apps Script**
   - In your Google Sheet, click **Extensions → Apps Script**.
   - Replace the default code in `Code.gs` with the contents of `/google-apps-script.gs`.
   - Replace `REPLACE_WITH_YOUR_SPREADSHEET_ID` with your actual Spreadsheet ID.

3. **Deploy as a Web App**
   - Click **Deploy → New deployment**.
   - Select **Web app** as the deployment type.
   - Set **Execute as** to **Me**.
   - Set **Who has access** to **Anyone** (required for static website submissions).
   - Click **Deploy** and authorize permissions when prompted.

4. **Configure the Web App URL**
   - Copy the generated Web App URL (`https://script.google.com/macros/s/.../exec`).
   - Your current endpoint is already configured as the default in `src/config/sheets.ts` and `.env.example` (`VITE_GOOGLE_APPS_SCRIPT_URL`).
   - To update it for another environment (Netlify/Vercel), set `VITE_GOOGLE_APPS_SCRIPT_URL` in your hosting environment variables.
