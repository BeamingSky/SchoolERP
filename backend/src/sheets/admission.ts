import { sheets, spreadsheetId } from "./googleClient";

// ✅ Get all admissions
export async function getAdmissions() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Admissions!A2:G", // 7 columns
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    AdmissionID: row[0],
    StudentName: row[1],
    DOB: row[2],
    Gender: row[3],
    ClassApplied: row[4],
    AdmissionDate: row[5],
    Status: row[6],
  }));
}

// ✅ Get admission by ID
export async function getAdmissionById(id: string) {
  const all = await getAdmissions();
  return all.find((a) => a.AdmissionID === id);
}

// ✅ Add new admission
export async function addAdmission(admission: any) {
const values = [[
  admission.AdmissionID,
  admission.StudentName,
  admission.DOB,
  admission.Gender,
  admission.ClassApplied,
  admission.AdmissionDate,
  admission.Status || "Pending",
]];


  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Admissions!A2:G",
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { success: true, admission };
}

// ✅ Update admission by ID
export async function updateAdmission(id: string, updatedData: any) {
  const all = await getAdmissions();
  const index = all.findIndex((a) => a.AdmissionID === id);

  if (index === -1) return null;

  const rowNumber = index + 2; // because data starts at row 2
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Admission!A${rowNumber}:G${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          updatedData.AdmissionID || all[index].AdmissionID,
          updatedData.StudentName || all[index].StudentName,
          updatedData.DOB || all[index].DOB,
          updatedData.Gender || all[index].Gender,
          updatedData.ClassApplied || all[index].ClassApplied,
          updatedData.AdmissionDate || all[index].AdmissionDate,
          updatedData.Status || all[index].Status,
        ],
      ],
    },
  });

  return { success: true, admission: updatedData };
}

// ✅ Delete admission by ID
// ✅ Delete admission by AdmissionID
export async function deleteAdmissionById(admissionId: string) {
  const all = await getAdmissions();
  const index = all.findIndex(a => a.AdmissionID === admissionId);
  if (index === -1) throw new Error("Admission not found");

  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = meta.data.sheets?.find(s => s.properties?.title === "Admissions");
  if (!sheet?.properties?.sheetId) throw new Error("Admissions sheet not found");

  const rowNumber = index + 2; // because data starts at row 2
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

  return { success: true, deletedId: admissionId };
}

