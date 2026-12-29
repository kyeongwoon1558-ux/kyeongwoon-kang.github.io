"use strict";

const form = document.querySelector("#link-form");
const input = document.querySelector("#link-input");
const errorText = document.querySelector("#link-error");
const statusText = document.querySelector("#status");
const results = document.querySelector("#results");
const qrResult = document.querySelector("#qr-result");
const qrSaveButton = document.querySelector("#qr-save-button");

const QR_SIZE = 240;
const QR_MARGIN = 48; // QR코드 둘레가 하얗게 비어 있어야 잘 읽힌다
const QR_MAX_LENGTH = 500; // 더 길면 무늬가 너무 촘촘해서 읽기 어렵다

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

// QR코드를 못 만든 이유를 보여 준다. statusText에 넣으면 화면 낭독기도 읽어 준다.
function showQrProblem(message) {
  qrResult.textContent = message;
  statusText.textContent += " / " + message;
}

// QR코드를 만든다. 만들 수 없으면 이유를 보여 준다.
function makeQr(href) {
  qrResult.textContent = ""; // 전에 만든 QR코드를 지운다
  qrSaveButton.disabled = true;

  if (typeof QRCode === "undefined") {
    showQrProblem(
      "QR코드 도구를 아직 불러오지 못했어요. 잠시 뒤 다시 눌러 보고, 그래도 안 되면 인터넷 연결을 확인하고 페이지를 새로 열어 주세요."
    );
    return;
  }
  if (href.length > QR_MAX_LENGTH) {
    showQrProblem("주소가 너무 길어서 QR코드를 만들 수 없어요.");
    return;
  }

  new QRCode(qrResult, {
    text: href,
    width: QR_SIZE,
    height: QR_SIZE,
    correctLevel: QRCode.CorrectLevel.M,
  });
  qrResult.removeAttribute("title");
  // 라이브러리는 기기에 따라 img나 canvas 중 하나만 보여 준다. 둘 다 설명을 붙인다.
  const description = "입력한 주소로 연결되는 QR코드";
  const canvas = qrResult.querySelector("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", description);
  qrResult.querySelector("img").alt = description;
  qrSaveButton.disabled = false;
}

// 그림을 PNG 파일로 내려받는다.
function savePng(canvas, fileName) {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = fileName;
  link.click();
}

qrSaveButton.addEventListener("click", () => {
  const picture = document.createElement("canvas");
  picture.width = QR_SIZE + QR_MARGIN * 2;
  picture.height = QR_SIZE + QR_MARGIN * 2;

  const pen = picture.getContext("2d");
  pen.fillStyle = "#ffffff";
  pen.fillRect(0, 0, picture.width, picture.height);
  pen.drawImage(qrResult.querySelector("canvas"), QR_MARGIN, QR_MARGIN);
  savePng(picture, "qrcode.png");
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 페이지가 새로 열리는 것을 막는다

  const link = checkLink(input.value);
  if (link.error) {
    showError(link.error);
    return;
  }

  clearError();
  // 다음 단계에서 바코드와 짧은 링크도 만든다.
  statusText.textContent = "확인한 주소: " + shorten(input.value.trim());
  results.hidden = false;
  makeQr(link.href);
});
