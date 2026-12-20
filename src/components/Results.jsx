import { Confirmed, Unclear, Missing } from './Classification.jsx';
import Decisions from './Decisions.jsx';
import BriefEditor from './BriefEditor.jsx';
import Checklist from './Checklist.jsx';
import Questions from './Questions.jsx';

const TYPE_LABELS = { website: 'Website', ecommerce: 'E-commerce', webapp: 'Web app', mobile: 'Mobile app', generic: 'Not clearly stated' };

export default function Results({ analysis, onNew }) {
  return (
    <div className="results">
      <div className="results-head">
        <div>
          <h2 className="results-title">Analysis results</h2>
          <p className="muted small">
            Detected project type: <strong>{TYPE_LABELS[analysis.meta.projectType]}</strong> · {analysis.meta.words} words analysed · rule-based engine
          </p>
        </div>
        <button className="btn ghost" onClick={onNew}>Analyse a different request</button>
      </div>

      <div className="grid-3">
        <Confirmed items={analysis.confirmed} />
        <Unclear items={analysis.unclear} />
        <Missing items={analysis.missing} />
      </div>

      <Decisions items={analysis.decisions} />
      <BriefEditor brief={analysis.brief} />
      <Checklist checklist={analysis.checklist} />
      <Questions questions={analysis.questions} />
    </div>
  );
}
