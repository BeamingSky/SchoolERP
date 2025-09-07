import { sheets, spreadsheetId } from "./googleClient";

// Get all attendance records
export async function getAttendance() {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Attendance!A2:F", // A-F columns for Attendance table
    });

    const rows = response.data.values || [];
    return rows.map((row) => ({
      AttendanceID: row[0],
      Date: row[1],
      StudentID: row[2],
      ClassID: row[3],
      Status: row[4],
      Remarks: row[5] || "",
    }));
  } catch (err) {
    console.error("Error fetching attendance:", err);
    throw err;
  }
}

// Get attendance for a specific student
export async function getAttendanceByStudent(studentId: string) {
  const allAttendance = await getAttendance();
  return allAttendance.filter((a) => a.StudentID === studentId);
}

// Add a new attendance record
export async function addAttendance(attendance: any) {
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Attendance!A2",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          attendance.AttendanceID,
          attendance.Date,
          attendance.StudentID,
          attendance.ClassID,
          attendance.Status,
          attendance.Remarks || "",
        ],
      ],
    },
  });
  return { success: true, attendance };
}

// ✅ UPDATE attendance
export async function updateAttendance(rowNumber: number, attendance: any) {
  const range = `Attendance!A${rowNumber}:F${rowNumber}`;
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range,
    valueInputOption: "RAW",
    requestBody: {
      values: [
        [
          attendance.AttendanceID,
          attendance.Date,
          attendance.StudentID,
          attendance.ClassID,
          attendance.Status,
          attendance.Remarks,
        ],
      ],
    },
  });

  return { message: `Attendance at row ${rowNumber} updated successfully` };
}

// ✅ DELETE attendance (dynamic sheetId)
export async function deleteAttendance(rowNumber: number) {
  // find sheetId by name
  const sheetMeta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = sheetMeta.data.sheets?.find(
    (s) => s.properties?.title === "Attendance"
  );

  if (!sheet?.properties?.sheetId) {
    throw new Error("Attendance sheet not found");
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
              startIndex: rowNumber - 1, // Google Sheets uses 0-based index
              endIndex: rowNumber,
            },
          },
        },
      ],
    },
  });

  return { message: `Attendance at row ${rowNumber} deleted successfully` };
}
