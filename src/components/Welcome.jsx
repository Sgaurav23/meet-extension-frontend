function Welcome() {
  return (
    <section className="welcome">
      <div className="welcome-copy">
        <p className="section-kicker">MULTILINGUAL MEETING MINUTES</p>
        <h2>Every voice,<br /><span>one clear plan.</span></h2>
        <p className="welcome-description">
          Turn multilingual team discussions into structured meeting minutes—complete with key decisions, summaries, and action items.
        </p>
      </div>
      <div className="orbital-art" aria-hidden="true">
        <div className="orbital-ring" />
        <div className="orbital-ring ring-two" />
        <div className="orbital-core"><span>✳</span></div>
        <i className="orbit-dot dot-one" />
        <i className="orbit-dot dot-two" />
      </div>
    </section>
  );
}

export default Welcome;
