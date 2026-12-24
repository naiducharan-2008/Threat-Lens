"use strict";

window.THREATLENS_API_BASE =
  window.location.hostname === "naiducharan-2008.github.io"
    ? "https://threat-lens-backend-bjvi.onrender.com"
    : "";

const apiHealthLink = document.querySelector("[data-api-health]");
if (apiHealthLink) {
  apiHealthLink.href = `${window.THREATLENS_API_BASE}/api/health`;
}
