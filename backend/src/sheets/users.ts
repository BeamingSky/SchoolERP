import { sheets, spreadsheetId } from "./googleClient";

// ✅ Get all users
export async function getUsers(): Promise<any[]> {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Users!A2:G", // 7 columns
  });

  const rows: any[][] = response.data.values || [];

  return rows
    .filter((row) => row.length === 7) // only full rows
    .map((row) => ({
      UserID: row[0],
      Username: row[1],
      Password: row[2],
      Role: row[3],
      LinkedID: row[4],
      Email: row[5],
      Status: row[6],
    }));
}

// ✅ Get user by UserID
export async function getUserById(userId: string) {
  const allUsers = await getUsers();
  return allUsers.find((u) => u.UserID === userId);
}

// ✅ Add new user
export async function addUser(user: any) {
  const values = [
    [
      user.UserID,
      user.Username,
      user.Password,
      user.Role,
      user.LinkedID,
      user.Email,
      user.Status,
    ],
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Users!A:G",
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values },
  });

  return { message: "User added successfully", user };
}

// ✅ Update user by UserID
export async function updateUserById(userId: string, user: any) {
  const allUsers = await getUsers();
  const rowIndex = allUsers.findIndex((u) => u.UserID === userId);
  if (rowIndex === -1) throw new Error("User not found");

  const rowNumber = rowIndex + 2; // since first data row is A2
  const values = [
    [
      user.UserID,
      user.Username,
      user.Password,
      user.Role,
      user.LinkedID,
      user.Email,
      user.Status,
    ],
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Users!A${rowNumber}:G${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });

  return { message: `User ${userId} updated successfully` };
}

// ✅ Delete user by UserID
export async function deleteUserById(userId: string) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheet = meta.data.sheets?.find((s) => s.properties?.title === "Users");
  if (!sheet?.properties?.sheetId) throw new Error("Users sheet not found");

  const allUsers = await getUsers();
  const rowIndex = allUsers.findIndex((u) => u.UserID === userId);
  if (rowIndex === -1) throw new Error("User not found");

  const rowNumber = rowIndex + 1; // +1 because batchUpdate uses zero-based index including header

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId: sheet.properties.sheetId,
              dimension: "ROWS",
              startIndex: rowNumber,
              endIndex: rowNumber + 1,
            },
          },
        },
      ],
    },
  });

  return { message: `User ${userId} deleted successfully` };
}
