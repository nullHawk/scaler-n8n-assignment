const data = $input.first().json;
const logFile = '/assignment/data/support-ticket-log.xls';
const logDir = '/assignment/data';

function escapeCell(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asList(value) {
  if (Array.isArray(value)) return value.join(', ');
  return value ?? '';
}

const headers = [
  'Logged At',
  'Event Type',
  'Ticket ID',
  'Student',
  'Email',
  'Status',
  'Route',
  'Urgency',
  'SLA',
  'Summary',
  'Risk Flags',
  'Missing Info',
  'Student Reply',
];

const values = [
  new Date().toISOString(),
  data.event_type || data.decision?.status || '',
  data.ticket?.id || '',
  data.student?.name || '',
  data.student?.email || '',
  data.decision?.status || '',
  data.decision?.recommended_route || '',
  data.decision?.urgency_score || '',
  data.decision?.sla || '',
  data.ai?.summary || '',
  asList(data.decision?.risk_flags || data.ai?.risk_flags || []),
  asList(data.ai?.missing_info || []),
  data.student_reply || data.ai?.draft_reply || '',
];

const initialHtml = `<html>
<head>
<meta charset="utf-8">
<style>
table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; }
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

fs.mkdirSync(logDir, { recursive: true });

let html = fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf8') : initialHtml;
if (!html.includes('</table>')) {
  html = initialHtml;
}

const row = `<tr>${values.map((value) => `<td>${escapeCell(value)}</td>`).join('')}</tr>`;
html = html.replace(/<\/table>\s*<\/body>\s*<\/html>\s*$/i, `${row}\n</table>\n</body>\n</html>\n`);
fs.writeFileSync(logFile, html, 'utf8');

return [
  {
    json: {
      ...data,
      excel_log_path: logFile,
    },
  },
];
