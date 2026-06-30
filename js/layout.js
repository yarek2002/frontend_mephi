async function loadPartial(targetId, url) {
  const target = document.getElementById(targetId);

  if (!target) {
    return;
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to load ${url}`);
    }

    target.outerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

async function initLayout() {
  await Promise.all([
    loadPartial("site-header", "./partials/header.html"),
    loadPartial("site-footer", "./partials/footer.html"),
  ]);

  if (window.initHeader) {
    window.initHeader();
  }
}

document.addEventListener("DOMContentLoaded", initLayout);
