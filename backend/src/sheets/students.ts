import { sheets, spreadsheetId } from "./googleClient";

// 📌 GET all students
export async function getStudents() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Students!A2:K", // assuming headers are in row 1
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    StudentID: row[0],
    Name: row[1],
    RollNumber: row[2],
    ClassID: row[3],
    Section: row[4],
    DOB: row[5],
    Gender: row[6],
    Address: row[7],
    ParentName: row[8],
    ParentContact: row[9],
    AdmissionID: row[10],
  }));
}

// 📌 ADD new student (POST)
export async function addStudent(studentData: any) {
  const values = [
    [
      studentData.StudentID,
      studentData.Name,
      studentData.RollNumber,
      studentData.ClassID,
      studentData.Section,
      studentData.DOB,
      studentData.Gender,
      studentData.Address,
      studentData.ParentName,
      studentData.ParentContact,
      studentData.AdmissionID,
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Students!A:K",
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: "Student added successfully" };
}

// 📌 UPDATE student (PUT)
export async function updateStudent(rowNumber: number, studentData: any) {
  const values = [
    [
      studentData.StudentID,
      studentData.Name,
      studentData.RollNumber,
      studentData.ClassID,
      studentData.Section,
      studentData.DOB,
      studentData.Gender,
      studentData.Address,
      studentData.ParentName,
      studentData.ParentContact,
      studentData.AdmissionID,
    ],
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Students!A${rowNumber}:K${rowNumber}`, // update exact row
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: `Student at row ${rowNumber} updated successfully` };
}

// Get sheetId dynamically by sheet name
async function getSheetIdByName(sheetName: string) {
  const response = await sheets.spreadsheets.get({
    spreadsheetId,
  });

  const sheet = response.data.sheets?.find(
    (s) => s.properties?.title === sheetName
  );

  if (!sheet?.properties?.sheetId) {
    throw new Error(`Sheet with name ${sheetName} not found`);
  }

  return sheet.properties.sheetId;
}

// 📌 DELETE student (DELETE)
export async function deleteStudent(rowNumber: number) {
  const sheetId = await getSheetIdByName("Students");

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId: 127155735,
              dimension: "ROWS",
              startIndex: rowNumber - 1, // Google Sheets index is 0-based
              endIndex: rowNumber,
            },
          },
        },
      ],
    },
  });

  return { message: `Student at row ${rowNumber} deleted successfully` };
}
