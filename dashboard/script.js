'use strict';

const root = document.documentElement;
const toggle = document.getElementById('toggle');
const STORAGE_KEY = 'dark-mode';

if (localStorage.getItem(STORAGE_KEY) === 'true') {
  root.classList.add('dark-theme');
}

toggle?.addEventListener('click', () => {
  const enabled = root.classList.toggle('dark-theme');
  localStorage.setItem(STORAGE_KEY, String(enabled));
});
