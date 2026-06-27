// ══════════════════════════════════════════
//   FINANCE REPUBLIC — APP.JS
//   Tab switching · Search · Filters
//   Bookmarks · Keyboard Nav · WSW AI Panel
// ══════════════════════════════════════════

/* ────────────────────────────────────────
   STATE
──────────────────────────────────────── */
const state = {
  activeTab: "all",
  activeDesk: "all",
  searchQuery: "",
  bookmarks: JSON.parse(localStorage.getItem("fr_bookmarks") || "[]"),
  focusedIndex: -1,
  articles: SAMPLE_DATA
};

/* ────────────────────────────────────────
   INIT
──────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  setDate();
  setUpdateTime();
  renderFeed();
  updateCounts();
  setupTabListeners();
  setupDeskListeners();
  setupSearch();
  setupWSW();
  setupKeyboard();
  renderBookmarks();
});

/* ────────────────────────────────────────
   DATE / TIME
──────────────────────────────────────── */
function setDate() {
  const el = document.getElementById("current-date");
  if (!el) return;
  el.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function setUpdateTime() {
  const el = document.getElementById("update-time");
  if (!el) return;
  const now = new Date();
  el.textContent = "Updated " + now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) + " IST";
}

/* ────────────────────────────────────────
   FILTERING
──────────────────────────────────────── */
function getFiltered() {
  return state.articles.filter(a => {
    const matchTab  = state.activeTab === "all" || a.type === state.activeTab;
    const matchDesk = state.activeDesk === "all" || a.desk === state.activeDesk;
    const q = state.searchQuery.toLowerCase();
    const matchQ = !q ||
      a.title.toLowerCase().includes(q) ||
      (a.summary || "").toLowerCase().includes(q) ||
      (a.tags || []).some(t => t.toLowerCase().includes(q)) ||
      a.source.toLowerCase().includes(q);
    return matchTab && matchDesk && matchQ;
  });
}

/* ────────────────────────────────────────
   RENDER FEED
──────────────────────────────────────── */
function renderFeed() {
  const feed  = document.getElementById("feed");
  const empty = document.getElementById("empty-state");
  const items = getFiltered();

  if (items.length === 0) {
    feed.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");
  feed.innerHTML = items.map((a, i) => articleCard(a, i + 1)).join("");

  feed.querySelectorAll(".bookmark-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const id = parseInt(btn.dataset.id);
      toggleBookmark(id);
      btn.classList.toggle("bookmarked", isBookmarked(id));
      btn.title = isBookmarked(id) ? "Remove bookmark" : "Bookmark";
    });
  });

  feed.querySelectorAll(".topic-tag").forEach(tag => {
    tag.addEventListener("click", () => {
      const si = document.getElementById("search-input");
      si.value = tag.textContent;
      state.searchQuery = tag.textContent.toLowerCase();
      renderFeed();
    });
  });

  updateStats(items.length);
}

function articleCard(a, idx) {
  const bookmarked = isBookmarked(a.id);
  const tags = (a.tags || []).slice(0, 3).map(t =>
    '<span class="topic-tag">' + escHtml(t) + '</span>'
  ).join("");

  return '<article class="article-card" data-id="' + a.id + '" data-idx="' + idx + '">' +
    '<span class="article-index">' + idx + '</span>' +
    '<div class="article-body">' +
      '<div class="article-meta">' +
        '<span class="article-source">' + escHtml(a.source) + '</span>' +
        '<span class="article-tag tag-' + a.type + '">' + a.type + '</span>' +
        '<span class="article-desk-badge">' + deskLabel(a.desk) + '</span>' +
        '<span class="article-time">' + escHtml(a.time) + '</span>' +
      '</div>' +
      '<h2 class="article-title">' +
        '<a href="' + a.url + '" target="_blank" rel="noopener">' + escHtml(a.title) + '</a>' +
      '</h2>' +
      (a.summary ? '<p class="article-summary">' + escHtml(a.summary) + '</p>' : '') +
      '<div class="article-footer">' +
        '<div class="article-tags-list">' + tags + '</div>' +
        '<button class="bookmark-btn ' + (bookmarked ? 'bookmarked' : '') + '" data-id="' + a.id + '" title="' + (bookmarked ? 'Remove bookmark' : 'Bookmark') + '">' +
          (bookmarked ? '🔖' : '🏷') +
        '</button>' +
      '</div>' +
    '</div>' +
  '</article>';
}

function deskLabel(desk) {
  const map = { india: "India", world: "World", indie: "Indie", official: "Official" };
  return map[desk] || desk;
}

function updateStats(count) {
  const el = document.getElementById("article-stats");
  if (el) el.textContent = count + " article" + (count !== 1 ? "s" : "");
}

/* ────────────────────────────────────────
   TAB COUNTS
──────────────────────────────────────── */
function updateCounts() {
  const types = ["news", "telegram", "reports", "papers", "youtube", "twitter", "companies"];
  types.forEach(t => {
    const el = document.getElementById("count-" + t);
    if (el) el.textContent = state.articles.filter(a => a.type === t).length;
  });
}

/* ────────────────────────────────────────
   TAB LISTENERS
──────────────────────────────────────── */
function setupTabListeners() {
  const tabMap = ["all", "news", "telegram", "reports", "papers", "youtube", "twitter", "companies"];
  document.querySelectorAll(".tab-btn").forEach((btn, i) => {
    btn.addEventListener("click", () => {
      state.activeTab = tabMap[i] || "all";
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderFeed();
    });
  });
}

/* ────────────────────────────────────────
   DESK LISTENERS
──────────────────────────────────────── */
function setupDeskListeners() {
  document.querySelectorAll(".desk-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeDesk = btn.dataset.desk;
      document.querySelectorAll(".desk-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderFeed();
    });
  });
}

/* ────────────────────────────────────────
   SEARCH
──────────────────────────────────────── */
function setupSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;
  let debounce;
  input.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      state.searchQuery = input.value;
      renderFeed();
    }, 200);
  });
}

/* ────────────────────────────────────────
   BOOKMARKS
──────────────────────────────────────── */
function isBookmarked(id) {
  return state.bookmarks.some(b => b.id === id);
}

function toggleBookmark(id) {
  if (isBookmarked(id)) {
    state.bookmarks = state.bookmarks.filter(b => b.id !== id);
  } else {
    const a = state.articles.find(a => a.id === id);
    if (a) state.bookmarks.push({ id: a.id, title: a.title, source: a.source, url: a.url });
  }
  localStorage.setItem("fr_bookmarks", JSON.stringify(state.bookmarks));
  renderBookmarks();
}

function renderBookmarks() {
  const list    = document.getElementById("bookmarks-list");
  const actions = document.getElementById("bookmarks-actions");
  if (!list) return;

  if (state.bookmarks.length === 0) {
    list.innerHTML = '<p class="wsw-placeholder">No bookmarks yet. Click the bookmark icon on any article to save it.</p>';
    actions && actions.classList.add("hidden");
    return;
  }

  actions && actions.classList.remove("hidden");
  list.innerHTML = state.bookmarks.map(b =>
    '<div class="bookmark-item">' +
      '<a href="' + b.url + '" target="_blank" rel="noopener">' + escHtml(b.title) + '</a>' +
      '<div class="bm-source">' + escHtml(b.source) + '</div>' +
    '</div>'
  ).join("");
}

function copyBookmarks() {
  const text = state.bookmarks.map(b => b.title + " — " + b.url).join("\n");
  navigator.clipboard.writeText(text).then(() => alert("Bookmarks copied!"));
}

function clearBookmarks() {
  if (!confirm("Clear all bookmarks?")) return;
  state.bookmarks = [];
  localStorage.removeItem("fr_bookmarks");
  renderBookmarks();
  renderFeed();
}

/* ────────────────────────────────────────
   KEYBOARD NAVIGATION
──────────────────────────────────────── */
function setupKeyboard() {
  document.addEventListener("keydown", e => {
    const active  = document.activeElement;
    const isInput = active.tagName === "INPUT" || active.tagName === "TEXTAREA";

    if (e.key === "/" && !isInput) {
      e.preventDefault();
      document.getElementById("search-input")?.focus();
      return;
    }
    if (e.key === "h" && !isInput) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!isInput && e.key >= "1" && e.key <= "7") {
      const idx  = parseInt(e.key);
      const tabs = document.querySelectorAll(".tab-btn");
      tabs[idx]?.click();
      return;
    }
    if (!isInput && (e.key === "j" || e.key === "k")) {
      e.preventDefault();
      const cards = document.querySelectorAll(".article-card");
      if (!cards.length) return;
      state.focusedIndex = e.key === "j"
        ? Math.min(state.focusedIndex + 1, cards.length - 1)
        : Math.max(state.focusedIndex - 1, 0);
      cards[state.focusedIndex]?.scrollIntoView({ behavior: "smooth", block: "center" });
      cards.forEach(c => c.style.outline = "none");
      cards[state.focusedIndex].style.outline = "1px solid var(--accent)";
      return;
    }
    if (!isInput && e.key === "Enter" && state.focusedIndex >= 0) {
      const cards = document.querySelectorAll(".article-card");
      cards[state.focusedIndex]?.querySelector("a")?.click();
    }
    if (e.key === "Escape") {
      if (isInput) active.blur();
      closeWSW();
    }
  });
}

/* ────────────────────────────────────────
   WHO SAID WHAT — AI PANEL
──────────────────────────────────────── */
function setupWSW() {
  const trigger  = document.getElementById("wsw-trigger");
  const closeBtn = document.getElementById("wsw-close");
  const overlay  = document.getElementById("wsw-overlay");
  const genBtn   = document.getElementById("wsw-generate-btn");
  const input    = document.getElementById("wsw-topic-input");
  const wswTabs  = document.querySelectorAll(".wsw-tab");

  trigger?.addEventListener("click", openWSW);
  overlay?.addEventListener("click", closeWSW);
  closeBtn?.addEventListener("click", closeWSW);
  genBtn?.addEventListener("click", () => callWSW(input?.value));
  input?.addEventListener("keydown", e => { if (e.key === "Enter") callWSW(input.value); });

  wswTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      wswTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".wsw-section").forEach(s => s.classList.add("hidden"));
      document.getElementById("wsw-" + tab.dataset.tab)?.classList.remove("hidden");
    });
  });
}

function openWSW() {
  document.getElementById("wsw-panel")?.classList.remove("hidden");
  document.getElementById("wsw-overlay")?.classList.remove("hidden");
  document.getElementById("wsw-topic-input")?.focus();
}

function closeWSW() {
  document.getElementById("wsw-panel")?.classList.add("hidden");
  document.getElementById("wsw-overlay")?.classList.add("hidden");
}

async function callWSW(topic) {
  if (!topic || !topic.trim()) return;

  const output = document.getElementById("wsw-output");
  const btn    = document.getElementById("wsw-generate-btn");
  if (!output || !btn) return;

  btn.disabled    = true;
  btn.textContent = "Thinking…";

  output.innerHTML =
    '<div class="wsw-loading">' +
      '<div class="wsw-dot"></div>' +
      '<div class="wsw-dot"></div>' +
      '<div class="wsw-dot"></div>' +
      '<span>Synthesizing analyst views…</span>' +
    '</div>';

  // ── ROUTING ──────────────────────────────────────────────────────────────
  // On Netlify (production) → calls /api/wsw → netlify/functions/wsw.js proxy
  // Locally (file:// or localhost) → calls Anthropic directly
  // ─────────────────────────────────────────────────────────────────────────
  const IS_NETLIFY = window.location.hostname !== "localhost" &&
                     !window.location.protocol.startsWith("file");

  // ⚠️  LOCAL DEV ONLY — paste your key here for testing, never commit it publicly
  const LOCAL_API_KEY = "";  // e.g. "sk-ant-..."

  try {
    let text = "";

    if (IS_NETLIFY) {
      // ── Production: call through secure Netlify proxy ──
      const res = await fetch("/api/wsw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim() })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Proxy returned " + res.status);
      }
      const data = await res.json();
      text = data.result || "No response received.";

    } else {
      // ── Local dev: call Anthropic directly ──
      if (!LOCAL_API_KEY) {
        throw new Error("Add your Anthropic API key to LOCAL_API_KEY in js/app.js to test locally.");
      }
      const systemPrompt =
        "You are a sharp Indian equity research analyst inside Finance Republic, an Indian finance intelligence aggregator.\n" +
        "Synthesize analyst views, highlight key signals, and surface variant perspectives.\n\n" +
        "Format with these exact sections:\n" +
        "- **Bull Case / Consensus View** — what the street thinks\n" +
        "- **Bear Case / Key Risks** — what could go wrong\n" +
        "- **Variant Perception** — where smart money or contrarians disagree\n" +
        "- **Key Monitorables** — 3-4 specific metrics/events to watch\n" +
        "- **Bottom Line** — one crisp sentence verdict\n\n" +
        "Be precise, directional, India-specific. Use INR figures. Name real companies and sectors.";

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": LOCAL_API_KEY,
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role: "user", content: "Synthesize analyst views on: " + topic.trim() }]
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      text = (data.content || []).map(c => c.text || "").join("") || "No response received.";
    }

    output.innerHTML = '<div class="wsw-response">' + markdownToHtml(text) + '</div>';

  } catch (err) {
    output.innerHTML =
      '<p style="color:#f87171;font-size:12px;margin-bottom:8px;">&#9888; ' + escHtml(err.message) + '</p>' +
      '<p style="color:var(--text-dim);font-size:11px;">' +
        '<strong>On Netlify?</strong> Set ANTHROPIC_API_KEY in Site Settings → Environment Variables.<br><br>' +
        '<strong>Running locally?</strong> Add your key to <code>LOCAL_API_KEY</code> in js/app.js.' +
      '</p>';
  } finally {
    btn.disabled    = false;
    btn.textContent = "Ask";
  }
}

/* ────────────────────────────────────────
   MARKDOWN → HTML (lightweight)
──────────────────────────────────────── */
function markdownToHtml(md) {
  return md
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/^###? (.+)$/gm, "<h3>$1</h3>")
    .replace(/^[-*] (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/^(?!<[hup])(.+)$/gm, "<p>$1</p>")
    .replace(/<p>\s*<\/p>/g, "")
    .replace(/<ul><ul>/g, "<ul>")
    .replace(/<\/ul><\/ul>/g, "</ul>");
}

/* ────────────────────────────────────────
   UTILS
──────────────────────────────────────── */
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
