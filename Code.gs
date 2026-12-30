function doPost(e) {
  const SHEET_NAME = "Date Responses";
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Submitted at", "Name", "Date", "Time", "Date idea", "Custom idea", "Place", "Message"]);
    sheet.setFrozenRows(1);
  }
  sheet.appendRow([
    new Date(), data.name || "Arya", data.date || "", data.time || "",
    data.idea || "", data.customIdea || "", data.place || "", data.message || ""
  ]);
  return ContentService.createTextOutput("Saved");
}