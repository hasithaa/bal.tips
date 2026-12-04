// A README's markdown, as much as the examples use: headings, paragraphs,
// lists, fenced code, `code`, **bold**, [links](url).

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(md: string): string {
  return esc(md)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t: string, u: string) => (/^(https?:|#|\.)/.test(u) ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : t));
}

export function render(md: string): string {
  const out: string[] = [];
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let para: string[] = [];
  let list: string[] = [];
  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
    if (list.length) out.push(`<ul>${list.map((l) => `<li>${inline(l)}</li>`).join('')}</ul>`);
    para = [];
    list = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith('```')) {
      flush();
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) code.push(lines[i]);
      out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
    } else if (/^#{1,4}\s/.test(l)) {
      flush();
      const n = l.indexOf(' ');
      out.push(`<h${n}>${inline(l.slice(n + 1))}</h${n}>`);
    } else if (/^\s*[-*]\s/.test(l)) {
      if (para.length) flush();
      list.push(l.replace(/^\s*[-*]\s/, ''));
    } else if (!l.trim()) flush();
    else if (list.length && /^\s/.test(l)) list[list.length - 1] += ' ' + l.trim();
    else {
      if (list.length) flush();
      para.push(l.trim());
    }
  }
  flush();
  return out.join('\n');
}

export const titleOf = (md: string) => /^#\s+(.+)$/m.exec(md)?.[1].trim();

/** The first paragraph after the title, without its markdown. */
export function summaryOf(md: string): string | undefined {
  const p = md.split(/\n\s*\n/).map((b) => b.trim()).find((b) => b && !b.startsWith('#') && !b.startsWith('```'));
  return p?.replace(/`|\*\*/g, '');
}

/** The first code block of the Output section. */
export function outputOf(md: string): string | undefined {
  const m = /^##\s+Output\s*\n+```[^\n]*\n([\s\S]*?)\n```/m.exec(md);
  return m?.[1];
}
