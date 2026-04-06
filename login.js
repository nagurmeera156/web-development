// Check if user already logged in
if (localStorage.getItem("loggedIn") === "true") {
    window.location.href = "index.html";
}

// Generate random 6-digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

let currentOTP = "";
let userContact = "";

// Elements
const sendOtpBtn = document.getElementById("send-otp-btn");
const verifyOtpBtn = document.getElementById("verify-otp-btn");
const otpGroup = document.getElementById("otp-group");
const userContactInput = document.getElementById("user-contact");
const userOtpInput = document.getElementById("user-otp");
const loginMsg = document.getElementById("login-msg");

// Send OTP button click
sendOtpBtn.addEventListener("click", () => {
    userContact = userContactInput.value.trim();
    if (!userContact) {
        loginMsg.innerText = "Please enter email or phone number.";
        return;
    }

    currentOTP = generateOTP();
    console.log("Your OTP is: " + currentOTP); // Simulated OTP (for dev/testing)

    otpGroup.style.display = "block";
    verifyOtpBtn.style.display = "block";
    sendOtpBtn.style.display = "none";
    loginMsg.style.color = "green";
    loginMsg.innerText = "OTP sent to " + userContact + " (Check console for demo OTP)";
});

// Verify OTP button click
verifyOtpBtn.addEventListener("click", () => {
    const enteredOTP = userOtpInput.value.trim();
    if (enteredOTP === currentOTP) {
        // Save login state
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", userContact);
        loginMsg.style.color = "green";
        loginMsg.innerText = "Login successful! Redirecting...";
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);
    } else {
        loginMsg.style.color = "red";
        loginMsg.innerText = "Invalid OTP. Please try again.";
    }
});

function sendOTP() {
    const input = document.getElementById("email-phone").value;
    if (!input) {
        alert("Enter email or phone number");
        return;
    }

    // Generate 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000);
    localStorage.setItem("otp", otp);
    localStorage.setItem("loginInput", input);

    alert(`Your OTP is: ${otp} (for testing only)`); // Show OTP to user
    document.getElementById("otp-section").style.display = "block";
}

function verifyOTP() {
    const enteredOTP = document.getElementById("otp-input").value;
    const savedOTP = localStorage.getItem("otp");
    const input = localStorage.getItem("loginInput");

    if (enteredOTP === savedOTP) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", input);
        alert("Login successful!");
        window.location.href = "index.html"; // redirect to home page
    } else {
        alert("Invalid OTP. Try again.");
    }
}    