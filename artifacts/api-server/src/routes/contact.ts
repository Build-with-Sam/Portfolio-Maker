import { Router } from "express";
import { logger } from "../lib/logger";

const contactRouter = Router();

contactRouter.post("/contact", async (req, res) => {
  const { name, email, message, budget } = req.body;

  if (!name || !email || !message) {
    res.status(400).json({ error: "Name, email, and message are required." });
    return;
  }

  try {
    const sheetsClient = await getGoogleSheetsClient();
    if (!sheetsClient) {
      logger.warn("Google Sheets client not available — contact not saved");
      res.status(200).json({ success: true, note: "Received (Sheets not configured)" });
      return;
    }

    const sheetId = process.env["GOOGLE_SHEET_ID"];
    if (!sheetId) {
      logger.warn("GOOGLE_SHEET_ID env var not set");
      res.status(200).json({ success: true, note: "Received (Sheet ID not set)" });
      return;
    }

    const timestamp = new Date().toISOString();
    await sheetsClient.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: "Sheet1!A:E",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[timestamp, name, email, budget || "Not specified", message]],
      },
    });

    logger.info({ name, email }, "Contact form saved to Google Sheets");
    res.status(200).json({ success: true });
  } catch (err) {
    logger.error({ err }, "Failed to save contact form");
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

async function getGoogleSheetsClient() {
  try {
    const { getUncachableGoogleSheetClient } = await import("../lib/googleSheets");
    return getUncachableGoogleSheetClient();
  } catch {
    return null;
  }
}

export default contactRouter;
