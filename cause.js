// Reasons database
const reasons = [
  {
    text: "Your smile says everything my heart needs to hear. When you smile at me, the world feels softer and brighter. I feel so lucky to love a girl as beautiful and genuine as you. ❤️",
    emoji: "😊",
    gif: "gif1.gif",
  },
  {
    text: "You are not just my girlfriend, you are my best friend and my peace. Being with you feels natural, safe, and full of happiness. I’m truly blessed to have you in my life. 💖",
    emoji: "😍",
    gif: "gif2.gif",
  },
  {
    text: "I don’t want you just for today, I want you forever. I dream about the day I can marry you and build a beautiful life together. You are the only future I see for myself. 💍❤️",
    emoji: "💍",
    gif: "gif1.gif",
  },
  {
    text: "No matter what life brings, I promise to stand beside you. I will never ignore you or leave you alone in tough times. Your happiness and your smile mean everything to me. ❤️",
    emoji: "🤗",
    gif: "gif2.gif",
  },
  {
    text: "Every single day I fall in love with you a little more. Your love makes me stronger, calmer, and happier. Loving you is the best decision I have ever made. ✨❤️",
    emoji: "🔥",
    gif: "gif1.gif",
  },
  {
    text: "You are my comfort, my safe place, and my greatest blessing. I can truly live my whole life with you. Thank you for being my partner, my love, and my forever. 💕",
    emoji: "😌",
    gif: "gif2.gif",
  },
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById("reasons-container");
const shuffleButton = document.querySelector(".shuffle-button");
const reasonCounter = document.querySelector(".reason-counter");
let isTransitioning = false;

// Create reason card with gif
function createReasonCard(reason) {
  const card = document.createElement("div");
  card.className = "reason-card";

  const text = document.createElement("div");
  text.className = "reason-text";
  text.innerHTML = `${reason.emoji} ${reason.text}`;

  const gifOverlay = document.createElement("div");
  gifOverlay.className = "gif-overlay";
  gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;

  card.appendChild(text);
  card.appendChild(gifOverlay);

  gsap.from(card, {
    opacity: 0,
    y: 50,
    duration: 0.5,
    ease: "back.out",
  });

  return card;
}

// Display new reason
function displayNewReason() {
  if (isTransitioning) return;
  isTransitioning = true;

  if (currentReasonIndex < reasons.length) {
    const card = createReasonCard(reasons[currentReasonIndex]);
    reasonsContainer.appendChild(card);

    // Update counter
    reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;

    currentReasonIndex++;

    // Check if we should transform the button
    if (currentReasonIndex === reasons.length) {
      gsap.to(shuffleButton, {
        scale: 1.1,
        duration: 0.5,
        ease: "elastic.out",
        onComplete: () => {
          shuffleButton.textContent = "Enter Our Storylane 💫";
          shuffleButton.classList.add("story-mode");
          shuffleButton.addEventListener("click", () => {
            gsap.to("body", {
              opacity: 0,
              duration: 1,
              onComplete: () => {
                window.location.href = "last.html"; // Replace with the actual URL of the next page
              },
            });
          });
        },
      });
    }

    // Create floating elements
    createFloatingElement();

    setTimeout(() => {
      isTransitioning = false;
    }, 500);
  } else {
    // Handle navigation to new page or section
    window.location.href = "#storylane";
    // Or trigger your next page functionality
  }
}

// Initialize button click
shuffleButton.addEventListener("click", () => {
  gsap.to(shuffleButton, {
    scale: 0.9,
    duration: 0.1,
    yoyo: true,
    repeat: 1,
  });
  displayNewReason();
});

// Floating elements function (same as before)
function createFloatingElement() {
  const elements = ["🌸", "✨", "💖", "🦋", "⭐"];
  const element = document.createElement("div");
  element.className = "floating";
  element.textContent = elements[Math.floor(Math.random() * elements.length)];
  element.style.left = Math.random() * window.innerWidth + "px";
  element.style.top = Math.random() * window.innerHeight + "px";
  element.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(element);

  gsap.to(element, {
    y: -500,
    duration: Math.random() * 10 + 10,
    opacity: 0,
    onComplete: () => element.remove(),
  });
}

// Custom cursor (same as before)
const cursor = document.querySelector(".custom-cursor");
document.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX - 15,
    y: e.clientY - 15,
    duration: 0.2,
  });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);
