'use strict';

const root = document.documentElement;
const toggle = document.getElementById('toggle');
const STORAGE_KEY = 'dark-mode';
const BRAIN_DUMP_KEY = 'todo-iii-brain-dump';
const brainDump = document.querySelector('[contenteditable="true"]');

if (localStorage.getItem(STORAGE_KEY) === 'true') {
  root.classList.add('dark-theme');
}

if (brainDump) {
  try {
    brainDump.textContent = localStorage.getItem(BRAIN_DUMP_KEY) || brainDump.textContent;
  } catch (error) {
    console.error('Could not restore the brain dump:', error);
  }

  brainDump.addEventListener('input', () => {
    try {
      localStorage.setItem(BRAIN_DUMP_KEY, brainDump.textContent || '');
    } catch (error) {
      console.error('Could not save the brain dump:', error);
    }
  });
}

toggle?.addEventListener('click', () => {
  const enabled = root.classList.toggle('dark-theme');
  localStorage.setItem(STORAGE_KEY, String(enabled));
});
