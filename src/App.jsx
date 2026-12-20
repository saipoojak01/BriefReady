import { useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import InfoSections from './components/InfoSections.jsx';
import RequestInput from './components/RequestInput.jsx';
import Results from './components/Results.jsx';
import { analyzeRequest } from './services/api.js';

export default function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [runId, setRunId] = useState(0); // changes on every analysis so editors reset
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  async function handleAnalyze() {
    if (!text.trim()) {
      setError('Please paste a client project request before analysing.');
      inputRef.current?.focus();
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await analyzeRequest(text);
      setAnalysis(result);
      setRunId((n) => n + 1);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setText('');
    setAnalysis(null);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    inputRef.current?.focus();
  }

  return (
    <>
      <Navbar />
      <main className="container" id="top">
        <div id="get-started" className="anchor-block">
        <RequestInput
          text={text}
          setText={setText}
          onAnalyze={handleAnalyze}
          onReset={handleReset}
          loading={loading}
          error={error}
          inputRef={inputRef}
          hasResult={Boolean(analysis)}
        />
        </div>
        {analysis && (
          <div ref={resultsRef} className="results-anchor">
            <Results key={runId} analysis={analysis} onNew={handleReset} />
          </div>
        )}
        <InfoSections />
      </main>
      <Footer />
    </>
  );
}
