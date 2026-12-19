import fs from 'node:fs';
import path from 'node:path';

const CSV_HEADER =
  'Submitted At (UTC),Source,Name,Email,Subject,Message,Mail Sent,IP Address\r\n';
const LOG_HEADER =
  '# The Ad Company — Local Contact Form Submission Logs\n# Each submission from the website quote/contact forms is appended below.\n';

function csvEscape(val) {
  const clean = String(val ?? '').replace(/\r?\n/g, ' ').trim();
  const guarded =
    clean !== '' &&
    /^[=+@\t\r-]/.test(clean) &&
    !/^\+?[0-9\s\-().]+$/.test(clean)
      ? `'${clean}`
      : clean;
  if (/[",\n\r]/.test(guarded)) {
    return `"${guarded.replace(/"/g, '""')}"`;
  }
  return guarded;
}

function appendToSubmissionDir(dir, logLine, csvLine) {
  fs.mkdirSync(dir, { recursive: true });

  const logFile = path.join(dir, 'contact-submissions.log');
  if (!fs.existsSync(logFile)) {
    fs.writeFileSync(logFile, LOG_HEADER, 'utf8');
  }
  fs.appendFileSync(logFile, logLine, 'utf8');

  const csvFile = path.join(dir, 'leads.csv');
  if (!fs.existsSync(csvFile) || fs.statSync(csvFile).size === 0) {
    fs.writeFileSync(csvFile, Buffer.from('\uFEFF' + CSV_HEADER, 'utf8'));
  }
  fs.appendFileSync(csvFile, csvLine, 'utf8');
}

function createContactMiddleware(rootDir) {
  return (req, res, next) => {
    const urlPath = (req.url || '').split('?')[0];
    if (urlPath !== '/contact.php') {
      next();
      return;
    }

    res.setHeader('Content-Type', 'application/json; charset=UTF-8');

    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.end(
        JSON.stringify({
          success: false,
          error: 'Method not allowed. Please submit via POST.',
        })
      );
      return;
    }

    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        const data = JSON.parse(raw || '{}');

        const website = String(data.website ?? '').trim();
        if (website !== '') {
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              success: true,
              message: 'Thank you! Your inquiry has been received.',
            })
          );
          return;
        }

        const name = String(data.name ?? '')
          .replace(/[\r\n]/g, ' ')
          .trim();
        const email = String(data.email ?? '')
          .replace(/[\r\n]/g, ' ')
          .trim();
        const subject = String(data.subject ?? '')
          .replace(/[\r\n]/g, ' ')
          .trim();
        const message = String(data.message ?? '').trim();
        const source = String(data.source ?? 'Website')
          .replace(/[\r\n]/g, ' ')
          .trim();

        if (name.length < 2) {
          res.statusCode = 400;
          res.end(
            JSON.stringify({ success: false, error: 'Please enter your name.' })
          );
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          res.statusCode = 400;
          res.end(
            JSON.stringify({
              success: false,
              error: 'Please enter a valid email address.',
            })
          );
          return;
        }

        if (message.length < 5) {
          res.statusCode = 400;
          res.end(
            JSON.stringify({
              success: false,
              error: 'Please tell us a bit about your project.',
            })
          );
          return;
        }

        const submittedAt =
          new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
        const ip =
          String(req.headers['x-forwarded-for'] ?? '') ||
          req.socket?.remoteAddress ||
          '127.0.0.1';
        const ua = String(req.headers['user-agent'] ?? 'local');
        const flatMsg = message.replace(/\r?\n/g, ' ');

        const logLine = `[${submittedAt}] [Source: ${source}] Name: ${name} | Email: ${email} | Subject: ${subject || '-'} | MailSent: LOCAL | IP: ${ip} | UA: ${ua} | Message: ${flatMsg}\n`;
        const csvLine =
          [
            csvEscape(submittedAt),
            csvEscape(source),
            csvEscape(name),
            csvEscape(email),
            csvEscape(subject || '-'),
            csvEscape(flatMsg),
            csvEscape('Local Saved'),
            csvEscape(ip),
          ].join(',') + '\r\n';

        appendToSubmissionDir(
          path.join(rootDir, 'public', 'submissions'),
          logLine,
          csvLine
        );

        const distDir = path.join(rootDir, 'dist');
        if (fs.existsSync(distDir)) {
          appendToSubmissionDir(
            path.join(distDir, 'submissions'),
            logLine,
            csvLine
          );
        }

        res.statusCode = 200;
        res.end(
          JSON.stringify({
            success: true,
            logged: true,
            excelSaved: true,
            message:
              'Thank you! Your inquiry has been saved and our Dubai team will reach out shortly.',
          })
        );
      } catch {
        res.statusCode = 400;
        res.end(
          JSON.stringify({
            success: false,
            error: 'Invalid request payload.',
          })
        );
      }
    });
  };
}

export function localContactPlugin() {
  return {
    name: 'local-contact-submissions',
    configureServer(server) {
      server.middlewares.use(createContactMiddleware(server.config.root));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createContactMiddleware(server.config.root));
    },
  };
}
