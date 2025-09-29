//task1
var urlName = new URLSearchParams(window.location.search);
var username = urlName.get('username');
if (username) {
    document.getElementById('welcomeMessage').innerHTML = 'Welcome <span style="color: #4CAF50;">' + username + '</span>!';
} else {
    document.getElementById('welcomeMessage').innerHTML = 'Welcome!';
}

//task2
function openFacebook() {
    window.location.href = "https://www.facebook.com";
}

function openTwitter() {
    window.location.replace("https://www.twitter.com");
}

//task3
setTimeout(function() {
    alert("Welcome to our website!");
}, 3000);

//bouns
let adWindow;
function openAdAfterDelay() {
    alert("Please allow popups for this site if prompted by your browser.");
    setTimeout(function() {
        adWindow = window.open('ads.html', '_blank', 'width=800,height=600');
        if (!adWindow) {
            alert("Popup blocked! Please allow popups for this site and try again.");
        }
    }, 3000);
}
function closeAd() {
    if (adWindow) {
        adWindow.close();
    }
}