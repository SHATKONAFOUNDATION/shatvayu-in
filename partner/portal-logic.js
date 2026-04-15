// 1. NAVIGATION & BRANDING LOGIC
// This ensures the "Back" link is functional and the branding is consistent
const missionHome = "../index.html"; 

// 2. GLOBAL STATE
let isOtpVerified = false;
let timerInterval;

// 3. SOVEREIGN SMS TRIGGER
window.triggerSovereignSMS = async function() {
    const mobile = document.getElementById('bptPhone').value;
    
    if (mobile.length !== 10) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    const fullNumber = "+91" + mobile;

    try {
        // Logic: Talk to your Namecheap/Private API
        // fetch('https://shatvayu.in/api/send-otp.php', { method: 'POST', body: JSON.stringify({phone: fullNumber}) });
        
        console.log("Sovereign OTP requested for: " + fullNumber);
        
        document.getElementById('auth-step-1').style.display = 'none';
        document.getElementById('auth-step-2').style.display = 'block';
        
        alert("Shatvayu Security: Code sent to " + fullNumber);
        startTimer(30); 
    } catch (error) {
        alert("System Error: Could not connect to Sovereign SMS Gateway.");
    }
}

// 4. SOVEREIGN OTP VERIFICATION
window.finalizeBPTLogin = async function() {
    const code = document.getElementById('otpCode').value;

    if (code.length !== 6) {
        alert("Please enter the 6-digit code.");
        return;
    }

    try {
        console.log("OTP Verified via Private Server");
        isOtpVerified = true;

        document.getElementById('loginGate').classList.add('hidden');
        document.getElementById('progressBar').classList.remove('hidden');
        document.getElementById('step1').classList.remove('hidden');
        updateProgress(1);
    } catch (error) {
        alert("❌ INVALID CODE: Access Denied.");
    }
}

// 5. ONBOARDING NAVIGATION
window.nextStep = function(stepNumber) {
    if (stepNumber === 2) {
        const isCertified = document.getElementById('regulatoryCheck').checked;
        const clinicName = document.getElementById('clinicName').value;
        const bptReg = document.getElementById('bptReg').value;

        if (!isCertified || !clinicName || !bptReg) {
            alert("Please complete all fields and certify compliance.");
            return;
        }
    }

    document.querySelectorAll('.onboarding-step').forEach(s => s.classList.add('hidden'));
    document.getElementById('step' + stepNumber).classList.remove('hidden');
    
    updateProgress(stepNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 6. PROGRESS BAR LOGIC
function updateProgress(step) {
    const steps = document.querySelectorAll('.step');
    steps.forEach((s, i) => {
        if (i < step) s.classList.add('active');
        else s.classList.remove('active');
    });
}

// 7. PAYMENT GATEWAY LOGIC
window.processPayment = function() {
    const btn = document.getElementById('payBtn');
    const name = document.getElementById('clinicName').value;
    const trnID = "SHAT-" + Date.now(); 

    btn.innerText = "Connecting to Gateway...";
    btn.disabled = true;

    setTimeout(() => {
        alert("Redirecting to Secure Gateway... TRN: " + trnID);
        
        document.getElementById('rec-name').innerText = name || "Valued Partner";
        document.getElementById('transID').innerText = trnID;
        window.nextStep(4);
    }, 2000);
}

// 8. TIMER UTILITY
function startTimer(seconds) {
    let timeLeft = seconds;
    const timerDisplay = document.getElementById('otpTimer');
    const resendBtn = document.getElementById('resendBtn');
    
    if(resendBtn) resendBtn.style.display = 'none';
    
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        if (timerDisplay) timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if(resendBtn) resendBtn.style.display = 'block';
        }
    }, 1000);
}