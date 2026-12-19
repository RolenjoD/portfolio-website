// Small helper: builds an element and sets text safely (textContent, never innerHTML).
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(label, href) {
  const a = el("a", "", label);
  a.href = href;
  return a;
}

function row(metaText, title, bodyLines, links) {
  const li = el("li", "row");
  li.appendChild(el("div", "meta", metaText));
  const body = el("div");
  body.appendChild(el("h3", "", title));
  bodyLines.forEach(([text, cls]) => { if (text) body.appendChild(el("p", cls || "", text)); });
  const real = links.filter(([, href]) => href);
  if (real.length) {
    const box = el("div", "links");
    real.forEach(([label, href]) => box.appendChild(link(label, href)));
    body.appendChild(box);
  }
  li.appendChild(body);
  return li;
}

function renderProjects(filter) {
  const list = document.getElementById("project-list");
  list.replaceChildren();
  projects
    .filter(p => filter === "All" || p.type === filter)
    .forEach(p => list.appendChild(row(
      `${p.year}\n${p.status}`.replace("\n", " | "),
      p.title,
      [[p.summary], [p.stack ? "Stack: " + p.stack : "", "tag"], [p.role ? "My role: " + p.role : "", "role"]],
      [["Code", p.repo], ["Live demo", p.demo]]
    )));
}

function renderFilters() {
  const box = document.getElementById("filters");
  const types = ["All", ...new Set(projects.map(p => p.type))];
  types.forEach(type => {
    const btn = el("button", "", type);
    btn.type = "button";
    btn.setAttribute("aria-pressed", type === "All");
    btn.addEventListener("click", () => {
      box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === btn));
      renderProjects(type);
    });
    box.appendChild(btn);
  });
}

function renderSimple(listId, items, toRow) {
  const list = document.getElementById(listId);
  items.forEach(item => list.appendChild(toRow(item)));
}

renderFilters();
renderProjects("All");
renderSimple("security-list", security, s =>
  row(s.date, s.title, [[s.summary]], [["Read the write-up", s.link]]));
renderSimple("cert-list", certificates, c =>
  row(c.date, c.title, [[c.issuer]], [["Verify", c.link]]));
