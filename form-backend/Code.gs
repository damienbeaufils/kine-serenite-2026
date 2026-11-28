// Web app for the request form. Setup: README.md. Validation rules repeat shared/utils/demande.ts: change both together.

var SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
var SUBJECT = 'Nouvelle demande de massage adapté';
var MESSAGE_MAX = 1000;
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function doPost(e) {
  try {
    var data = parse(e);
    if (!data) return reply({ ok: false, error: 'validation' });
    if (data.site_web) return reply({ ok: true });
    if (!turnstileOk(data.turnstile)) return reply({ ok: false, error: 'captcha' });
    if (!isValid(data)) return reply({ ok: false, error: 'validation' });
    send(data);
    return reply({ ok: true });
  } catch (err) {
    // The error is not logged: its message could quote field values.
    return reply({ ok: false, error: 'server' });
  }
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function parse(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    return data !== null && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch (err) {
    return null;
  }
}

function turnstileOk(token) {
  if (typeof token !== 'string' || !token) return false;
  var props = PropertiesService.getScriptProperties();
  var res = UrlFetchApp.fetch(SITEVERIFY_URL, {
    method: 'post',
    payload: { secret: props.getProperty('TURNSTILE_SECRET'), response: token },
    muteHttpExceptions: true
  });
  var result = JSON.parse(res.getContentText());
  var hostnames = props.getProperty('ALLOWED_HOSTNAMES').split(',').map(function (h) { return h.trim(); });
  return result.success === true && hostnames.indexOf(result.hostname) !== -1;
}

function text(value) {
  return typeof value === 'string' ? value.trim() : null;
}

function isValid(d) {
  var courriel = text(d.courriel);
  var telephone = text(d.telephone);
  var message = text(d.message);
  if (courriel === null || telephone === null || message === null || message.length > MESSAGE_MAX) return false;
  if (!text(d.nom) || !text(d.municipalite) || !d.pour || !d.lieu || d.consentement !== true) return false;
  if (!courriel && !telephone) return false;
  if (courriel && !EMAIL_PATTERN.test(courriel)) return false;
  var digits = telephone.replace(/\D/g, '');
  if (telephone && !(digits.length === 10 || (digits.length === 11 && digits.charAt(0) === '1'))) return false;
  return true;
}

function send(d) {
  var courriel = d.courriel.trim();
  var lines = [
    'Pour : ' + (d.pour === 'moi' ? 'Moi' : 'Un proche'),
    'Nom : ' + d.nom.trim(),
    'Courriel : ' + (courriel || '(non fourni)'),
    'Téléphone : ' + (d.telephone.trim() || '(non fourni)'),
    'Lieu du soin : ' + d.lieu,
    'Municipalité : ' + d.municipalite.trim(),
    'Message : ' + (d.message.trim() || '(aucun)')
  ];
  var options = {};
  if (courriel) options.replyTo = courriel;
  MailApp.sendEmail(PropertiesService.getScriptProperties().getProperty('RECIPIENT'), SUBJECT, lines.join('\n'), options);
}
