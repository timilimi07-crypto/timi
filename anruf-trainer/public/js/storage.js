// Speichert eigene Profile und vergangene Übungsgespräche im Browser
// (localStorage). Es gibt keine Datenbank: Die Daten liegen nur auf dem
// Gerät und in dem Browser, mit dem du übst.

const PROFILES_KEY = "anruf-trainer.profiles";
const HISTORY_KEY = "anruf-trainer.history";
const MAX_HISTORY = 150;

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function save(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch {
    alert("Der Speicher im Browser ist voll. Lösche ein paar alte Gespräche im Verlauf.");
    return false;
  }
}

// ---------- Eigene Profile ----------
export const loadCustomProfiles = () => load(PROFILES_KEY);

export function saveCustomProfile(profile) {
  const list = loadCustomProfiles();
  const index = list.findIndex((p) => p.id === profile.id);
  if (index >= 0) list[index] = profile;
  else list.push({ ...profile, id: profile.id || `eigen-${Date.now()}` });
  save(PROFILES_KEY, list);
}

export function deleteCustomProfile(id) {
  save(PROFILES_KEY, loadCustomProfiles().filter((p) => p.id !== id));
}

// ---------- Verlauf ----------
// Neueste Einträge stehen vorne.
export const loadHistory = () => load(HISTORY_KEY);

export function addHistoryEntry(entry) {
  const list = [{ ...entry, id: `g-${Date.now()}` }, ...loadHistory()].slice(0, MAX_HISTORY);
  save(HISTORY_KEY, list);
  return list[0];
}

export function deleteHistoryEntry(id) {
  save(HISTORY_KEY, loadHistory().filter((e) => e.id !== id));
}

export function clearHistory() {
  save(HISTORY_KEY, []);
}
