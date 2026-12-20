import { useState } from 'react';
import { copyToClipboard } from '../utils/clipboard.js';

// `getText` is a function so we copy the CURRENT (possibly edited) content at click time.
export default function CopyButton({ getText, label, disabled = false }) {
  const [state, setState] = useState('idle'); // idle | copied | failed

  async function handleClick() {
    const ok = await copyToClipboard(getText());
    setState(ok ? 'copied' : 'failed');
    setTimeout(() => setState('idle'), 2000);
  }

  return (
    <button className="btn secondary" onClick={handleClick} disabled={disabled} type="button">
      {state === 'copied' ? '✓ Copied!' : state === 'failed' ? 'Copy failed – select the text manually' : label}
    </button>
  );
}
