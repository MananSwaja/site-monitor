// Settings for the website. This file is NOT bundled, so you can edit it in the built folder
// without building again. Paste your Google OAuth client ID (see README.md) between the quotes.
window.SITE_MONITOR_CONFIG = {
  clientId: '580551402685-nsdban6gcane2p8o7uq689ds7eic542b.apps.googleusercontent.com',                                              // e.g. 1234567890-abc.apps.googleusercontent.com
  spreadsheetId: '1YiY1hi6_Ht8rtbFlhwB13e1BJ6H8D6kF3BZYnnBN1ws',
  refreshSeconds: 10,                                        // how often the page re-reads the sheet
  staleHours: 26,                                            // warn when a site has not finished a check for this long
  recentChanges: 150,                                        // rows shown in "Recent changes"
  // Firmware update (see README). serviceAccountEmail: the client_email of the service account the Pis use.
  serviceAccountEmail: 'peace-garden@peace-garden-status.iam.gserviceaccount.com',
  apiKey: '',                                                // only for "Choose from Drive"
  updaters: 'https://drive.google.com/drive/u/0/folders/1LaNtulNh8ZYBS5lLeYZ8N-X2xcNemHaY',
  driveLogsFolderId: 'https://drive.google.com/drive/u/0/folders/1LaNtulNh8ZYBS5lLeYZ8N-X2xcNemHaY',                                     // ID of the Shared drive folder with the daily logs (Logs page)// e.g. ['you@gmail.com', 'colleague@gmail.com']
  maxPackageKB: 5000,                                        // largest update package accepted
};
