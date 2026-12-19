// MWAKIFY SELLER CENTRE FUNCTIONS

function showTab(id) {
  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.remove("show");
  });

  const selected = document.getElementById(id);

  if (selected) {
    selected.classList.add("show");
  }

  document.querySelectorAll(".bottom-nav button").forEach(button => {
    button.classList.remove("active");
  });

  const buttons = document.querySelectorAll(".bottom-nav button");

  const tabs = ["dashboard", "saved", "add", "messages", "profile"];
  const index = tabs.indexOf(id);

  if (index !== -1 && buttons[index]) {
    buttons[index].classList.add("active");
  }

  window.scrollTo(0, 0);
}