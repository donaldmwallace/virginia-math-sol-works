/**
 * Virginia Math SOL (Levels 1–6) — Automatic Student PDF Emailer & Mailbox Sorter (Google Apps Script)
 *
 * 60-Second Setup (free with any Google account):
 * 1. Go to https://script.google.com (signed into your dedicated teacher mailbox) and click "New project".
 * 2. Delete the sample code and paste this entire file.
 * 3. Click "Deploy" -> "New deployment" -> gear icon -> "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 4. Click "Deploy", authorize Gmail permission once, and copy the Web App URL
 *    (it looks like https://script.google.com/macros/s/.../exec).
 * 5. Press Ctrl+Shift+E (or Cmd+Shift+E on Mac) in any Level 1–6 Worksheet Generator
 *    to paste that URL and click "Copy Hidden Class Link" to share with students.
 *
 * Automatic Student Mailbox Sorting:
 * - Every email subject starts with: [VA Math SOL] [<Student Name>] Level N · <SOL Code> ...
 * - Every email body includes a machine-readable `--- SOL_RESULT_JSON ---` block for AI analysis
 *   and automatic population of `skill-trees.html`.
 * - Optional: run `sortStudentMailboxes()` on a 5-minute time trigger
 *   to auto-create and apply Gmail labels `VA Math SOL/<Student Name>` for every incoming submission.
 */
var ROOT_LABEL = "VA Math SOL";

function doGet() {
  return ContentService
    .createTextOutput("Virginia Math SOL Automatic PDF Emailer is active.")
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var to = data.to || Session.getEffectiveUser().getEmail() || Session.getActiveUser().getEmail();
    if (!to) throw new Error("No recipient email configured.");
    var subject = data.subject || "Completed Virginia Math SOL Worksheet";
    var body = data.body || "Attached is a completed Virginia Math SOL worksheet.";
    var filename = data.filename || "completed-worksheet.pdf";
    var options = {};

    if (data.pdfBase64) {
      var bytes = Utilities.base64Decode(data.pdfBase64);
      var blob = Utilities.newBlob(bytes, "application/pdf", filename);
      options.attachments = [blob];
    }

    MailApp.sendEmail(to, subject, body, options);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Optional Gmail Trigger: auto-sort all incoming `[VA Math SOL] [<Student Name>]` threads
 * into per-student Gmail labels (`VA Math SOL/<Student Name>`).
 * Add a time-driven trigger in Apps Script (Triggers -> Add Trigger -> sortStudentMailboxes -> Every 5 minutes).
 */
function sortStudentMailboxes() {
  var root = GmailApp.getUserLabelByName(ROOT_LABEL) || GmailApp.createLabel(ROOT_LABEL);
  var threads = GmailApp.search('subject:"[VA Math SOL]" -label:"' + ROOT_LABEL + '"', 0, 50);
  for (var i = 0; i < threads.length; i++) {
    var subj = threads[i].getFirstMessageSubject() || "";
    var student = "Unsorted";
    var start = subj.indexOf("] [");
    if (start !== -1) {
      var end = subj.indexOf("]", start + 3);
      if (end !== -1) {
        student = subj.substring(start + 3, end).split("/").join(" ").split("\\").join(" ").trim() || "Unsorted";
      }
    }
    var subName = ROOT_LABEL + "/" + student;
    var sub = GmailApp.getUserLabelByName(subName) || GmailApp.createLabel(subName);
    threads[i].addLabel(root);
    threads[i].addLabel(sub);
  }
}
