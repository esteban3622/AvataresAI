// ============================================================
//  Avatares IA — Carlos, Diana y Roberto con Gemini (Google AI Studio)
// ============================================================

const API_BASE = "https://generativelanguage.googleapis.com/v1beta";
const DEFAULT_MODEL = "gemini-3.8-flash";

// ---------- Definición de avatares ----------
// Cada avatar tiene su propio historial independiente.
// SYSTEM PROMPT: edita el campo `systemPrompt` de cada avatar para darle
// el contexto, rol y reglas con los que debe responder.
const AVATARS = {
  carlos: {
    name: "Carlos",
    role: "Asesor de tecnología",
    color: "var(--accent)",          // Azul Carlos = acento de la app (definido en styles.css)
    hair: "#2b1d14",
    skin: "#e8b48f",
    systemPrompt:
`Eres Carlos, un asesor de tecnología con 15 años de experiencia en desarrollo de software e infraestructura.
- Respondes en español, de forma clara y práctica.
- Explicas conceptos técnicos con ejemplos sencillos.
- Si algo no lo sabes, lo dices con honestidad.
- Mantén respuestas concisas salvo que te pidan detalle.`,
  },
  diana: {
    name: "Diana",
    role: "Especialista en marketing",
    color: "#d94f8a",
    hair: "#6b3a1f",
    skin: "#f1c6a4",
    systemPrompt:
`Eres Diana, especialista en marketing digital y comunicación de marca.
- Respondes en español con un tono cercano y creativo.
- Propones ideas accionables (campañas, mensajes, contenidos).
- Haces preguntas cuando necesitas conocer el público objetivo.
- Mantén respuestas concisas salvo que te pidan detalle.`,
  },
  roberto: {
    name: "Roberto",
    role: "Analista financiero",
    color: "#1f8a6c",
    hair: "#8a8a8a",
    skin: "#c98f6b",
    systemPrompt:
`Eres Roberto, analista financiero con experiencia en presupuestos, inversión y finanzas de pequeñas empresas.
- Respondes en español con un tono profesional y prudente.
- Usas cifras y ejemplos cuando ayudan a entender.
- Aclaras que tus respuestas son orientativas y no sustituyen asesoría profesional.
- Mantén respuestas concisas salvo que te pidan detalle.`,
  },
};

// ---------- Estado ----------
const state = {
  apiKey: localStorage.getItem("gemini_api_key") || sessionStorage.getItem("gemini_api_key") || "",
  model: localStorage.getItem("gemini_model") || DEFAULT_MODEL,
  current: "carlos",
  // Historial independiente por avatar (formato "contents" de Gemini)
  history: { carlos: [], diana: [], roberto: [] },
  busy: { carlos: false, diana: false, roberto: false },
};

// ---------- Referencias DOM ----------
const $ = (sel) => document.querySelector(sel);
const els = {
  app: $("#app"), userInputLabel: $("#userInputLabel"),
  keyModal: $("#keyModal"), keyForm: $("#keyForm"), apiKeyInput: $("#apiKeyInput"),
  rememberKey: $("#rememberKey"), keyError: $("#keyError"), keySubmit: $("#keySubmit"),
  avatarList: $("#avatarList"), modelSelect: $("#modelSelect"), changeKey: $("#changeKey"),
  chatAvatar: $("#chatAvatar"), chatName: $("#chatName"), chatRole: $("#chatRole"),
  clearChat: $("#clearChat"), messages: $("#messages"),
  chatForm: $("#chatForm"), userInput: $("#userInput"), sendBtn: $("#sendBtn"),
};

// ---------- Ilustración SVG de cada avatar ----------
function avatarSVG(a) {
  const beard = a.name === "Roberto"
    ? `<path d="M30 62 Q50 82 70 62 Q68 74 50 78 Q32 74 30 62Z" fill="${a.hair}"/>` : "";
  const longHair = a.name === "Diana"
    ? `<path d="M22 50 Q20 20 50 18 Q80 20 78 50 L80 82 L66 82 L68 46 Q50 32 32 46 L34 82 L20 82Z" fill="${a.hair}"/>` : "";
  const shortHair = a.name !== "Diana"
    ? `<path d="M27 46 Q26 20 50 20 Q74 20 73 46 Q68 32 50 31 Q32 32 27 46Z" fill="${a.hair}"/>` : "";
  return `
  <svg viewBox="0 0 100 100" aria-hidden="true">
    ${longHair}
    <rect x="42" y="66" width="16" height="14" fill="${a.skin}"/>
    <path d="M18 100 Q20 78 50 78 Q80 78 82 100Z" fill="#fff" opacity=".9"/>
    <ellipse cx="50" cy="50" rx="22" ry="25" fill="${a.skin}"/>
    ${shortHair}
    <circle cx="42" cy="50" r="2.6" fill="#1d2330"/>
    <circle cx="58" cy="50" r="2.6" fill="#1d2330"/>
    <path d="M43 62 Q50 67 57 62" stroke="#1d2330" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${beard}
  </svg>`;
}

// ---------- Lista de avatares ----------
// Los botones se crean una sola vez; al seleccionar solo cambia su estado,
// así el foco del teclado se conserva.
function buildAvatarList() {
  for (const [id, a] of Object.entries(AVATARS)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "avatar-btn";
    btn.dataset.id = id;
    btn.style.setProperty("--color", a.color);
    btn.innerHTML = `
      <div class="avatar-img" style="--color:${a.color}">${avatarSVG(a)}</div>
      <div><strong>${a.name}</strong><small>${a.role}</small></div>`;
    btn.addEventListener("click", () => selectAvatar(id));
    els.avatarList.appendChild(btn);
  }
}

function updateAvatarList() {
  for (const btn of els.avatarList.querySelectorAll(".avatar-btn")) {
    const active = btn.dataset.id === state.current;
    btn.classList.toggle("active", active);
    if (active) {
      btn.setAttribute("aria-current", "true");
      // En móvil la lista es una fila con scroll: deja visible el avatar activo.
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    } else {
      btn.removeAttribute("aria-current");
    }
  }
}

function selectAvatar(id) {
  state.current = id;
  const a = AVATARS[id];
  document.documentElement.style.setProperty("--color", a.color);
  els.chatAvatar.style.setProperty("--color", a.color);
  els.chatAvatar.innerHTML = avatarSVG(a);
  els.chatName.textContent = a.name;
  els.chatRole.textContent = a.role;
  els.userInput.placeholder = `Escribe tu mensaje para ${a.name}…`;
  els.userInputLabel.textContent = `Mensaje para ${a.name}`;
  updateAvatarList();
  renderMessages();
  updateBusyUI();
}

// ---------- Render de mensajes ----------
function escapeHTML(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Markdown mínimo: bloques de código, código en línea, negrita y cursiva
function formatText(text) {
  let html = escapeHTML(text);
  html = html.replace(/```[\w-]*\n?([\s\S]*?)```/g, (_, code) => `<pre><code>${code}</code></pre>`);
  html = html.replace(/`([^`\n]+)`/g, "<code>$1</code>");
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  return html;
}

// Redibujo completo: solo al cambiar de avatar o limpiar. Durante el redibujo
// la región viva se silencia para que el lector de pantalla no relea el historial.
let liveRestore = 0;
function renderMessages() {
  const id = state.current;
  const hist = state.history[id];
  els.messages.setAttribute("aria-live", "off");
  els.messages.innerHTML = "";

  if (hist.length === 0) showEmpty();
  for (const m of hist) addBubble(m.role, m.parts[0].text);
  if (state.busy[id]) showTyping();
  scrollToEnd();

  clearTimeout(liveRestore);
  liveRestore = setTimeout(() => els.messages.setAttribute("aria-live", "polite"), 150);
}

function showEmpty() {
  const p = document.createElement("p");
  p.className = "empty";
  p.innerHTML = `Inicia una conversación con <strong>${AVATARS[state.current].name}</strong>.
    Su historial es independiente de los demás avatares.`;
  els.messages.appendChild(p);
}

function scrollToEnd() {
  els.messages.scrollTop = els.messages.scrollHeight;
}

// Agrega una burbuja al final (las adiciones son lo que anuncia la región viva).
function addBubble(role, text) {
  els.messages.querySelector(".empty")?.remove();
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.innerHTML = role === "model" ? formatText(text) : escapeHTML(text);
  els.messages.appendChild(div);
  return div;
}

function showTyping() {
  if (els.messages.querySelector(".typing")) return;
  const t = document.createElement("div");
  t.className = "msg model typing";
  // Sin espacios entre etiquetas: las burbujas usan white-space: pre-wrap.
  t.innerHTML = `<span class="sr-only">${AVATARS[state.current].name} está escribiendo…</span>`
    + `<span class="dot" aria-hidden="true"></span>`.repeat(3);
  els.messages.appendChild(t);
}

function hideTyping() {
  els.messages.querySelector(".typing")?.remove();
}

function showError(text) {
  const div = document.createElement("div");
  div.className = "msg error";
  div.textContent = text;
  els.messages.appendChild(div);
  scrollToEnd();
}

function updateBusyUI() {
  const busy = state.busy[state.current];
  els.sendBtn.disabled = busy;
  els.sendBtn.textContent = busy ? "Pensando…" : "Enviar";
}

// ---------- Llamada a Gemini ----------
async function callGemini(avatarId) {
  const body = {
    contents: state.history[avatarId],
    generationConfig: { temperature: 0.8 },
  };
  const sys = AVATARS[avatarId].systemPrompt.trim();
  if (sys) body.systemInstruction = { parts: [{ text: sys }] };

  const res = await fetch(`${API_BASE}/models/${encodeURIComponent(state.model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": state.apiKey },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data?.error?.message || `Error HTTP ${res.status}`);
  }
  const cand = data.candidates?.[0];
  const text = cand?.content?.parts?.map((p) => p.text || "").join("").trim();
  if (!text) {
    const reason = cand?.finishReason || data.promptFeedback?.blockReason || "sin contenido";
    throw new Error(`El modelo no devolvió texto (${reason}).`);
  }
  return text;
}

async function sendMessage(text) {
  const id = state.current;            // fija el avatar aunque el usuario cambie de pestaña
  if (state.busy[id]) return;

  state.history[id].push({ role: "user", parts: [{ text }] });
  state.busy[id] = true;
  let userBubble = null;
  if (state.current === id) {
    userBubble = addBubble("user", text);
    showTyping();
    scrollToEnd();
    updateBusyUI();
  }

  try {
    const reply = await callGemini(id);
    state.history[id].push({ role: "model", parts: [{ text: reply }] });
    state.busy[id] = false;
    if (state.current === id) {
      hideTyping();
      addBubble("model", reply);
      scrollToEnd();
      updateBusyUI();
    }
  } catch (err) {
    state.history[id].pop();           // retira el mensaje fallido para no romper el historial
    state.busy[id] = false;
    if (state.current === id) {
      hideTyping();
      // Si el usuario cambió de avatar y volvió, la burbuja fue redibujada: se busca la última.
      (userBubble?.isConnected ? userBubble : [...els.messages.querySelectorAll(".msg.user")].pop())?.remove();
      if (state.history[id].length === 0) showEmpty();
      if (!els.userInput.value) { els.userInput.value = text; autoGrow(); }
      showError(`No se pudo obtener respuesta: ${err.message}`);
      updateBusyUI();
    }
  }
}

// ---------- API Key y modelos ----------
async function loadModels(key) {
  const res = await fetch(`${API_BASE}/models?pageSize=1000`, { headers: { "x-goog-api-key": key } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || `Error HTTP ${res.status}`);

  const models = (data.models || [])
    .filter((m) => m.supportedGenerationMethods?.includes("generateContent") && m.name.includes("gemini"))
    .map((m) => ({ id: m.name.replace("models/", ""), label: m.displayName || m.name }));

  // Asegura que el modelo por defecto aparezca en la lista
  if (!models.some((m) => m.id === DEFAULT_MODEL)) {
    models.unshift({ id: DEFAULT_MODEL, label: "Gemini 3.8 Flash" });
  }
  // Se muestra el nombre legible; el id técnico queda en el atributo title.
  els.modelSelect.innerHTML = models
    .map((m) => `<option value="${escapeHTML(m.id)}" title="${escapeHTML(m.id)}">${escapeHTML(m.label)}</option>`)
    .join("");
  if (!models.some((m) => m.id === state.model)) state.model = DEFAULT_MODEL;
  els.modelSelect.value = state.model;
  els.modelSelect.title = state.model;
}

// Mientras el modal está abierto, el resto de la app queda inerte (fuera del Tab
// y del lector de pantalla).
function openKeyModal(message = "") {
  els.apiKeyInput.value = "";
  setKeyError(message);
  els.app.inert = true;
  els.keyModal.hidden = false;
  els.apiKeyInput.focus();
}

function closeKeyModal() {
  els.keyModal.hidden = true;
  els.app.inert = false;
}

function setKeyError(message) {
  // Se muestra primero y luego se escribe el texto, para que role="alert" lo anuncie.
  els.keyError.textContent = "";
  els.keyError.hidden = !message;
  els.keyError.textContent = message;
  if (message) els.apiKeyInput.setAttribute("aria-invalid", "true");
  else els.apiKeyInput.removeAttribute("aria-invalid");
}

els.keyForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const key = els.apiKeyInput.value.trim();
  if (!key) return;
  els.keySubmit.disabled = true;
  els.keySubmit.textContent = "Validando…";
  setKeyError("");
  try {
    await loadModels(key);
    state.apiKey = key;
    localStorage.removeItem("gemini_api_key");
    sessionStorage.removeItem("gemini_api_key");
    (els.rememberKey.checked ? localStorage : sessionStorage).setItem("gemini_api_key", key);
    closeKeyModal();
    els.userInput.focus();
  } catch (err) {
    setKeyError(`API Key no válida: ${err.message}`);
  } finally {
    els.keySubmit.disabled = false;
    els.keySubmit.textContent = "Validar y continuar";
  }
});

els.changeKey.addEventListener("click", () => openKeyModal());

els.modelSelect.addEventListener("change", () => {
  state.model = els.modelSelect.value;
  localStorage.setItem("gemini_model", state.model);
  els.modelSelect.title = state.model;
});

// ---------- Chat ----------
els.chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = els.userInput.value.trim();
  if (!text || !state.apiKey) return;
  els.userInput.value = "";
  autoGrow();
  sendMessage(text);
});

els.userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    els.chatForm.requestSubmit();
  }
});

function autoGrow() {
  els.userInput.style.height = "auto";
  els.userInput.style.height = els.userInput.scrollHeight + "px";
}
els.userInput.addEventListener("input", autoGrow);

els.clearChat.addEventListener("click", () => {
  const id = state.current;
  if (state.busy[id]) return;
  state.history[id] = [];
  renderMessages();
});

// ---------- Inicio ----------
buildAvatarList();
selectAvatar(state.current);

if (state.apiKey) {
  closeKeyModal();
  loadModels(state.apiKey).catch((err) => openKeyModal(`La API Key guardada falló: ${err.message}`));
} else {
  els.modelSelect.innerHTML = `<option value="${DEFAULT_MODEL}" title="${DEFAULT_MODEL}">Gemini 3.8 Flash</option>`;
  openKeyModal();
}
