window.addEventListener("error", e => {
  alert("JS ERROR: " + e.message);
});

document.addEventListener("DOMContentLoaded", () => {
  // ====================
  // SCREENS
  // ====================
  const titleScreen = document.getElementById("title-screen");
  const tutorialScreen = document.getElementById("tutorial-screen");
  const appScreen = document.getElementById("app-screen");

  document.getElementById("enter").onclick = () => {
    titleScreen.classList.remove("active");
    tutorialScreen.classList.add("active");
  };

  document.getElementById("begin").onclick = () => {
    tutorialScreen.classList.remove("active");
    appScreen.classList.add("active");
  };

  // ====================
  // STATE
  // ====================
  let currentProfile = 0;
  let currentPhotoIndex = 0;
  let isSwiping = false;
  let introductionsComplete = false;
  let conversations = [];

  // ====================
  // NAVIGATION
  // ====================
  const pages = document.querySelectorAll(".page");

  document.querySelectorAll(".bottom-nav button").forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.page;
      if (!target) return;
      if (introductionsComplete && target === "introductions") return;
      if (btn.classList.contains("disabled")) return;

      pages.forEach(p => p.classList.remove("active"));
      document.getElementById(`page-${target}`).classList.add("active");

      if (target === "messages") {
        renderInbox();
        clearBadge();
      }
    };
  });

// ====================
  // PROFILES
  // ====================
  const profiles = [
    {
      name: "Lionel",
      age: 55,
      shortBio: "A gentleman with GARGANTUAN standards.",
      photos: ["images/lionel1.png", "images/lionel2.png", "images/lionel3.png", "images/lionel4.png", "images/lionel5.png"],
      fullBio: "I am a very sophisticated person, I would say so myself. I like to keep things classy, keep the past, it was a much simpler time. Many women in my town are ugly, they all look like gross fish, so I came on here to find some better looking women. So a perfect first date would be an old classic expensive restaurant. I hate it when people just talk and talk and talk with no end, it gets annoying and that's the problem with women nowadays, all they do is talk and I just can't take it. I love reading and also have an amazing sense of humor. My perfect vacation would be some yacht that takes us to Italy. This yacht would have to be a fancy one obviously I don’t want to be with a bunch of broke hill-billie’s. Three words that I would use to describe myself are polite, mature, and knowledgeable.",
      acceptedChat: [
        "Good evening.",
        "I am pleased you found merit in our introduction.",
        "I hope our correspondence proves worthwhile."
      ],
      rejectedChat: [
        "So. That is your decision.",
        "I had expected better judgment.",
        "Do not trouble yourself further."
      ]
    },
    {
      name: "Gladys Ponsonby",
      age: 52,
      shortBio: "A lady of life of the party.",
      photos: ["images/gladys1.png", "images/gladys2.png", "images/gladys3.png", "images/gladys4.png", "images/gladys5.png"],
      fullBio: "Even though I'm a widow, I'm still an amazing person. Always the life of the party, I'm crazy, talkative, and energetic. I am very rich, as a matter of fact, that’s why I'm on this website. I am proud of my listening skills. I can talk about anything. I'm more of a listener and hate to talk over others. My last relationship was about a year and a half ago. I love many types of alchole though I'm not an alcoholic, I do know how to control myself. Just the basics like polish vodka and poitin. My political views are right winged as I love watching the poor lose money while I gain mine. I do have a pet its a cat and her name is Nine cause she is my ninth cat.",
      acceptedChat: [
        "How charming.",
        "I wondered if you possessed discernment.",
        "Perhaps we shall speak again soon."
      ],
      rejectedChat: [
        "How DARE you!",
        "Do you know who I am?",
        "GLADYS PONSONBY has blocked you."
      ]
    },
    { name: "John Royden",
      age: 58,
      shortBio: "The greatest painter.",
      photos: ["images/painter1.png", "images/painter2.png", "images/painter3.png","images/painter5.png"],
      fullBio: "If you're seeing this, you're very lucky to see me on your Aurum page. I am an amazing and persistent person. I love to push the boundaries of people. I love painting, I do it as my occupation and ONLY charge 20(000)$ per painting. That's not too bad, and if you have seen my works you know they really are good. So maybe, just maybe, you can get a free painting from me IF you match with me. My dream vacation would be any beach with lots of women. I'm not weird, it would just be really good for my painting references. Many people are drawn to my paintings because of the way I depict them. If I had three words to describe myself they would be creative, artistic, and infallible. In a relationship I want a partner who is really comfortable around me and what I do. For me a perfect first date is a fancy restaurant, the aesthetic of the place just gets me in such a good mood.",
      acceptedChat: [ "Interesting.", "I rarely find myself intrigued.", "Let us continue this conversation." ],
      rejectedChat: [ "Very well.", "Efficiency is a virtue, I suppose.", "Goodbye." ]
     },
      {
        name: "Janet De Pelagia",
        age: 49,
        shortBio: "Quiet, perceptive, and difficult to read.",
        photos: ["images/janet2.png", "images/janet3.png", "images/janet4.png"], 
        fullBio: "I am a respectable, eyecatching woman. I turn heads everywhere I go, and I must say it is quite wonderful. I do hate men who are a bore though *cough* Lionel, but I deal with it. I love a good glass of wine or champagne, aged at least 20 years of course. I love to go for walks in the park in my free time, but my favorite hobby is gossip. Three words to describe myself would be cunning, prepossessing, and exciting. I am truly truly passionate about the art of gossip, as you see there is indeed an art to it.",
        acceptedChat: [ "…", "I was curious if you would choose me.", "Perhaps curiosity is mutual." ],
        rejectedChat: [ "I understand.", "Some things are better left unspoken."]
      }
  ];


  // ====================
  // PROFILE DISPLAY
  // ====================
  const card = document.querySelector(".profile-card");
  const profileImg = document.getElementById("profile-img");
if (currentProfile >= profiles.length) {
  introductionsComplete = true;
  return;
}

  function showProfile() {
  const p = profiles[currentProfile];
  if (!p) return;

  currentPhotoIndex = 0;

  document.getElementById("profile-name").textContent = `${p.name}, ${p.age}`;
  document.getElementById("profile-bio").textContent = p.shortBio;

  const img = document.getElementById("profile-img");
  img.src = "";
  img.src = p.photos[0];

  console.log("SHOWING PROFILE:", p.name, p.photos);
}
  showProfile();

  // ====================
  // SWIPING
  // ====================
  function handleDecision(type) {
    if (isSwiping) return;
    isSwiping = true;

const p = profiles[currentProfile];
if (!p) return;

    const messages = type === "accept" ? p.acceptedChat : p.rejectedChat;
    const glowClass = type === "accept" ? "accept" : "reject";
    const swipeClass = type === "accept" ? "swipe-right" : "swipe-left";

    card.classList.add(glowClass);

    setTimeout(() => {
      card.classList.add(swipeClass);
      card.style.opacity = "0";
    }, 150);

    setTimeout(() => {
      conversations.push({
        name: p.name,
        messages,
        preview: messages[0]
      });

     card.classList.remove("accept", "reject", "swipe-left", "swipe-right");
      card.style.opacity = "0";
      currentProfile++;

    if (currentProfile < profiles.length) {
  card.style.transform = "none"; // ← THIS is the “third part”
  showProfile();
  requestAnimationFrame(() => (card.style.opacity = "1"));
} else {
  introductionsComplete = true;
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById("page-complete").classList.add("active");
}


      showBadge();
      isSwiping = false;
    }, 1800);
  }

  document.getElementById("favor").onclick = () => handleDecision("accept");
  document.getElementById("decline").onclick = () => handleDecision("reject");

  // ====================
  // BADGE
  // ====================
  const badge = document.getElementById("badge");

  function showBadge() {
    badge.textContent = "!";
    badge.classList.remove("hidden");
  }

  function clearBadge() {
    badge.classList.add("hidden");
  }

  // ====================
  // CHAT
  // ====================
  function renderInbox() {
    const chatList = document.getElementById("chat-list");
    chatList.innerHTML = "";

    conversations.forEach((person, index) => {
      const item = document.createElement("div");
      item.className = "chat-item";

      item.innerHTML = `
        <div class="chat-name">${person.name}</div>
        <div class="chat-preview">${person.preview}</div>
      `;

      item.onclick = () => openChat(index);
      chatList.appendChild(item);
    });
  }

  function openChat(index) {
    const convo = conversations[index];
    document.getElementById("chat-name").textContent = convo.name;

    const log = document.getElementById("chat-log");
    log.innerHTML = "";

    convo.messages.forEach(msg => {
      const p = document.createElement("p");
      p.textContent = msg;
      log.appendChild(p);
    });

    pages.forEach(p => p.classList.remove("active"));
    document.getElementById("page-conversation").classList.add("active");
  }

  document.getElementById("back-to-inbox").onclick = () => {
    pages.forEach(p => p.classList.remove("active"));
    document.getElementById("page-messages").classList.add("active");
  };

  // ====================
  // FULL PROFILE MODAL
  // ====================
  const modal = document.getElementById("profile-modal");
  const modalPhoto = document.getElementById("modal-photo");

  document.getElementById("view-profile").onclick = () => {
    const p = profiles[currentProfile];
    if (!p) return;

    currentPhotoIndex = 0;
    document.getElementById("modal-name").textContent = p.name;
    document.getElementById("modal-fullbio").textContent = p.fullBio;
    modalPhoto.src = p.photos[0];

    modal.classList.add("active");
  };

  document.getElementById("photo-next").onclick = () => {
  const p = profiles[currentProfile];
  if (!p || !p.photos.length) return;

  let tries = 0;
  do {
    currentPhotoIndex = (currentPhotoIndex + 1) % p.photos.length;
    tries++;
  } while (
    tries < p.photos.length &&
    !p.photos[currentPhotoIndex]
  );

  modalPhoto.src = p.photos[currentPhotoIndex];
};

document.getElementById("photo-prev").onclick = () => {
  const p = profiles[currentProfile];
  if (!p || !p.photos.length) return;

  let tries = 0;
  do {
    currentPhotoIndex =
      (currentPhotoIndex - 1 + p.photos.length) % p.photos.length;
    tries++;
  } while (
    tries < p.photos.length &&
    !p.photos[currentPhotoIndex]
  );

  modalPhoto.src = p.photos[currentPhotoIndex];
};

  document.querySelector(".close-modal").onclick = () =>
    modal.classList.remove("active");

  modal.onclick = e => {
    if (e.target === modal) modal.classList.remove("active");
  };
});
