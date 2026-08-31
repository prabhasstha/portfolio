"use client";

import { useEffect, useState } from "react";

const LINES = [
  [{ text: "const", className: "kw" }, { text: " developer = {" }],
  [{ text: "  name: " }, { text: '"Prabhas Shrestha"', className: "str" }, { text: "," }],
  [{ text: "  role: " }, { text: '"Full-Stack Developer"', className: "str" }, { text: "," }],
  [
    { text: "  stack: [" },
    { text: '"React"', className: "str" },
    { text: ", " },
    { text: '"Node"', className: "str" },
    { text: ", " },
    { text: '"TS"', className: "str" },
    { text: "]," },
  ],
  [{ text: "  focus: " }, { text: '"clean code, clean UI"', className: "str" }, { text: "," }],
  [{ text: "  status: " }, { text: '"available for work"', className: "str" }],
  [{ text: "};" }],
];

function buildChars() {
  const chars = [];
  LINES.forEach((line, lineIdx) => {
    line.forEach((seg) => {
      for (const ch of seg.text) {
        chars.push({ char: ch, className: seg.className });
      }
    });
    if (lineIdx < LINES.length - 1) {
      chars.push({ char: "\n" });
    }
  });
  return chars;
}

const CHARS = buildChars();

export default function Terminal() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= CHARS.length) return;
    const id = setTimeout(() => setCount((c) => c + 1), 16);
    return () => clearTimeout(id);
  }, [count]);

  const visible = CHARS.slice(0, count);

  const groups = [];
  for (const c of visible) {
    const last = groups[groups.length - 1];
    if (last && last.className === c.className) {
      last.text += c.char;
    } else {
      groups.push({ text: c.char, className: c.className });
    }
  }

  return (
    <div className="bracket overflow-hidden rounded bg-ink text-[#D7DCE4] shadow-[6px_6px_0_rgba(16,21,31,0.28)]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#1B2233] px-3.5 py-2.5">
        <div className="h-2.5 w-2.5 rounded-full bg-[#3A445C]" />
        <div className="h-2.5 w-2.5 rounded-full bg-[#3A445C]" />
        <div className="h-2.5 w-2.5 rounded-full bg-[#3A445C]" />
        <span className="ml-1.5 font-mono text-[11.5px] text-[#7D879C]">profile.js</span>
      </div>
      <div className="min-h-[230px] whitespace-pre-wrap px-5 py-6 font-mono text-[13.5px] leading-[1.85]">
        {groups.map((g, i) =>
          g.className ? (
            <span key={i} className={g.className}>
              {g.text}
            </span>
          ) : (
            <span key={i}>{g.text}</span>
          )
        )}
        <span className="cursor-blink" />
      </div>
    </div>
  );
}