// Setup: README.md. Validation repeats shared/utils/demande.ts (change both together), plus the pour and lieu values and field lengths.

var SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
var SUBJECT = 'Nouvelle demande de massage adapté';
var MESSAGE_MAX = 1000;
// Well above the names, towns, emails and phone numbers the form expects.
var FIELD_MAX = 200;
var POUR = ['moi', 'proche'];
// The options of the « Lieu du soin » list in app/pages/demande-de-massage.vue.
var LIEUX = ['À domicile', 'En CHSLD', 'À l’hôpital', 'Sur table, à Clermont', 'Autre'];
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
  var nom = text(d.nom);
  var courriel = text(d.courriel);
  var telephone = text(d.telephone);
  var municipalite = text(d.municipalite);
  var message = text(d.message);
  var fields = [nom, courriel, telephone, municipalite];
  if (fields.indexOf(null) !== -1 || message === null || message.length > MESSAGE_MAX) return false;
  if (fields.some(function (value) { return value.length > FIELD_MAX; })) return false;
  if (!nom || !municipalite || POUR.indexOf(d.pour) === -1 || LIEUX.indexOf(d.lieu) === -1 || d.consentement !== true) return false;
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
  var recipient = PropertiesService.getScriptProperties().getProperty('RECIPIENT');
  var options = {};
  if (courriel) options.replyTo = courriel;
  try {
    MailApp.sendEmail(recipient, SUBJECT, lines.join('\n'), options);
  } catch (err) {
    // sendEmail can throw on a Reply-To that EMAIL_PATTERN accepts (a trailing comma, say); the address is still in the body.
    if (!options.replyTo) throw err;
    MailApp.sendEmail(recipient, SUBJECT, lines.join('\n'), {});
  }
}
