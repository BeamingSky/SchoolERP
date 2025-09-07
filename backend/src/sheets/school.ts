import { sheets, spreadsheetId } from "./googleClient";

// ✅ Get all schools
export async function getSchools() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "School!A2:F", // 6 columns
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    SchoolID: row[0],
    SchoolName: row[1],
    Address: row[2],
    ContactNumber: row[3],
    Email: row[4],
    PrincipalName: row[5],
  }));
}

// ✅ Get school by ID
export async function getSchoolById(schoolId: string) {
  const allSchools = await getSchools();
  return allSchools.find((s) => s.SchoolID === schoolId);
}

// ✅ Add new school
export async function addSchool(school: any) {
  const values = [
    [
      school.SchoolID,
      school.SchoolName,
      school.Address,
      school.ContactNumber,
      school.Email,
      school.PrincipalName,
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "School!A:F",
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: "School added successfully" };
}

// ✅ Update school by row
export async function updateSchool(rowNumber: number, school: any) {
  const values = [
    [
      school.SchoolID,
      school.SchoolName,
      school.Address,
      school.ContactNumber,
      school.Email,
      school.PrincipalName,
    ],
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `School!A${rowNumber}:F${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: `School at row ${rowNumber} updated successfully` };
}

// ✅ Delete school by row
export async function deleteSchool(rowNumber: number) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = meta.data.sheets?.find((s) => s.properties?.title === "School");
  if (!sheet?.properties?.sheetId) throw new Error("School sheet not found");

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

  return { message: `School at row ${rowNumber} deleted successfully` };
}
