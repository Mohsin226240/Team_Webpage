const teamMembers = [
  {
    name: "Sarah Williams",
    role: "Frontend Developer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    bio: "Sarah is a skilled frontend developer with a passion for creating user-friendly, elegant, and high-performance web applications.",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  },
  {
    name: "James Smith",
    role: "UI/UX Designer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "James is an experienced designer focused on crafting intuitive and engaging digital experiences using modern design systems.",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  },
  {
    name: "Emily Johnson",
    role: "Backend Developer",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    bio: "Emily excels in developing robust server-side applications, building scalable RESTful APIs, and integrating databases efficiently.",
    socials: {
      linkedin: "https://linkedin.com"
    }
  },
  {
    name: "Michael Brown",
    role: "Project Manager",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
    bio: "Michael has a strong background in project planning, team coordination, and delivery management across agile workflows.",
    socials: {
      linkedin: "https://linkedin.com"
    }
  },
  {
    name: "Nora Ali",
    role: "Designer",
    image: "https://randomuser.me/api/portraits/women/30.jpg",
    bio: "Nora brings creativity to every design, working with UI kits and prototyping tools to bring ideas to life with clarity.",
    socials: {
      twitter: "https://twitter.com"
    }
  },
  {
    name: "Usman Zafar",
    role: "Developer",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    bio: "Usman specializes in both frontend and backend coding, especially in React, Node, MongoDB, and cloud deployment.",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  }
];

// Inject team cards
const grid = document.querySelector(".team-grid");

function renderMembers(role = "all") {
  grid.innerHTML = "";
  const filtered = role === "all"
    ? teamMembers
    : teamMembers.filter(member => member.role.toLowerCase().includes(role.toLowerCase()));

  filtered.forEach((member, index) => {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4";
    col.innerHTML = `
      <div class="team-card" data-index="${index}" data-bs-toggle="modal" data-bs-target="#profileModal">
        <img src="${member.image}" alt="${member.name}">
        <h5>${member.name}</h5>
        <p>${member.role}</p>
        <p class="small">${member.bio.substring(0, 90)}...</p>
        <div class="social-icons">
          ${member.socials.linkedin ? `<a href="${member.socials.linkedin}" target="_blank"><i class="bi bi-linkedin"></i></a>` : ""}
          ${member.socials.twitter ? `<a href="${member.socials.twitter}" target="_blank"><i class="bi bi-twitter"></i></a>` : ""}
        </div>
      </div>
    `;
    grid.appendChild(col);
  });
}

// Modal handling
grid.addEventListener("click", function (e) {
  const card = e.target.closest(".team-card");
  if (!card) return;

  const member = teamMembers[card.dataset.index];
  document.getElementById("modalName").innerText = member.name;
  document.getElementById("modalImage").src = member.image;
  document.getElementById("modalRole").innerText = member.role;
  document.getElementById("modalBio").innerText = member.bio;

  const modalSocials = document.getElementById("modalSocials");
  modalSocials.innerHTML = "";
  if (member.socials.linkedin) {
    modalSocials.innerHTML += `<a href="${member.socials.linkedin}" target="_blank"><i class="bi bi-linkedin"></i></a>`;
  }
  if (member.socials.twitter) {
    modalSocials.innerHTML += `<a href="${member.socials.twitter}" target="_blank"><i class="bi bi-twitter"></i></a>`;
  }
});

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMembers(btn.dataset.role);
  });
});

// Initial render
renderMembers();
