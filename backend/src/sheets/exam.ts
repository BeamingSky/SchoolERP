import { sheets, spreadsheetId } from "./googleClient";

// ✅ Get all exams
export async function getExams() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Exam!A2:E", // 5 columns
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    ExamID: row[0],
    ExamName: row[1],
    ClassID: row[2],
    SubjectID: row[3],
    ExamDate: row[4],
  }));
}

// ✅ Get exam by ExamID
export async function getExamById(examId: string) {
  const exams = await getExams();
  return exams.find((e) => String(e.ExamID) === String(examId));
}

// ✅ Add new exam
export async function addExam(examData: any) {
  const values = [
    [
      examData.ExamID,
      examData.ExamName,
      examData.ClassID,
      examData.SubjectID,
      examData.ExamDate,
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Exam!A:E",
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: "Exam added successfully" };
}

// ✅ Update exam by row
export async function updateExam(rowNumber: number, examData: any) {
  const values = [
    [
      examData.ExamID,
      examData.ExamName,
      examData.ClassID,
      examData.SubjectID,
      examData.ExamDate,
    ],
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Exam!A${rowNumber}:E${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: `Exam at row ${rowNumber} updated successfully` };
}

// ✅ Delete exam by row
export async function deleteExam(rowNumber: number) {
  const sheetMeta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = sheetMeta.data.sheets?.find(
    (s) => s.properties?.title === "Exam"
  );

  if (!sheet?.properties?.sheetId) {
    throw new Error("Exam sheet not found");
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

  return { message: `Exam at row ${rowNumber} deleted successfully` };
}
