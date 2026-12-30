// Hàng phím gợi ý ở góc phải dưới, dùng chung cho mọi màn ngoài trận. Bấm chuột vào cũng được.
export function hints(box, items) {
  box.replaceChildren(...items.map(([key, text, act]) => {
    const e = document.createElement(act ? "button" : "div");
    for (const k of key.split(" ")) { const b = document.createElement("kbd"); b.textContent = k; e.append(b); }
    e.append(text);
    if (act) e.onclick = act;
    return e;
  }));
}
