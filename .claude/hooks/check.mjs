// 파일을 저장할 때마다 자동 검사. 문제가 있으면 Claude에게 알려 준다(exit 2).
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

let file;
try {
  file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path;
} catch {
  process.exit(0);
}
if (!file || !/\.(html|js)$/i.test(file)) process.exit(0);

const code = readFileSync(file, "utf8");
const problems = [];

if (/\.js$/i.test(file)) {
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  } catch (e) {
    problems.push("자바스크립트 문법 오류:\n" + e.stderr.toString());
  }
}
if (/\.innerHTML\s*\+?=(?!\s*(""|''|``)\s*;)/.test(code))
  problems.push("innerHTML에 값을 넣고 있어요. textContent를 사용하세요.");
if (/<script[^>]+src=["']http:\/\//i.test(code))
  problems.push("스크립트 주소는 https를 사용하세요.");
if (/\.html$/i.test(file) && !/name=["']viewport["']/i.test(code))
  problems.push("휴대폰용 viewport meta 태그가 없어요.");

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(2);
}
