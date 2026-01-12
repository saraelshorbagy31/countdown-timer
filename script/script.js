// Countdown Timer Logic
const countdown = () => {
    const countDate = new Date("March 15, 2026 00:00:00").getTime();
    const now = new Date().getTime();
    const gap = countDate - now;

    const second = 1000, minute = second * 60, hour = minute * 60, day = hour * 24;

    document.getElementById("days").innerText = Math.floor(gap / day);
    document.getElementById("hours").innerText = Math.floor((gap % day) / hour);
    document.getElementById("minutes").innerText = Math.floor((gap % hour) / minute);
    document.getElementById("seconds").innerText = Math.floor((gap % minute) / second);
};

setInterval(countdown, 1000);

// Form Submission Handling
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    this.classList.add('hidden');
    document.getElementById('formFeedback').classList.remove('hidden');
    console.log("Form Submitted Successfully");
});