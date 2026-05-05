// Simple include helper (if needed)
function includeHTML(path, targetId) {
  fetch(path)
    .then(r => r.text())
    .then(html => document.getElementById(targetId).innerHTML = html)
    .catch(e => console.error('Include failed', e));
}
