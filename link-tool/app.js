"use strict";

// 화면에 나오는 모든 글. 언어를 더하려면 여기에 한 묶음을 더하고 index.html의 목록에도 넣는다.
const TEXT = {
  ko: {
    title: "링크 도구",
    intro: "링크 하나로 짧은 링크, QR코드, 바코드를 만들어요.",
    language: "언어 (Language)",
    linkLabel: "링크 주소",
    hint: "http:// 또는 https:// 로 시작하는 주소를 넣어 주세요. 짧은 링크를 만들려고 주소를 is.gd 사이트에 보내요.",
    make: "만들기",
    results: "결과",
    shortLink: "짧은 링크",
    qr: "QR코드",
    barcode: "바코드",
    copy: "복사",
    saveQr: "QR코드 PNG 저장",
    saveBarcode: "바코드 PNG 저장",
    checked: "확인한 주소:",
    empty: "링크 주소를 넣어 주세요.",
    invalid: "주소를 다시 확인해 주세요. https:// 로 시작하는 주소를 모두 넣어야 해요.",
    onlyHttp: "http:// 또는 https:// 로 시작하는 주소만 쓸 수 있어요.",
    shortWait: "짧은 링크를 만들고 있어요…",
    shortTimeout: "짧은 링크 사이트가 답하지 않아요. 잠시 뒤 만들기를 다시 눌러 주세요.",
    shortTooMany: "요청이 너무 많아요. 1분 뒤 만들기를 다시 눌러 주세요.",
    shortBadLink: "이 주소로는 짧은 링크를 만들 수 없어요. 주소를 다시 확인해 주세요.",
    shortDown: "짧은 링크 사이트에 문제가 있어요. 잠시 뒤 만들기를 다시 눌러 주세요.",
    shortTooLong: "짧은 링크를 만들지 못했어요. 주소가 너무 길거나 인터넷 연결에 문제가 있어요.",
    shortOffline: "짧은 링크 사이트에 연결하지 못했어요. 인터넷 연결을 확인하고 만들기를 다시 눌러 주세요.",
    copied: "복사했어요.",
    copyFailed: "자동으로 복사하지 못했어요. 선택된 링크를 직접 복사해 주세요.",
    qrNotReady: "QR코드 도구를 아직 불러오지 못했어요. 잠시 뒤 다시 눌러 보고, 그래도 안 되면 인터넷 연결을 확인하고 페이지를 새로 열어 주세요.",
    qrTooLong: "주소가 너무 길어서 QR코드를 만들 수 없어요.",
    qrImage: "입력한 주소로 연결되는 QR코드",
    barcodeWait: "짧은 링크가 나오면 만들어요…",
    barcodeNoLink: "짧은 링크를 만들지 못해서 바코드도 만들 수 없어요.",
    barcodeNotReady: "바코드 도구를 아직 불러오지 못했어요. 잠시 뒤 다시 눌러 보고, 그래도 안 되면 인터넷 연결을 확인하고 페이지를 새로 열어 주세요.",
    barcodeImage: "짧은 링크가 담긴 바코드",
  },
  en: {
    title: "Link Tool",
    intro: "Turn one link into a short link, a QR code and a barcode.",
    language: "Language",
    linkLabel: "Link address",
    hint: "Enter an address that starts with http:// or https://. We send it to is.gd to make the short link.",
    make: "Create",
    results: "Results",
    shortLink: "Short link",
    qr: "QR code",
    barcode: "Barcode",
    copy: "Copy",
    saveQr: "Save QR code as PNG",
    saveBarcode: "Save barcode as PNG",
    checked: "Address checked:",
    empty: "Please enter a link address.",
    invalid: "Please check the address. Enter the whole address, starting with https://.",
    onlyHttp: "Only addresses that start with http:// or https:// can be used.",
    shortWait: "Making the short link…",
    shortTimeout: "The short link site is not answering. Please press Create again in a moment.",
    shortTooMany: "Too many requests. Please press Create again in 1 minute.",
    shortBadLink: "A short link can't be made from this address. Please check the address.",
    shortDown: "The short link site has a problem. Please press Create again in a moment.",
    shortTooLong: "The short link could not be made. The address is too long or there is a problem with your internet connection.",
    shortOffline: "Could not connect to the short link site. Check your internet connection and press Create again.",
    copied: "Copied.",
    copyFailed: "Could not copy automatically. Please copy the selected link yourself.",
    qrNotReady: "The QR code tool has not loaded yet. Try again in a moment. If it still fails, check your internet connection and reload the page.",
    qrTooLong: "The address is too long to make a QR code.",
    qrImage: "QR code that opens the address you entered",
    barcodeWait: "This will be made when the short link is ready…",
    barcodeNoLink: "The barcode can't be made because the short link could not be made.",
    barcodeNotReady: "The barcode tool has not loaded yet. Try again in a moment. If it still fails, check your internet connection and reload the page.",
    barcodeImage: "Barcode that contains the short link",
  },
  ja: {
    title: "リンクツール",
    intro: "リンク1つから、短縮リンク、QRコード、バーコードを作ります。",
    language: "言語 (Language)",
    linkLabel: "リンクのアドレス",
    hint: "http:// または https:// で始まるアドレスを入力してください。短縮リンクを作るため、アドレスを is.gd に送ります。",
    make: "作成",
    results: "結果",
    shortLink: "短縮リンク",
    qr: "QRコード",
    barcode: "バーコード",
    copy: "コピー",
    saveQr: "QRコードをPNGで保存",
    saveBarcode: "バーコードをPNGで保存",
    checked: "確認したアドレス:",
    empty: "リンクのアドレスを入力してください。",
    invalid: "アドレスをもう一度確認してください。https:// から始まるアドレスをすべて入力してください。",
    onlyHttp: "http:// または https:// で始まるアドレスだけが使えます。",
    shortWait: "短縮リンクを作っています…",
    shortTimeout: "短縮リンクのサイトから返事がありません。少し待ってから、もう一度「作成」を押してください。",
    shortTooMany: "リクエストが多すぎます。1分後にもう一度「作成」を押してください。",
    shortBadLink: "このアドレスからは短縮リンクを作れません。アドレスをもう一度確認してください。",
    shortDown: "短縮リンクのサイトに問題があります。少し待ってから、もう一度「作成」を押してください。",
    shortTooLong: "短縮リンクを作れませんでした。アドレスが長すぎるか、インターネット接続に問題があります。",
    shortOffline: "短縮リンクのサイトに接続できませんでした。インターネット接続を確認して、もう一度「作成」を押してください。",
    copied: "コピーしました。",
    copyFailed: "自動でコピーできませんでした。選択されたリンクを自分でコピーしてください。",
    qrNotReady: "QRコードのツールをまだ読み込めていません。少し待ってからもう一度押してください。それでもだめなら、インターネット接続を確認してページを開き直してください。",
    qrTooLong: "アドレスが長すぎるため、QRコードを作れません。",
    qrImage: "入力したアドレスを開くQRコード",
    barcodeWait: "短縮リンクができたら作ります…",
    barcodeNoLink: "短縮リンクを作れなかったため、バーコードも作れません。",
    barcodeNotReady: "バーコードのツールをまだ読み込めていません。少し待ってからもう一度押してください。それでもだめなら、インターネット接続を確認してページを開き直してください。",
    barcodeImage: "短縮リンクが入ったバーコード",
  },
  "zh-Hans": {
    title: "链接工具",
    intro: "用一个链接生成短链接、二维码和条形码。",
    language: "语言 (Language)",
    linkLabel: "链接地址",
    hint: "请输入以 http:// 或 https:// 开头的地址。为了生成短链接，地址会发送到 is.gd 网站。",
    make: "生成",
    results: "结果",
    shortLink: "短链接",
    qr: "二维码",
    barcode: "条形码",
    copy: "复制",
    saveQr: "保存二维码 PNG",
    saveBarcode: "保存条形码 PNG",
    checked: "已确认的地址：",
    empty: "请输入链接地址。",
    invalid: "请再检查一下地址。需要输入以 https:// 开头的完整地址。",
    onlyHttp: "只能使用以 http:// 或 https:// 开头的地址。",
    shortWait: "正在生成短链接…",
    shortTimeout: "短链接网站没有回应。请稍后再按一次“生成”。",
    shortTooMany: "请求太多了。请在1分钟后再按一次“生成”。",
    shortBadLink: "无法用这个地址生成短链接。请再检查一下地址。",
    shortDown: "短链接网站出现了问题。请稍后再按一次“生成”。",
    shortTooLong: "未能生成短链接。地址太长，或者网络连接有问题。",
    shortOffline: "无法连接短链接网站。请检查网络连接，然后再按一次“生成”。",
    copied: "已复制。",
    copyFailed: "无法自动复制。请自己复制已选中的链接。",
    qrNotReady: "二维码工具还没有加载好。请稍后再试。如果还是不行，请检查网络连接并重新打开页面。",
    qrTooLong: "地址太长，无法生成二维码。",
    qrImage: "可打开所输入地址的二维码",
    barcodeWait: "短链接生成后就会制作…",
    barcodeNoLink: "因为没能生成短链接，所以也无法生成条形码。",
    barcodeNotReady: "条形码工具还没有加载好。请稍后再试。如果还是不行，请检查网络连接并重新打开页面。",
    barcodeImage: "包含短链接的条形码",
  },
};
const LANGUAGE_KEY = "link-tool-language"; // 고른 언어를 브라우저에 기억해 둘 때 쓰는 이름

const form = document.querySelector("#link-form");
const input = document.querySelector("#link-input");
const errorText = document.querySelector("#link-error");
const statusText = document.querySelector("#status");
const languageSelect = document.querySelector("#language");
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
let language = "ko";

// 요소에 글을 넣는다. 글의 이름(key)도 적어 두어 언어를 바꿀 때 다시 쓴다.
function setText(element, key) {
  element.dataset.text = key;
  element.textContent = TEXT[language][key];
}

function clearText(element) {
  delete element.dataset.text;
  element.textContent = "";
}

// 화면에는 안 보이고 화면 낭독기가 읽는 설명을 넣는다.
function setLabel(element, key) {
  element.dataset.label = key;
  element.setAttribute("aria-label", TEXT[language][key]);
}

function makeText(key) {
  const span = document.createElement("span");
  setText(span, key);
  return span;
}

// 화면의 모든 글을 고른 언어로 바꾼다.
function showLanguage(newLanguage) {
  language = newLanguage;
  languageSelect.value = language;
  document.documentElement.lang = language;
  document.title = TEXT[language].title;
  for (const element of document.querySelectorAll("[data-text]")) {
    setText(element, element.dataset.text);
  }
  for (const element of document.querySelectorAll("[data-label]")) {
    setLabel(element, element.dataset.label);
  }
}

// 처음 보여 줄 언어: 전에 고른 언어 → 브라우저의 언어 → 영어
function findFirstLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (Object.hasOwn(TEXT, saved)) return saved;
  } catch {
    // 저장 기능을 막아 둔 브라우저에서는 기억하지 않는다
  }
  for (const code of navigator.languages) {
    const match = Object.keys(TEXT).find((name) => name.slice(0, 2) === code.slice(0, 2));
    if (match) return match;
  }
  return "en";
}

languageSelect.addEventListener("change", () => {
  showLanguage(languageSelect.value);
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // 기억하지 못해도 지금 화면의 언어는 바뀐다
  }
});

showLanguage(findFirstLanguage());

// 주소를 검사한다. 괜찮으면 { href }, 아니면 { error: 글의 이름 }을 돌려준다.
function checkLink(value) {
  const text = value.trim();
  if (text === "") {
    return { error: "empty" };
  }

  let url;
  try {
    url = new URL(text);
  } catch {
    return { error: "invalid" };
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { error: "onlyHttp" };
  }
  return { href: url.href };
}

// 화면에 보여 줄 때만 긴 주소를 줄인다.
function shorten(text) {
  return text.length > 100 ? text.slice(0, 100) + "…" : text;
}

function showError(key) {
  setText(errorText, key);
  input.setAttribute("aria-invalid", "true");
  statusText.textContent = "";
  results.hidden = true;
  currentHref = "";
  input.focus();
}

function clearError() {
  clearText(errorText);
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

    function fail(key) {
      cleanUp();
      reject(new Error(key));
    }

    const timer = setTimeout(() => {
      fail("shortTimeout");
    }, SHORTEN_TIMEOUT);

    window[callbackName] = (answer) => {
      if (answer.shorturl) {
        cleanUp();
        resolve(answer.shorturl);
      } else if (answer.errorcode === 3) {
        fail("shortTooMany");
      } else if (answer.errorcode === 1) {
        fail("shortBadLink");
      } else {
        fail("shortDown");
      }
    };

    script.onerror = () => {
      // 주소가 아주 길면 인터넷이 멀쩡해도 사이트가 거절할 수 있다
      fail(href.length > 2000 ? "shortTooLong" : "shortOffline");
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
  clearText(copyStatus);
  setText(shortResult, "shortWait");
  barcodeSaveButton.disabled = true;
  setText(barcodeResult, "barcodeWait");

  try {
    const shortUrl = await getShortLink(href);
    if (href !== currentHref) return; // 기다리는 동안 다른 주소를 넣었다

    const link = document.createElement("a");
    link.href = shortUrl;
    link.textContent = shortUrl;
    link.target = "_blank";
    link.rel = "noopener";
    clearText(shortResult);
    shortResult.append(link);
    copyButton.disabled = false;
    makeBarcode(shortUrl);
  } catch (error) {
    if (href !== currentHref) return;
    setText(shortResult, error.message);
    setText(barcodeResult, "barcodeNoLink");
  }
}

copyButton.addEventListener("click", async () => {
  const link = shortResult.querySelector("a");
  clearText(copyStatus);
  try {
    await navigator.clipboard.writeText(link.textContent);
    setText(copyStatus, "copied");
  } catch {
    // 브라우저가 복사를 막으면 링크를 선택해 주어 직접 복사하게 한다
    getSelection().selectAllChildren(link);
    setText(copyStatus, "copyFailed");
  }
});

// QR코드를 못 만든 이유를 보여 준다. statusText에 넣으면 화면 낭독기도 읽어 준다.
function showQrProblem(key) {
  setText(qrResult, key);
  statusText.append(" / ", makeText(key));
}

// QR코드를 만든다. 만들 수 없으면 이유를 보여 준다.
function makeQr(href) {
  clearText(qrResult); // 전에 만든 QR코드를 지운다
  qrSaveButton.disabled = true;

  if (typeof QRCode === "undefined") {
    showQrProblem("qrNotReady");
    return;
  }
  if (href.length > QR_MAX_LENGTH) {
    showQrProblem("qrTooLong");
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
  const canvas = qrResult.querySelector("canvas");
  canvas.setAttribute("role", "img");
  setLabel(canvas, "qrImage");
  setLabel(qrResult.querySelector("img"), "qrImage");
  qrSaveButton.disabled = false;
}

// 바코드를 만든다. 긴 주소는 바코드가 너무 길어져서 짧은 링크를 담는다.
function makeBarcode(shortUrl) {
  if (typeof JsBarcode === "undefined") {
    setText(barcodeResult, "barcodeNotReady");
    return;
  }

  const canvas = document.createElement("canvas");
  JsBarcode(canvas, shortUrl, {
    format: "CODE128",
    margin: 20, // 둘레가 하얗게 비어 있어야 잘 읽힌다
    fontSize: 36, // 휴대폰에서 줄어들어도 글자가 보이게 한다
  });
  canvas.setAttribute("role", "img");
  setLabel(canvas, "barcodeImage");
  clearText(barcodeResult);
  barcodeResult.append(canvas);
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
  statusText.replaceChildren(makeText("checked"), " " + shorten(input.value.trim()));
  results.hidden = false;
  currentHref = link.href;
  makeQr(link.href);
  makeShortLink(link.href); // 짧은 링크가 나오면 바코드도 만든다
});
