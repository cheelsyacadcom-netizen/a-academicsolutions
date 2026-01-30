// EM Academic Consulting - Contact Form Redirect
const FB_PAGE_URL = "https://www.facebook.com/profile.php?id=61587138112476";
const EMAIL_TO = "cheelsyacadcom@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("leadForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const method = String(data.get("contactMethod") || "gmail").trim(); // gmail or fb
    const service = String(data.get("service") || "").trim();
    const details = String(data.get("details") || "").trim();

    const subject = `EM Academic Consulting Inquiry: ${service || "Service Request"} — ${name || "Client"}`;

    const body =
`Hello EM Academic Consulting,

Name: ${name}
Client Email: ${email}
Service Needed: ${service}

Project Details:
${details}

Thank you!`;

    // ✅ GMAIL/EMAIL: opens their mail app with YOUR email as recipient
    if (method === "gmail") {
      const mailto =
        `mailto:${encodeURIComponent(EMAIL_TO)}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      // This opens Gmail app / Mail app (depends on their device defaults)
      window.location.href = mailto;
      return;
    }

    // ✅ FACEBOOK: opens your FB page (client can message you there)
    window.open(FB_PAGE_URL, "_blank");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burger");
  const mobileNav = document.getElementById("mobileNav");

  if (!burger || !mobileNav) return;

  const openMenu = () => {
    burger.setAttribute("aria-expanded", "true");
    mobileNav.setAttribute("aria-hidden", "false");
    mobileNav.classList.add("open");
  };

  const closeMenu = () => {
    burger.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
    mobileNav.classList.remove("open");
  };

  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });

  // close when clicking a link
  mobileNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", closeMenu);
  });
});
