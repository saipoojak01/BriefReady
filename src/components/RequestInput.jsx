import { SAMPLES } from '../utils/samples.js';
import { MAX_INPUT_LENGTH } from '../utils/constants.js';

export default function RequestInput({ text, setText, onAnalyze, onReset, loading, error, inputRef, hasResult }) {
  const tooLong = text.length > MAX_INPUT_LENGTH;
  return (
    <section className="hero card" aria-labelledby="hero-title">
      <h1 id="hero-title">Turn unclear requests into clear project briefs.</h1>
      <p className="lead">
        Paste a client’s email or message. BriefReady separates what is confirmed from what is unclear or missing, drafts an editable brief,
        and lists the questions to ask before you start. It never invents requirements.
      </p>

      <label htmlFor="request" className="label">Client project request</label>
      <textarea
        id="request"
        ref={inputRef}
        className="textarea"
        rows={9}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={'Example: "Build a modern website. Make it simple and user-friendly. Complete it ASAP."'}
        aria-invalid={Boolean(error)}
        aria-describedby="request-help"
      />
      <div className="input-meta" id="request-help">
        <span className={tooLong ? 'counter over' : 'counter'}>{text.length.toLocaleString()} / {MAX_INPUT_LENGTH.toLocaleString()} characters</span>
      </div>

      {error && <div className="alert error" role="alert">{error}</div>}

      <div className="actions">
        <button className="btn primary" onClick={onAnalyze} disabled={loading}>
          {loading ? (<><span className="spinner" aria-hidden="true" /> Analysing…</>) : 'Analyze Requirements'}
        </button>
        {(text || hasResult) && (
          <button className="btn ghost" onClick={onReset} disabled={loading}>Clear &amp; start new</button>
        )}
      </div>

      <div className="samples">
        <span className="muted">Try an example:</span>
        {SAMPLES.map((s) => (
          <button key={s.id} className="chip" onClick={() => setText(s.text)} disabled={loading} type="button">{s.label}</button>
        ))}
      </div>

      <p className="notice">
        <strong>How it works:</strong> this MVP uses transparent keyword and pattern rules, not an AI model. It can miss nuance, so always
        review the results.
      </p>
    </section>
  );
}
