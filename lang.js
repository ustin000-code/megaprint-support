if (new URLSearchParams(location.search).get("lang") === "ru") {
  document.documentElement.lang = "ru";
  document.title = document.querySelector("title").dataset.ru;
}
