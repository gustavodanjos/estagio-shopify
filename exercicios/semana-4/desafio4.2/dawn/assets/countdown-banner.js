document.addEventListener("DOMContentLoaded", function () {
  const timerElements = document.querySelectorAll(".js-countdown-timer");

  timerElements.forEach((timer) => {
    const targetDateStr = timer.getAttribute("data-target-date");
    if (!targetDateStr) return;

    // Format fix for mobile/Safari compatibility
    const parsedDateStr = targetDateStr.replace(" ", "T");
    const targetDate = new Date(parsedDateStr).getTime();
    if (isNaN(targetDate)) return;

    const daysEl = timer.querySelector(".js-timer-days");
    const hoursEl = timer.querySelector(".js-timer-hours");
    const minutesEl = timer.querySelector(".js-timer-minutes");
    const secondsEl = timer.querySelector(".js-timer-seconds");

    function updateTimer() {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.textContent = days < 10 ? "0" + days : days;
      hoursEl.textContent = hours < 10 ? "0" + hours : hours;
      minutesEl.textContent = minutes < 10 ? "0" + minutes : minutes;
      secondsEl.textContent = seconds < 10 ? "0" + seconds : seconds;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  });
});
