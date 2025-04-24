import React, { useEffect, useRef, useState } from "react";

const Typing = () => {
  const testWrapperRef = useRef(null);
  const testAreaRef = useRef(null);
  const resetButtonRef = useRef(null);
  const timerRef = useRef(null);

  const originText = `Typing tests are a fun and effective way to improve your typing speed and accuracy. 
Remember, accuracy is just as important as speed when it comes to mastering the art of typing. 
Good luck, and enjoy the challenge!`;

  const [timer, setTimer] = useState([0, 0, 0, 0]);
  const [intervalId, setIntervalId] = useState(null);
  const [timerRunning, setTimerRunning] = useState(false);

  // Add leading zero
  const leadingZero = (time) => (time <= 9 ? "0" + time : time);

  const runTimer = () => {
    setTimer((prev) => {
      const updated = [...prev];
      updated[3]++;
      updated[0] = Math.floor(updated[3] / 100 / 60);
      updated[1] = Math.floor(updated[3] / 100 - updated[0] * 60);
      updated[2] = Math.floor(
        updated[3] - updated[1] * 100 - updated[0] * 6000
      );
      return updated;
    });
  };

  useEffect(() => {
    if (timerRef.current) {
      timerRef.current.innerHTML = `${leadingZero(timer[0])}:${leadingZero(
        timer[1]
      )}:${leadingZero(timer[2])}`;
    }
  }, [timer]);

  const start = () => {
    if (testAreaRef.current.value.length === 0 && !timerRunning) {
      setTimerRunning(true);
      const id = setInterval(runTimer, 10);
      setIntervalId(id);
    }
  };

  const spellCheck = () => {
    const textEntered = testAreaRef.current.value;
    const originTextMatch = originText.substring(0, textEntered.length);

    if (textEntered === originText) {
      clearInterval(intervalId);
      testWrapperRef.current.style.borderColor = "#429890";
    } else if (textEntered === originTextMatch) {
      testWrapperRef.current.style.borderColor = "#65CCf3";
    } else {
      testWrapperRef.current.style.borderColor = "#E95D0F";
    }
  };

  const reset = () => {
    clearInterval(intervalId);
    setIntervalId(null);
    setTimer([0, 0, 0, 0]);
    setTimerRunning(false);

    testAreaRef.current.value = "";
    timerRef.current.innerHTML = "00:00:00";
    testWrapperRef.current.style.borderColor = "grey";
  };

  return (
    <div>
      <header className="masthead">
        <h1>Test Your Typing Speed</h1>
      </header>
      <main className="main">
        <article className="intro">
          <p>
            This is a typing test. Your goal is to duplicate the provided text,
            EXACTLY, in the field below. Good Luck!
          </p>
        </article>
        <section className="test-area">
          <div id="origin-text">
            <p>{originText}</p>
          </div>

          <div className="test-wrapper" ref={testWrapperRef}>
            <textarea
              id="test-area"
              ref={testAreaRef}
              rows="6"
              placeholder="The clock starts when you start typing."
              onKeyPress={start}
              onKeyUp={spellCheck}
            ></textarea>
          </div>

          <div className="meta">
            <section id="clock">
              <div className="timer" ref={timerRef}>
                00:00:00
              </div>
            </section>

            <button id="reset" onClick={reset} ref={resetButtonRef}>
              Start over
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Typing;
