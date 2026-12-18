#!/usr/bin/env node
"use strict";

const VERSION = "1.0.0";
const NAME = "lang-javascript";

function fib(n) {
  const count = Math.max(0, Math.min(Number.isFinite(n) ? Math.trunc(n) : 10, 50));
  const out = [];
  let a = 0;
  let b = 1;
  for (let i = 0; i < count; i++) {
    out.push(a);
    [a, b] = [b, a + b];
  }
  return out;
}

function primes(rawLimit) {
  const limit = Math.max(2, Math.min(Number.isFinite(rawLimit) ? Math.trunc(rawLimit) : 30, 200));
  const sieve = new Array(limit + 1).fill(true);
  sieve[0] = false;
  sieve[1] = false;
  for (let p = 2; p * p <= limit; p++) {
    if (!sieve[p]) continue;
    for (let m = p * p; m <= limit; m += p) sieve[m] = false;
  }
  const out = [];
  for (let i = 2; i <= limit; i++) if (sieve[i]) out.push(i);
  return out;
}

function parseIntOr(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function usage() {
  return [
    "Sunset Polyglot - JavaScript CLI v" + VERSION,
    "Usage: node index.js <command> [arg]",
    "Commands:",
    "  hello [name]    Greet someone",
    "  fib [n]         First n Fibonacci numbers (default 10)",
    "  primes [limit]  Primes up to limit (default 30)",
    "  version         Show CLI version",
  ].join("\n");
}

const [, , cmd = "help", arg = ""] = process.argv;

if (cmd === "hello") {
  console.log("Hello, " + (arg || "world") + "! Welcome to JavaScript x Sunset Polyglot.");
} else if (cmd === "fib") {
  console.log(fib(parseIntOr(arg, 10)).join(" "));
} else if (cmd === "primes") {
  console.log(primes(parseIntOr(arg, 30)).join(" "));
} else if (cmd === "version") {
  console.log(NAME + " v" + VERSION + " - sunsetcomp");
} else {
  console.log(usage());
}
