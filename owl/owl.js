document.getElementById('href').textContent = window.location.href;
document.getElementById('protocol').textContent = window.location.protocol;
document.getElementById('hostname').textContent = window.location.hostname;
document.getElementById('port').textContent = window.location.port || '(default)';
document.getElementById('pathname').textContent = window.location.pathname;
document.getElementById('search').textContent = window.location.search || '(tidak ada)';
document.getElementById('hash').textContent = window.location.hash || '(tidak ada)';

console.log(window.location.href);
console.log(window.location.hostname);
console.log(window.location.port);
console.log(window.location.protocol);
console.log(window.location.pathname);
// console.log(window.location.assign("https://www.Telkomsel.com"));


