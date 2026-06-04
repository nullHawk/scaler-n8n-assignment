const data = $input.first().json;
const outboxFile = '/assignment/data/email-outbox.html';
const outboxDir = '/assignment/data';
const notificationAddress = 'surushakya@proton.me';

function escapeCell(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\n/g, '<br>');
}

const nodeName = $node.name;
const isReviewEmail = nodeName === 'Notify Human Reviewer';
const subject = isReviewEmail
  ? `Review required: ${data.ticket?.id || ''} for ${data.decision?.recommended_route || ''}`.trim()
  : `Campus support ticket ${data.ticket?.id || ''}`.trim();

const body = isReviewEmail
  ? [
      `Ticket: ${data.ticket?.id || ''}`,
      `Student: ${data.student?.name || ''} <${data.student?.email || ''}>`,
      `Route: ${data.decision?.recommended_route || ''}`,
      `Urgency: ${data.decision?.urgency_score || ''}`,
      `Reason: ${data.review?.reason || ''}`,
      `Summary: ${data.ai?.summary || ''}`,
      `Original message: ${data.ticket?.message || ''}`,
    ].join('\n')
  : data.student_reply || data.ai?.draft_reply || '';

const headers = ['Created At', 'Node', 'To', 'Subject', 'Body'];
const initialHtml = `<html>
<head>
<meta charset="utf-8">
<style>
table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; width: 100%; }
th, td { border: 1px solid #999; padding: 6px 8px; vertical-align: top; }
th { background: #e2e8f0; font-weight: 700; }
</style>
</head>
<body>
<table>
<tr>${headers.map((header) => `<th>${escapeCell(header)}</th>`).join('')}</tr>
</table>
</body>
</html>
`;

fs.mkdirSync(outboxDir, { recursive: true });
let html = fs.existsSync(outboxFile) ? fs.readFileSync(outboxFile, 'utf8') : initialHtml;
if (!html.includes('</table>')) html = initialHtml;

const values = [new Date().toISOString(), nodeName, notificationAddress, subject, body];
const row = `<tr>${values.map((value) => `<td>${escapeCell(value)}</td>`).join('')}</tr>`;
html = html.replace(/<\/table>\s*<\/body>\s*<\/html>\s*$/i, `${row}\n</table>\n</body>\n</html>\n`);
fs.writeFileSync(outboxFile, html, 'utf8');

return [
  {
    json: {
      ...data,
      email_notification: {
        mode: 'local_outbox',
        to: notificationAddress,
        subject,
        outbox_path: outboxFile,
      },
    },
  },
];
