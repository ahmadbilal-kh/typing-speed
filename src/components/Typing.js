import React from "react";

const Typing = () => {
  const testWrapper = document.querySelector(".test-wrapper");
  const testArea = document.querySelector("#test-area");
  const originText = document.querySelector("#origin-text p").innerHTML;
  const resetButton = document.querySelector("#reset");
  const theTimer = document.querySelector(".timer");

  var timer = [0, 0, 0, 0];
  var interval;
  var timerRunning = false;

  // Add leading zero to numbers 9 or below (purely for aesthetics):
  function leadingZero(time) {
    if (time <= 9) {
      time = "0" + time;
    }
    return time;
  }

  // Run a standard minute/second/hundredths timer:
  function runTimer() {
    let currentTime =
      leadingZero(timer[0]) +
      ":" +
      leadingZero(timer[1]) +
      ":" +
      leadingZero(timer[2]);
    theTimer.innerHTML = currentTime;
    timer[3]++;

    timer[0] = Math.floor(timer[3] / 100 / 60);
    timer[1] = Math.floor(timer[3] / 100 - timer[0] * 60);
    timer[2] = Math.floor(timer[3] - timer[1] * 100 - timer[0] * 6000);
  }

  // Match the text entered with the provided text on the page:
  function spellCheck() {
    let textEntered = testArea.value;
    let originTextMatch = originText.substring(0, textEntered.length);

    if (textEntered == originText) {
      clearInterval(interval);
      testWrapper.style.borderColor = "#429890";
    } else {
      if (textEntered == originTextMatch) {
        testWrapper.style.borderColor = "#65CCf3";
      } else {
        testWrapper.style.borderColor = "#E95D0F";
      }
    }
  }

  // Start the timer:
  function start() {
    let textEnterdLength = testArea.value.length;
    if (textEnterdLength === 0 && !timerRunning) {
      timerRunning = true;
      interval = setInterval(runTimer, 10);
    }
    console.log(textEnterdLength);
  }

  // Reset everything:
  function reset() {
    clearInterval(interval);
    interval = null;
    timer = [0, 0, 0, 0];
    timerRunning = false;

    testArea.value = "";
    theTimer.innerHTML = "00:00:00";
    testWrapper.style.borderColor = "grey";
  }
  // Event listeners for keyboard input and the reset
  testArea.addEventListener("keypress", start, false);
  testArea.addEventListener("keyup", spellCheck, false);
  resetButton.addEventListener("click", reset, false);

  return (
    <div>
      <header className="masthead">
        <h1>Test Your Typing Speed</h1>
      </header>
      <main className="main">
        <article className="intro">
          <p>
            This is a typing test. Your goal is to duplicate the provided text,
            EXACTLY, in the field below. The timer starts when you start typing,
            and only stops when you match this text exactly. Good Luck!
          </p>
        </article>
        <section className="test-area">
          <div id="origin-text">
            <p>The quick brown fox jumps over the lazy dog.</p>
          </div>

          <div className="test-wrapper">
            <textarea
              id="test-area"
              name="textarea"
              rows="6"
              placeholder="The clock starts when you start typing."
            ></textarea>
          </div>

          <div className="meta">
            <section id="clock">
              <div className="timer">00:00:00</div>
            </section>

            <button id="reset">Start over</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Typing;
