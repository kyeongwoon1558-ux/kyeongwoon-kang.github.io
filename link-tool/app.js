"use strict";

const form = document.querySelector("#link-form");
const input = document.querySelector("#link-input");
const errorText = document.querySelector("#link-error");
const statusText = document.querySelector("#status");
const results = document.querySelector("#results");

// 주소를 검사한다. 괜찮으면 { href }, 아니면 { error }를 돌려준다.
function checkLink(value) {
  const text = value.trim();
  if (text === "") {
    return { error: "링크 주소를 넣어 주세요." };
  }

  let url;
  try {
    url = new URL(text);
  } catch {
    return {
      error: "주소를 다시 확인해 주세요. https:// 로 시작하는 주소를 모두 넣어야 해요.",
    };
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { error: "http:// 또는 https:// 로 시작하는 주소만 쓸 수 있어요." };
  }
  return { href: url.href };
}

// 화면에 보여 줄 때만 긴 주소를 줄인다.
function shorten(text) {
  return text.length > 100 ? text.slice(0, 100) + "…" : text;
}

function showError(message) {
  errorText.textContent = message;
  input.setAttribute("aria-invalid", "true");
  statusText.textContent = "";
  results.hidden = true;
  input.focus();
}

function clearError() {
  errorText.textContent = "";
  input.removeAttribute("aria-invalid");
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 페이지가 새로 열리는 것을 막는다

  const link = checkLink(input.value);
  if (link.error) {
    showError(link.error);
    return;
  }

  clearError();
  // 다음 단계에서 link.href로 QR코드, 바코드, 짧은 링크를 만든다.
  statusText.textContent = "확인한 주소: " + shorten(input.value.trim());
  results.hidden = false;
});
