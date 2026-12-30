import React, { useEffect, useRef, useState } from "react";

const PASSAGE =
  "Success is not about how fast you move but how consistently you work toward your goals. Every small step takes you closer to achieving something great.";
const DURATIONS = [30, 60, 120];

export default function Typing() {
  const [duration, setDuration] = useState(60);
  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef(null);
  const running = startedAt !== null && !finished;
  useEffect(() => {
    if (!running) return undefined;
    const tick = () => {
      const next = Math.min(performance.now() - startedAt, duration * 1000);
      setElapsed(next);
      if (next >= duration * 1000) setFinished(true);
    };
    tick();
    const id = window.setInterval(tick, 100);
    return () => window.clearInterval(id);
  }, [running, startedAt, duration]);
  const reset = () => {
    setInput("");
    setStartedAt(null);
    setElapsed(0);
    setFinished(false);
  };
  const begin = () => {
    setInput("");
    setElapsed(0);
    setFinished(false);
    setStartedAt(performance.now());
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };
  const correct = [...input].reduce(
    (count, char, index) => count + (char === PASSAGE[index] ? 1 : 0),
    0,
  );
  const accuracy = input.length
    ? Math.round((correct / input.length) * 100)
    : 100;
  const wpm = elapsed > 0 ? Math.round(correct / 5 / (elapsed / 60000)) : 0;
  const remaining = Math.max(0, Math.ceil((duration * 1000 - elapsed) / 1000));
  const handleInput = (event) => {
    if (!running) return;
    const value = event.target.value.slice(0, PASSAGE.length);
    setInput(value);
    if (value === PASSAGE) {
      setElapsed(Math.min(performance.now() - startedAt, duration * 1000));
      setFinished(true);
    }
  };
  const chooseDuration = (seconds) => {
    setDuration(seconds);
    reset();
  };
  return (
    <main className="dashboard">
      <header className="hero">
        <p className="eyebrow">YOUR PERSONAL TYPING ARENA</p>
        <h1>
          Typing Speed <span>Test</span>
        </h1>
        <p className="subtitle">Find your flow. Build your speed.</p>
      </header>
      <section className="metrics" aria-label="Your results">
        <div className="metric green">
          <span className="metric-icon" aria-hidden="true">
            ↗
          </span>
          <span className="metric-label">SPEED</span>
          <strong>{wpm}</strong>
          <small>words / min</small>
        </div>
        <div className="metric blue">
          <span className="metric-icon" aria-hidden="true">
            ◎
          </span>
          <span className="metric-label">ACCURACY</span>
          <strong>{accuracy}%</strong>
          <small>correct characters</small>
        </div>
        <div className="metric purple">
          <span className="metric-icon" aria-hidden="true">
            ◷
          </span>
          <span className="metric-label">TIME LEFT</span>
          <strong>{remaining}s</strong>
          <small>seconds remaining</small>
        </div>
        <div className="metric amber">
          <span className="metric-icon" aria-hidden="true">
            ⌨
          </span>
          <span className="metric-label">CHARACTERS</span>
          <strong>{input.length}</strong>
          <small>typed</small>
        </div>
      </section>
      <section className="test-panel" aria-labelledby="test-heading">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">THE CHALLENGE</p>
            <h2 id="test-heading">Ready, set, type.</h2>
          </div>
          <span className="status">
            {running
              ? "TEST IN PROGRESS"
              : finished
                ? "TEST COMPLETE"
                : "READY WHEN YOU ARE"}
          </span>
        </div>
        <div className="duration-row">
          <span>Test duration</span>
          <div className="durations" role="group" aria-label="Test duration">
            {DURATIONS.map((seconds) => (
              <button
                key={seconds}
                type="button"
                className={duration === seconds ? "selected" : ""}
                aria-pressed={duration === seconds}
                onClick={() => chooseDuration(seconds)}
              >
                {seconds}s
              </button>
            ))}
          </div>
        </div>
        <p className="field-label" id="passage-label">
          TYPE THIS PASSAGE
        </p>
        <div className="passage">
          <span className="sr-only">{PASSAGE}</span>
          <span aria-hidden="true">
            {[...PASSAGE].map((char, index) => (
              <span
                key={index}
                className={
                  index >= input.length
                    ? ""
                    : char === input[index]
                      ? "correct"
                      : "incorrect"
                }
              >
                {char}
              </span>
            ))}
          </span>
        </div>
        <label className="field-label" htmlFor="typing-input">
          YOUR TEXT
        </label>
        <textarea
          id="typing-input"
          ref={inputRef}
          value={input}
          onChange={handleInput}
          onPaste={(event) => event.preventDefault()}
          onDrop={(event) => event.preventDefault()}
          disabled={!running}
          rows={3}
          spellCheck={false}
          placeholder="Press Start Test and begin typing here..."
          aria-describedby="passage-label test-status"
        />
        <p className="test-status" id="test-status" aria-live="polite">
          {finished
            ? input === PASSAGE
              ? "Passage complete. Great work!"
              : "Time is up. Try again!"
            : running
              ? "Type the passage; pasting and dropping are disabled. You can correct mistakes."
              : "Choose a duration and press Start Test."}
        </p>
        <div className="actions">
          <button className="start" type="button" onClick={begin}>
            {running ? "Restart Test" : finished ? "Try Again" : "Start Test"}{" "}
            <span aria-hidden="true">→</span>
          </button>
          <button className="reset" type="button" onClick={reset}>
            Reset
          </button>
        </div>
      </section>
      <footer>
        Practice makes progress <span aria-hidden="true">✦</span> Keep going
      </footer>
    </main>
  );
}
