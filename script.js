function showMessage() {
    let message = document.getElementById("message");
    message.style.display = "block";

    setTimeout(() => {
        message.classList.add("show");
    }, 100);
    const text = "I have something beautiful to tell you...";
    let i = 0;
    document.getElementById("typing").innerHTML = "";
    let typing = setInterval(() => {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        if (i >= text.length) {
            clearInterval(typing);
        }
          if (i >= text.length) {
          clearInterval(typing);
          document.getElementById("nextBtn").style.display = "inline-block";
        }
        }, 60);
      for(let j = 0; j < 20; j++){
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.className = "heart";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = window.innerHeight + "px";
        document.body.appendChild(heart);
        setTimeout(() => {
            heart.remove();
        },4000);
        }
    }
        function showLetter() {
        document.getElementById("letter").style.display = "block";
        document.getElementById("nextBtn").style.display = "none";
        }