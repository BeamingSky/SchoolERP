import { google } from "googleapis";

const auth = new google.auth.GoogleAuth({
  keyFile: "credentials.json",  // your service account file
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

export const sheets = google.sheets({ version: "v4", auth });
export const spreadsheetId = "1o6JiWf-oyg6Y6QrQUl93zER0l23eW_4TIkXvN6xOll4"; // spreadsheet ID
