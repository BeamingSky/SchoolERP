import { sheets, spreadsheetId } from "./googleClient";

// ✅ Get all fees
export async function getFees() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Fees!A2:G", // 7 columns
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    FeeID: row[0],
    StudentID: row[1],
    FeeType: row[2],
    Amount: row[3],
    DueDate: row[4],
    PaidDate: row[5],
    Status: row[6],
  }));
}

// ✅ Get fees by StudentID
export async function getFeesByStudent(studentId: string) {
  const allFees = await getFees();
  return allFees.filter((fee) => fee.StudentID === studentId);
}

// ✅ Add new fee
export async function addFee(feeData: any) {
  const values = [
    [
      feeData.FeeID,
      feeData.StudentID,
      feeData.FeeType,
      feeData.Amount,
      feeData.DueDate,
      feeData.PaidDate,
      feeData.Status,
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Fees!A:G",
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: "Fee added successfully" };
}

// ✅ Update fee by row
export async function updateFee(rowNumber: number, feeData: any) {
  const values = [
    [
      feeData.FeeID,
      feeData.StudentID,
      feeData.FeeType,
      feeData.Amount,
      feeData.DueDate,
      feeData.PaidDate,
      feeData.Status,
    ],
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Fees!A${rowNumber}:G${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: `Fee at row ${rowNumber} updated successfully` };
}

// ✅ Delete fee by row
export async function deleteFee(rowNumber: number) {
  const sheetMeta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = sheetMeta.data.sheets?.find(
    (s) => s.properties?.title === "Fees"
  );

  if (!sheet?.properties?.sheetId) {
    throw new Error("Fees sheet not found");
  }

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId: sheet.properties.sheetId,
              dimension: "ROWS",
              startIndex: rowNumber - 1,
              endIndex: rowNumber,
            },
          },
        },
      ],
    },
  });

  return { message: `Fee at row ${rowNumber} deleted successfully` };
}
