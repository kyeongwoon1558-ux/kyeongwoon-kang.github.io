"use strict";

const form = document.querySelector("#link-form");
const input = document.querySelector("#link-input");
const errorText = document.querySelector("#link-error");
const statusText = document.querySelector("#status");
const results = document.querySelector("#results");
const shortResult = document.querySelector("#short-result");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");
const qrResult = document.querySelector("#qr-result");
const qrSaveButton = document.querySelector("#qr-save-button");
const barcodeResult = document.querySelector("#barcode-result");
const barcodeSaveButton = document.querySelector("#barcode-save-button");

const QR_SIZE = 240;
const QR_MARGIN = 48; // QR코드 둘레가 하얗게 비어 있어야 잘 읽힌다
const QR_MAX_LENGTH = 500; // 더 길면 무늬가 너무 촘촘해서 읽기 어렵다

const SHORTEN_TIMEOUT = 10000; // 10초 동안 답이 없으면 그만 기다린다
const shortLinks = new Map(); // 주소 → 짧은 링크 약속(Promise). 같은 주소를 또 요청하지 않는다
let requestCount = 0; // 콜백 이름을 요청마다 다르게 만든다
let currentHref = ""; // 지금 화면에 보이는 주소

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
  currentHref = "";
  input.focus();
}

function clearError() {
  errorText.textContent = "";
  input.removeAttribute("aria-invalid");
}

// is.gd에 짧은 링크를 부탁한다. script 태그로 답을 받는 방법(JSONP)을 쓴다.
function requestShortLink(href) {
  return new Promise((resolve, reject) => {
    requestCount += 1;
    const callbackName = "isgdCallback" + requestCount;
    const script = document.createElement("script");

    function cleanUp() {
      clearTimeout(timer);
      script.remove();
      delete window[callbackName];
    }

    function fail(message) {
      cleanUp();
      reject(new Error(message));
    }

    const timer = setTimeout(() => {
      fail("짧은 링크 사이트가 답하지 않아요. 잠시 뒤 만들기를 다시 눌러 주세요.");
    }, SHORTEN_TIMEOUT);

    window[callbackName] = (answer) => {
      if (answer.shorturl) {
        cleanUp();
        resolve(answer.shorturl);
      } else if (answer.errorcode === 3) {
        fail("요청이 너무 많아요. 1분 뒤 만들기를 다시 눌러 주세요.");
      } else if (answer.errorcode === 1) {
        fail("이 주소로는 짧은 링크를 만들 수 없어요. 주소를 다시 확인해 주세요.");
      } else {
        fail("짧은 링크 사이트에 문제가 있어요. 잠시 뒤 만들기를 다시 눌러 주세요.");
      }
    };

    script.onerror = () => {
      // 주소가 아주 길면 인터넷이 멀쩡해도 사이트가 거절할 수 있다
      fail(
        href.length > 2000
          ? "짧은 링크를 만들지 못했어요. 주소가 너무 길거나 인터넷 연결에 문제가 있어요."
          : "짧은 링크 사이트에 연결하지 못했어요. 인터넷 연결을 확인하고 만들기를 다시 눌러 주세요."
      );
    };
    script.src =
      "https://is.gd/create.php?format=json&callback=" + callbackName +
      "&url=" + encodeURIComponent(href);
    document.head.append(script);
  });
}

// 전에 만든 짧은 링크가 있으면 그것을 쓰고, 없으면 새로 부탁한다.
function getShortLink(href) {
  if (!shortLinks.has(href)) {
    const request = requestShortLink(href);
    request.catch(() => shortLinks.delete(href)); // 실패하면 다시 시도할 수 있게 지운다
    shortLinks.set(href, request);
  }
  return shortLinks.get(href);
}

async function makeShortLink(href) {
  copyButton.disabled = true;
  copyStatus.textContent = "";
  shortResult.textContent = "짧은 링크를 만들고 있어요…";
  barcodeSaveButton.disabled = true;
  barcodeResult.textContent = "짧은 링크가 나오면 만들어요…";

  try {
    const shortUrl = await getShortLink(href);
    if (href !== currentHref) return; // 기다리는 동안 다른 주소를 넣었다

    const link = document.createElement("a");
    link.href = shortUrl;
    link.textContent = shortUrl;
    link.target = "_blank";
    link.rel = "noopener";
    shortResult.replaceChildren(link);
    copyButton.disabled = false;
    makeBarcode(shortUrl);
  } catch (error) {
    if (href !== currentHref) return;
    shortResult.textContent = error.message;
    barcodeResult.textContent = "짧은 링크를 만들지 못해서 바코드도 만들 수 없어요.";
  }
}

copyButton.addEventListener("click", async () => {
  const link = shortResult.querySelector("a");
  copyStatus.textContent = "";
  try {
    await navigator.clipboard.writeText(link.textContent);
    copyStatus.textContent = "복사했어요.";
  } catch {
    // 브라우저가 복사를 막으면 링크를 선택해 주어 직접 복사하게 한다
    getSelection().selectAllChildren(link);
    copyStatus.textContent = "자동으로 복사하지 못했어요. 선택된 링크를 직접 복사해 주세요.";
  }
});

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

// 바코드를 만든다. 긴 주소는 바코드가 너무 길어져서 짧은 링크를 담는다.
function makeBarcode(shortUrl) {
  if (typeof JsBarcode === "undefined") {
    barcodeResult.textContent =
      "바코드 도구를 아직 불러오지 못했어요. 잠시 뒤 다시 눌러 보고, 그래도 안 되면 인터넷 연결을 확인하고 페이지를 새로 열어 주세요.";
    return;
  }

  const canvas = document.createElement("canvas");
  JsBarcode(canvas, shortUrl, {
    format: "CODE128",
    margin: 20, // 둘레가 하얗게 비어 있어야 잘 읽힌다
    fontSize: 36, // 휴대폰에서 줄어들어도 글자가 보이게 한다
  });
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "짧은 링크가 담긴 바코드");
  barcodeResult.replaceChildren(canvas);
  barcodeSaveButton.disabled = false;
}

barcodeSaveButton.addEventListener("click", () => {
  savePng(barcodeResult.querySelector("canvas"), "barcode.png");
});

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
  statusText.textContent = "확인한 주소: " + shorten(input.value.trim());
  results.hidden = false;
  currentHref = link.href;
  makeQr(link.href);
  makeShortLink(link.href); // 짧은 링크가 나오면 바코드도 만든다
});
