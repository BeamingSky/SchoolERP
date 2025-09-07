import { sheets, spreadsheetId } from "./googleClient";

// ✅ Get all notifications
export async function getNotifications() {
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Notifications!A2:F", // 6 columns
  });

  const rows = response.data.values || [];
  return rows.map((row) => ({
    NotificationID: row[0],
    Title: row[1],
    Message: row[2],
    Date: row[3],
    Audience: row[4],
    Status: row[5],
  }));
}

// ✅ Get notification by ID
export async function getNotificationById(id: string) {
  const all = await getNotifications();
  return all.find((n) => n.NotificationID === id);
}

// ✅ Add new notification
export async function addNotification(notification: {
  NotificationID: string;
  Title: string;
  Message: string;
  Date: string;
  Audience: string;
  Status: string;
}) {
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Notifications!A2:F",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          notification.NotificationID,
          notification.Title,
          notification.Message,
          notification.Date,
          notification.Audience,
          notification.Status,
        ],
      ],
    },
  });

  return { success: true, notification };
}

// ✅ Update notification by ID
export async function updateNotification(id: string, updatedData: any) {
  const all = await getNotifications();
  const index = all.findIndex((n) => n.NotificationID === id);

  if (index === -1) return null;

  const rowNumber = index + 2; // because data starts at row 2
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Notifications!A${rowNumber}:F${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [
        [
          updatedData.NotificationID || all[index].NotificationID,
          updatedData.Title || all[index].Title,
          updatedData.Message || all[index].Message,
          updatedData.Date || all[index].Date,
          updatedData.Audience || all[index].Audience,
          updatedData.Status || all[index].Status,
        ],
      ],
    },
  });

  return { success: true, notification: updatedData };
}

// ✅ Delete notification
export async function deleteNotification(id: string) {
  const all = await getNotifications();
  const index = all.findIndex((n) => n.NotificationID === id);

  if (index === -1) return null;

  // Replace with blanks
  const rowNumber = index + 2;
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `Notifications!A${rowNumber}:F${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [["", "", "", "", "", ""]] },
  });

  return { success: true, deletedId: id };
}
