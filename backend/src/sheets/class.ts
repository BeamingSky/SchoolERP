import { sheets, spreadsheetId } from "./googleClient";

// ✅ GET all classes
export async function getClasses() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Class!A2:D", // Assuming headers: ClassID, ClassName, Section, ClassTeacherID
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    ClassID: row[0],
    ClassName: row[1],
    Section: row[2],
    ClassTeacherID: row[3],
  }));
}

// ✅ ADD new class
export async function addClass(classData: any) {
  const values = [
    [
      classData.ClassID,
      classData.ClassName,
      classData.Section,
      classData.ClassTeacherID,
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Class!A:D",
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: "Class added successfully" };
}

// ✅ UPDATE class
export async function updateClass(rowNumber: number, classData: any) {
  const values = [
    [
      classData.ClassID,
      classData.ClassName,
      classData.Section,
      classData.ClassTeacherID,
    ],
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Class!A${rowNumber}:D${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: `Class at row ${rowNumber} updated successfully` };
}

// ✅ DELETE class
export async function deleteClass(rowNumber: number) {
  const sheetMeta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = sheetMeta.data.sheets?.find(
    (s) => s.properties?.title === "Class"
  );

  if (!sheet?.properties?.sheetId) {
    throw new Error("Class sheet not found");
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

  return { message: `Class at row ${rowNumber} deleted successfully` };
}
