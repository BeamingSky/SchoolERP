import { sheets, spreadsheetId } from "./googleClient";

// ✅ Get all marks
export async function getMarks() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Marks!A2:G", // 7 columns
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    MarksID: row[0],
    StudentID: row[1],
    ExamID: row[2],
    SubjectID: row[3],
    MarksObtained: row[4],
    MaximumMarks: row[5],
    Grade: row[6],
  }));
}

// ✅ Get single mark by ID
export async function getMarkById(marksId: string) {
  const marks = await getMarks();
  return marks.find((m) => m.MarksID === marksId);
}

// ✅ Add new mark
export async function addMark(newMark: any) {
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Marks!A2:G",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          newMark.MarksID,
          newMark.StudentID,
          newMark.ExamID,
          newMark.SubjectID,
          newMark.MarksObtained,
          newMark.MaximumMarks,
          newMark.Grade,
        ],
      ],
    },
  });
  return { success: true, mark: newMark };
}

// ✅ Update mark by ID
export async function updateMark(marksId: string, updatedMark: any) {
  const marks = await getMarks();
  const rowIndex = marks.findIndex((m) => m.MarksID === marksId);

  if (rowIndex === -1) return { success: false, message: "Mark not found" };

  const rowNumber = rowIndex + 2; // +2 (header row + 1-based index)

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Marks!A${rowNumber}:G${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          updatedMark.MarksID,
          updatedMark.StudentID,
          updatedMark.ExamID,
          updatedMark.SubjectID,
          updatedMark.MarksObtained,
          updatedMark.MaximumMarks,
          updatedMark.Grade,
        ],
      ],
    },
  });

  return { success: true, mark: updatedMark };
}

// ✅ Delete mark by ID
export async function deleteMark(marksId: string) {
  const marks = await getMarks();
  const rowIndex = marks.findIndex((m) => m.MarksID === marksId);

  if (rowIndex === -1) return { success: false, message: "Mark not found" };

  const rowNumber = rowIndex + 2;

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Marks!A${rowNumber}:G${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [["", "", "", "", "", "", ""]],
    },
  });

  return { success: true, message: "Mark deleted" };
}
