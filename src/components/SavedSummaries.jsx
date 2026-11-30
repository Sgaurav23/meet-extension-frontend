import PropTypes from 'prop-types';
import useRia from '../hooks/useRia';

function SavedSummaries({ summaries, selectedSummary, loading, onRefresh, onDelete, onSelect }) {
  return (
    <section className="saved-section">
      <div className="section-heading">
        <div>
          <p className="section-kicker">YOUR LIBRARY</p>
          <h3>Saved recaps</h3>
        </div>
        <button className="refresh-button" type="button" onClick={onRefresh} disabled={loading}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>
      {summaries.length === 0 ? (
        <p className="saved-empty">
          {loading ? 'Loading saved recaps…' : 'No recaps yet. Your next meeting recap will show up here.'}
        </p>
      ) : (
        <div className="saved-list">
          {summaries.slice(0, 5).map((item) => (
            <button
              className={`saved-item ${selectedSummary?.summary === item.summary ? 'is-selected' : ''}`}
              key={`${item.id}-${item.summary.slice(0, 16)}`}
              type="button"
              onClick={() => onSelect(item)}
            >
              <span className="saved-item-title">{item.title}</span>
              <span className="saved-item-preview">{item.summary}</span>
            </button>
          ))}
        </div>
      )}

      {
        summaries.length > 0 && (
          <button className="danger-button" onClick={onDelete} type="button">
  <svg
    xmlns="http://w3.org"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
</button>
        )
      }
    </section>
  );
}

SavedSummaries.propTypes = {
  summaries: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
  })).isRequired,
  selectedSummary: PropTypes.shape({
    summary: PropTypes.string.isRequired,
  }),
  loading: PropTypes.bool.isRequired,
  onRefresh: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default SavedSummaries;
