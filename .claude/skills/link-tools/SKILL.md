---
name: link-tools
description: QR코드, 바코드, 링크 줄이기 기능을 만들거나 고칠 때 사용
---
# 링크 도구 만드는 법

## 주소 검사 (가장 먼저)
`new URL(입력값)`으로 검사하고 protocol이 http: 또는 https: 일 때만 통과.
이후에는 `url.href`를 사용한다 (한글 주소가 자동 변환된다).

## 링크 줄이기: is.gd (키 필요 없음)
CORS 문제를 피하려고 fetch 대신 JSONP(script 태그)를 쓴다.
`https://is.gd/create.php?format=json&callback=함수이름&url=` + encodeURIComponent(주소)
- 성공: `{ shorturl }` / 실패: `{ errorcode, errormessage }`
- 콜백 이름은 요청마다 다르게, 끝나면 script 태그와 함수를 지운다.
- 10초 안에 답이 없거나 script 오류면 안내 문구를 보여 준다.
- 같은 주소는 다시 요청하지 않는다(결과 저장). 요청이 너무 많으면 1분 뒤 재시도.

## QR코드
`https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js`
`new QRCode(요소, { text, width: 240, height: 240 })` — 다시 만들기 전에 요소를 비운다.
QR에는 원래 주소를 담는다. 저장한 PNG 둘레에 흰 여백을 둔다.

## 바코드
`https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js`
`JsBarcode(canvas, text, { format: "CODE128", margin: 10 })`
- 긴 주소는 바코드가 너무 길어지므로 **짧은 링크**를 담는다.
- 링크 줄이기가 실패하면 바코드 대신 이유를 알려 준다.
- 휴대폰 기본 카메라는 바코드를 못 읽을 수 있다. 바코드 스캔 앱으로 확인.
