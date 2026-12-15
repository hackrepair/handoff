const copyButton = document.querySelector('#copy-install');
const installCommand = document.querySelector('#install-command');
const copyStatus = document.querySelector('#copy-status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(installCommand.textContent);
      copyStatus.textContent = 'Install command copied.';
    } catch {
      installCommand.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(installCommand);
      selection.removeAllRanges();
      selection.addRange(range);
      copyStatus.textContent = 'Command selected. Use your browser’s Copy shortcut.';
    }
  });
}

const stageControls = document.querySelector('.phase-controls');
const stageButtons = [...stageControls.querySelectorAll('button')];
const stagePanels = [...document.querySelectorAll('[data-panel]')];

for (const button of stageButtons) {
  button.addEventListener('click', () => {
    for (const candidate of stageButtons) {
      candidate.setAttribute('aria-pressed', String(candidate === button));
    }
    for (const panel of stagePanels) {
      panel.hidden = panel.dataset.panel !== button.dataset.stage;
    }
  });
}

for (const panel of stagePanels) {
  panel.hidden = panel.dataset.panel !== stageButtons[0].dataset.stage;
}
stageControls.hidden = false;
