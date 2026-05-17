import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./styles.css";
import {
  getTranslationCoverage,
  getTranslationLabel,
  getTranslationStatusForFilter,
  translateDescription as translateRecordDescription,
} from "./translations.js";
import { SITE_METADATA } from "./siteMetadata.js";

const CSV_URL = "/data/uap-release001.csv";
const OFFICIAL_PAGE = SITE_METADATA.officialPage;
const OFFICIAL_CSV = SITE_METADATA.officialCsv;
const AARO = SITE_METADATA.aaro;
const DVIDS_EMBED = "https://www.dvidshub.net/video/embed/";
let leafletMap = null;

const SPECIAL_LOCATIONS = new Set(["Sin ubicación", "Moon", "Low Earth Orbit", "Pacific Time Zone"]);

const LOCATION_POINTS = {
  "Western United States": { label: "Oeste de Estados Unidos", lat: 39, lon: -113 },
  "Southern United States": { label: "Sur de Estados Unidos", lat: 33, lon: -89 },
  "United States": { label: "Estados Unidos", lat: 39, lon: -98 },
  "Detroit, MI": { label: "Detroit, Michigan", lat: 42.33, lon: -83.05 },
  "North America": { label: "Norteamérica", lat: 48, lon: -102 },
  Mexico: { label: "México", lat: 23.6, lon: -102.5 },
  Germany: { label: "Alemania", lat: 51.2, lon: 10.4 },
  Netherlands: { label: "Países Bajos", lat: 52.1, lon: 5.3 },
  Greece: { label: "Grecia", lat: 39, lon: 22 },
  Georgia: { label: "Georgia", lat: 42.3, lon: 43.4 },
  Azerbaijan: { label: "Azerbaiyán", lat: 40.1, lon: 47.6 },
  Kazakhstan: { label: "Kazajistán", lat: 48, lon: 67 },
  Turkmenistan: { label: "Turkmenistan", lat: 39.1, lon: 59.4 },
  Iraq: { label: "Irak", lat: 33.2, lon: 44.4 },
  Syria: { label: "Siria", lat: 35, lon: 38.5 },
  Iran: { label: "Irán", lat: 32.4, lon: 53.7 },
  "United Arab Emirates": { label: "Emiratos Árabes Unidos", lat: 24.4, lon: 54.3 },
  "Middle East": { label: "Medio Oriente", lat: 29.5, lon: 45 },
  "Arabian Gulf": { label: "Golfo Arábigo", lat: 26.5, lon: 52 },
  "Arabian Sea": { label: "Mar Arábigo", lat: 15, lon: 63 },
  "Gulf of Oman": { label: "Golfo de Omán", lat: 25.2, lon: 58.8 },
  "Gulf of Aden": { label: "Golfo de Aden", lat: 12.2, lon: 48 },
  "Strait of Hormuz": { label: "Estrecho de Ormuz", lat: 26.6, lon: 56.3 },
  "Mediterranean Sea": { label: "Mar Mediterráneo", lat: 35, lon: 18 },
  "Aegean Sea": { label: "Mar Egeo", lat: 38.5, lon: 25 },
  Djibouti: { label: "Yibuti", lat: 11.8, lon: 42.6 },
  Japan: { label: "Japón", lat: 36.2, lon: 138.2 },
  "East China Sea": { label: "Mar de China Oriental", lat: 29.5, lon: 125 },
  "Pacific Ocean": { label: "Océano Pacífico", lat: 4, lon: -150 },
  "Papua New Guinea": { label: "Papua Nueva Guinea", lat: -6.3, lon: 147 },
  "Indo-PACOM": { label: "Indo-Pacífico", lat: 7, lon: 121 },
};

const state = {
  records: [],
  filtered: [],
  filters: {
    query: "",
    agency: "Todas",
    type: "Todos",
    media: "Todos",
    translation: "Todas",
    sort: "releaseDateDesc",
    location: "Todas",
    year: "Todos",
  },
  page: 1,
  pageSize: 12,
  selected: null,
  scrollBeforeModal: 0,
  urlReady: false,
};

const app = document.querySelector("#app");

function parseCSV(csvText) {
  const rows = [];
  let row = [];
  let cell = "";
  let insideQuotes = false;

  for (let i = 0; i < csvText.length; i += 1) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (char === '"' && insideQuotes && nextChar === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === "," && !insideQuotes) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !insideQuotes) {
      if (cell || row.length) {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = "";
      }
      if (char === "\r" && nextChar === "\n") i += 1;
    } else {
      cell += char;
    }
  }

  if (cell || row.length) row.push(cell.trim()), rows.push(row);
  return rows;
}

function toRecords(csvText) {
  const [headers, ...rows] = parseCSV(csvText);
  return rows
    .map((row, index) => {
      const item = Object.fromEntries(headers.map((header, i) => [header, row[i] || ""]));
      const type = clean(item.Type || "PDF").toUpperCase();
      const dvidsIds = splitPipes(item["DVIDS Video ID"]);
      const sourceUrl = clean(item["PDF | Image Link"]);
      const imageUrl = clean(item["Modal Image"]) || (type === "IMG" ? sourceUrl : "");
      const description = clean(item["Description Blurb"]);
      const descriptionEs = translateRecordDescription(description, clean(item.Title));
      const incidentLocation = clean(item["Incident Location"]);
      const locationKey = normalizeLocation(incidentLocation);
      return {
        id: `uap-${index + 1}`,
        redaction: clean(item.Redaction),
        releaseDate: clean(item["Release Date"]),
        title: clean(item.Title),
        type,
        videoPairing: clean(item["Video Pairing"]),
        pdfPairing: clean(item["PDF Pairing"]),
        description,
        descriptionEs,
        translationStatus: getTranslationCoverage(description, descriptionEs),
        dvidsIds,
        videoTitle: clean(item["Video Title"]),
        agency: clean(item.Agency) || "Sin agencia",
        incidentDate: clean(item["Incident Date"]) || "N/A",
        incidentLocation: incidentLocation || "N/A",
        locationKey,
        sourceUrl,
        imageUrl,
        mediaKind: getMediaKind(type, sourceUrl, dvidsIds),
        years: getRecordYears(clean(item["Release Date"]), clean(item["Incident Date"])),
      };
    })
    .filter((record) => record.title);
}

function clean(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function normalizeLocation(value) {
  const location = String(value || "")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!location || location.toUpperCase() === "N/A") return "Sin ubicación";
  return location;
}

function splitPipes(value) {
  return clean(value)
    .split("|")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function getRecordYears(...values) {
  return [
    ...new Set(
      values
        .flatMap((value) => String(value || "").match(/\b(?:19|20)\d{2}\b/g) || [])
        .filter(Boolean),
    ),
  ];
}

function getMediaKind(type, sourceUrl, dvidsIds) {
  if (type === "VID" || dvidsIds.length) return "Video";
  if (type === "IMG" || /\.(png|jpe?g|webp|gif)$/i.test(sourceUrl)) return "Imagen";
  return "Documento";
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[char];
  });
}

function unique(records, key) {
  return [...new Set(records.map((record) => record[key]).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "es"),
  );
}

function getLocationLabel(locationKey) {
  if (locationKey === "Sin ubicación") return "Sin ubicación indicada";
  if (locationKey === "Moon") return "Luna";
  if (locationKey === "Low Earth Orbit") return "Órbita terrestre baja";
  if (locationKey === "Pacific Time Zone") return "Zona horaria del Pacífico";
  return LOCATION_POINTS[locationKey]?.label || locationKey;
}

function getLocationStats(records) {
  const groups = records.reduce((acc, record) => {
    const key = record.locationKey || "Sin ubicación";
    if (!acc[key]) {
      acc[key] = {
        key,
        label: getLocationLabel(key),
        official: key === "Sin ubicación" ? "N/A / vacío" : key,
        count: 0,
        types: {},
        agencies: {},
        point: LOCATION_POINTS[key],
        special: SPECIAL_LOCATIONS.has(key) || !LOCATION_POINTS[key],
      };
    }
    acc[key].count += 1;
    acc[key].types[record.type] = (acc[key].types[record.type] || 0) + 1;
    acc[key].agencies[record.agency] = (acc[key].agencies[record.agency] || 0) + 1;
    return acc;
  }, {});

  const all = Object.values(groups).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "es"));
  return {
    mapped: all.filter((item) => !item.special),
    special: all.filter((item) => item.special),
    all,
  };
}

function summarize(records) {
  const counts = records.reduce(
    (acc, record) => {
      acc.total += 1;
      acc[record.mediaKind] = (acc[record.mediaKind] || 0) + 1;
      acc.translation[record.translationStatus] = (acc.translation[record.translationStatus] || 0) + 1;
      acc.agencies[record.agency] = (acc.agencies[record.agency] || 0) + 1;
      return acc;
    },
    {
      total: 0,
      Documento: 0,
      Imagen: 0,
      Video: 0,
      translation: { translated: 0, partial: 0, missing: 0 },
      agencies: {},
    },
  );
  const topAgencies = Object.entries(counts.agencies)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([agency, count]) => `${agency} (${count})`)
    .join(", ");
  return { counts, topAgencies };
}

function applyFilters() {
  const queryTokens = getSearchTokens(state.filters.query);
  const translationStatus = getTranslationStatusForFilter(state.filters.translation);
  state.filtered = state.records.filter((record) => {
    const haystack = getRecordSearchIndex(record);

    return (
      (!queryTokens.length || queryTokens.every((token) => haystack.includes(token))) &&
      (state.filters.agency === "Todas" || record.agency === state.filters.agency) &&
      (state.filters.type === "Todos" || record.type === state.filters.type) &&
      (state.filters.media === "Todos" || record.mediaKind === state.filters.media) &&
      (!translationStatus || record.translationStatus === translationStatus) &&
      (state.filters.location === "Todas" || record.locationKey === state.filters.location) &&
      (state.filters.year === "Todos" || record.years.includes(state.filters.year))
    );
  });
  sortRecords(state.filtered);
  clampPage();
}

function normalizeSearchText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchTokens(query) {
  return normalizeSearchText(query).split(" ").filter(Boolean);
}

function getRecordSearchIndex(record) {
  if (!record.searchIndex) {
    record.searchIndex = normalizeSearchText([
      record.title,
      record.description,
      record.descriptionEs,
      record.agency,
      record.incidentDate,
      record.incidentLocation,
      record.locationKey,
      getLocationLabel(record.locationKey),
      record.type,
      record.mediaKind,
    ].join(" "));
  }
  return record.searchIndex;
}

function sortRecords(records) {
  records.sort((a, b) => {
    if (state.filters.sort === "incidentDateDesc") return compareDatesDesc(a.incidentDate, b.incidentDate);
    if (state.filters.sort === "titleAsc") return a.title.localeCompare(b.title, "es");
    if (state.filters.sort === "agencyAsc") {
      return a.agency.localeCompare(b.agency, "es") || a.title.localeCompare(b.title, "es");
    }
    return compareDatesDesc(a.releaseDate, b.releaseDate);
  });
}

function compareDatesDesc(a, b) {
  const aTime = getDateTime(a);
  const bTime = getDateTime(b);
  return bTime - aTime;
}

function getDateTime(value) {
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : -Infinity;
}

function clampPage() {
  const totalPages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize));
  state.page = Math.min(Math.max(1, state.page), totalPages);
}

function getPageItems() {
  clampPage();
  const start = (state.page - 1) * state.pageSize;
  return state.filtered.slice(start, start + state.pageSize);
}

function getPaginationInfo() {
  const total = state.filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
  const start = total === 0 ? 0 : (state.page - 1) * state.pageSize + 1;
  const end = Math.min(total, state.page * state.pageSize);
  return { total, totalPages, start, end };
}

function countBy(records, getter) {
  return records.reduce((acc, record) => {
    const value = getter(record);
    if (Array.isArray(value)) {
      value.forEach((entry) => {
        acc[entry] = (acc[entry] || 0) + 1;
      });
      return acc;
    }
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function withCounts(options, counts, allLabel) {
  return options.map((option) => {
    const value = typeof option === "object" ? option.value : option;
    const label = typeof option === "object" ? option.label : option;
    if (value === allLabel) return { value, label: `${label} (${state.records.length})` };
    return { value, label: `${label} (${counts[value] || 0})` };
  });
}

function getYearOptions() {
  return [
    "Todos",
    ...[...new Set(state.records.flatMap((record) => record.years))]
      .filter(Boolean)
      .sort((a, b) => Number(b) - Number(a)),
  ];
}

function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const filters = state.filters;
  const validAgencies = new Set(["Todas", ...unique(state.records, "agency")]);
  const validTypes = new Set(["Todos", ...unique(state.records, "type")]);
  const validMedia = new Set(["Todos", "Documento", "Imagen", "Video"]);
  const validTranslations = new Set(["Todas", "Completa", "Revision pendiente", "Sin descripcion"]);
  const validSorts = new Set(getSortOptions().map((option) => option.value));
  const validLocations = new Set(["Todas", ...getLocationStats(state.records).all.map((location) => location.key)]);
  const validYears = new Set(getYearOptions());
  const validPageSizes = new Set(["12", "24", "48"]);

  filters.query = params.get("q") || "";
  filters.agency = getParam(params, "agency", validAgencies, "Todas");
  filters.type = getParam(params, "type", validTypes, "Todos");
  filters.media = getParam(params, "media", validMedia, "Todos");
  filters.translation = getParam(params, "translation", validTranslations, "Todas");
  filters.sort = getParam(params, "sort", validSorts, "releaseDateDesc");
  filters.location = getParam(params, "location", validLocations, "Todas");
  filters.year = getParam(params, "year", validYears, "Todos");
  state.pageSize = Number(getParam(params, "pageSize", validPageSizes, "12"));
  state.page = Math.max(1, Number(params.get("page")) || 1);
  state.selected = state.records.find((record) => record.id === params.get("record")) || null;
}

function getParam(params, key, validValues, fallback) {
  const value = params.get(key);
  return value && validValues.has(value) ? value : fallback;
}

function syncUrlFromState() {
  if (!state.urlReady) return;

  const params = new URLSearchParams();
  if (state.filters.query) params.set("q", state.filters.query);
  if (state.filters.agency !== "Todas") params.set("agency", state.filters.agency);
  if (state.filters.type !== "Todos") params.set("type", state.filters.type);
  if (state.filters.media !== "Todos") params.set("media", state.filters.media);
  if (state.filters.translation !== "Todas") params.set("translation", state.filters.translation);
  if (state.filters.sort !== "releaseDateDesc") params.set("sort", state.filters.sort);
  if (state.filters.location !== "Todas") params.set("location", state.filters.location);
  if (state.filters.year !== "Todos") params.set("year", state.filters.year);
  if (state.page !== 1) params.set("page", String(state.page));
  if (state.pageSize !== 12) params.set("pageSize", String(state.pageSize));
  if (state.selected) params.set("record", state.selected.id);

  const nextUrl = `${window.location.pathname}${params.toString() ? `?${params}` : ""}${window.location.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl !== currentUrl) window.history.replaceState(null, "", nextUrl);
}

function syncModalEffects() {
  document.body.classList.toggle("modal-open", Boolean(state.selected));
  if (!state.selected) return;
  requestAnimationFrame(() => document.querySelector("[data-close]")?.focus());
}

function render() {
  const agencies = unique(state.records, "agency");
  const types = unique(state.records, "type");
  const locations = getLocationStats(state.records).all;
  const agencyCounts = countBy(state.records, (record) => record.agency);
  const typeCounts = countBy(state.records, (record) => record.type);
  const mediaCounts = countBy(state.records, (record) => record.mediaKind);
  const locationCounts = countBy(state.records, (record) => record.locationKey);
  const yearCounts = countBy(state.records, (record) => record.years);
  const { counts, topAgencies } = summarize(state.records);
  const pageItems = getPageItems();
  const pagination = getPaginationInfo();

  app.innerHTML = `
    <header class="site-header">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <a href="#inicio" class="brand-mark">PURSUE / UAP Release 01</a>
        <nav class="flex flex-wrap gap-1" aria-label="Navegacion principal">
          <a class="nav-link" href="#resumen">Resumen IA</a>
          <a class="nav-link" href="#contexto">Contexto</a>
          <a class="nav-link" href="#mapa">Mapa</a>
          <a class="nav-link" href="#explorar">Explorar</a>
          <a class="nav-link" href="#faq">FAQ</a>
          <a class="nav-link" href="#fuente">Fuente oficial</a>
          <a class="nav-link" href="#aviso">Aviso</a>
        </nav>
      </div>
    </header>

    <main id="inicio">
      <section class="hero-shell">
        <div class="relative mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
          <div class="hero-copy">
            <p class="label">Informe independiente en español basado en datos oficiales .gov</p>
            <h1 class="hero-title">
              Archivos UAP desclasificados por PURSUE
            </h1>
            <p class="hero-deck">
              Este sitio organiza en español la primera publicación oficial de registros UAP del Departamento de War:
              PDFs, imágenes, videos DVIDS y metadatos del CSV oficial. Los documentos fuente no se alteran.
            </p>
            <div class="mt-7 flex flex-wrap gap-3">
              <a class="source-button" href="#explorar">Explorar archivos</a>
              <a class="ghost-button" href="${OFFICIAL_PAGE}" target="_blank" rel="noopener noreferrer">Abrir war.gov</a>
            </div>
          </div>
          <div class="archive-panel self-end">
            <div class="grid grid-cols-2 gap-3 pt-5 xl:grid-cols-3">
              ${metric("Registros", counts.total)}
              ${metric("Traducidos", counts.translation.translated || 0)}
              ${metric("Revision pendiente", counts.translation.partial || 0)}
              ${metric("Sin descripcion", counts.translation.missing || 0)}
              ${metric("Imagenes", counts.Imagen || 0)}
              ${metric("Videos", counts.Video || 0)}
            </div>
          </div>
        </div>
      </section>

      <section id="resumen" class="section-band">
        <div class="section-inner grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p class="label">Resumen sencillo por IA</p>
            <h2 class="section-heading">Lectura rapida</h2>
          </div>
          <div class="content-panel space-y-4 text-base leading-7 text-command">
            <p>
              La publicación reúne casos no resueltos sobre fenómenos anómalos no identificados. El material combina
              expedientes históricos, reportes de misión, fotografías, videos y referencias de agencias federales.
            </p>
            <p>
              En términos simples: no todos los registros prueban lo mismo. Algunos son archivos administrativos o
              históricos, otros contienen imágenes o videos asociados a observaciones. La mejor lectura es revisar cada
              ficha, abrir la fuente oficial y comparar fecha, agencia, ubicación y descripción.
            </p>
            <p>
              Agencias con mas entradas en este CSV: ${escapeHtml(topAgencies || "sin datos suficientes")}. Este
              resumen es una explicación generada a partir de los metadatos oficiales, no reemplaza la lectura de los
              documentos originales.
            </p>
          </div>
        </div>
      </section>

      <section id="contexto" class="section-band bg-fog/70">
        <div class="section-inner grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p class="label">Contexto oficial</p>
            <h2 class="section-heading">Release 01</h2>
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            <div class="content-panel">
              <p class="label">Estado</p>
              <p class="mt-2 text-lg font-black">Cleared for release - May 8, 2026</p>
              <p class="mt-3 leading-7 text-command">
                war.gov presenta estos materiales como casos no resueltos: el gobierno no pudo hacer una determinación
                definitiva sobre la naturaleza de los fenómenos observados.
              </p>
            </div>
            <div class="content-panel">
              <p class="label">Directiva</p>
              <p class="mt-3 leading-7 text-command">
                La página oficial indica que el Departamento de War, con apoyo de ODNI, coordina la búsqueda,
                revisión, identificación, desclasificación y publicación de registros UAP en posesión federal.
              </p>
            </div>
            <div class="content-panel md:col-span-2">
              <p class="label">Descargas oficiales</p>
              <div class="mt-3 flex flex-wrap gap-2">
                <a class="source-button" href="${OFFICIAL_PAGE}#release" target="_blank" rel="noopener noreferrer">Página oficial Release 01</a>
                <a class="source-button" href="${OFFICIAL_CSV}" target="_blank" rel="noopener noreferrer">CSV oficial</a>
                <a class="ghost-button" href="${AARO}" target="_blank" rel="noopener noreferrer">AARO.mil</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      ${renderMapSection()}

      <section id="explorar" class="section-inner">
        <div class="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="label">Navegacion de archivos</p>
            <h2 class="section-heading">Explorar Release 01</h2>
          </div>
          <p class="text-sm font-semibold text-command">${pagination.start}-${pagination.end} de ${state.filtered.length} registros filtrados</p>
        </div>
        <div class="filter-panel grid gap-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[1.35fr_0.8fr_0.7fr_0.75fr_0.8fr_0.85fr_0.9fr_0.75fr_0.7fr]">
          <label>
            <span class="label">Buscar</span>
            <input id="query" class="control mt-1" value="${escapeHtml(state.filters.query)}" placeholder="Titulo, agencia, fecha, lugar..." />
          </label>
          ${selectControl("agency", "Agencia", withCounts(["Todas", ...agencies], agencyCounts, "Todas"), state.filters.agency)}
          ${selectControl("type", "Tipo original", withCounts(["Todos", ...types], typeCounts, "Todos"), state.filters.type)}
          ${selectControl("media", "Medio", withCounts(["Todos", "Documento", "Imagen", "Video"], mediaCounts, "Todos"), state.filters.media)}
          ${selectControl(
            "location",
            "Ubicacion",
            withCounts(
              ["Todas", ...locations.map((location) => ({ value: location.key, label: getLocationLabel(location.key) }))],
              locationCounts,
              "Todas",
            ),
            state.filters.location,
          )}
          ${selectControl("year", "Año", withCounts(getYearOptions(), yearCounts, "Todos"), state.filters.year)}
          ${selectControl("translation", "Traduccion", ["Todas", "Completa", "Revision pendiente", "Sin descripcion"], state.filters.translation)}
          ${selectControl("sort", "Orden", getSortOptions(), state.filters.sort)}
          ${selectControl("pageSize", "Por pagina", ["12", "24", "48"], String(state.pageSize))}
        </div>
        ${renderActiveFilters()}
        ${renderPagination(pagination, "top")}
        <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          ${pageItems.length ? pageItems.map(renderCard).join("") : renderEmptyState()}
        </div>
        ${renderPagination(pagination, "bottom")}
      </section>

      <section id="fuente" class="border-t border-line bg-command text-white">
        <div class="mx-auto grid max-w-7xl gap-6 px-4 py-9 md:grid-cols-3">
          <div>
            <p class="text-xs font-bold uppercase tracking-normal text-fog">Fuente oficial preservada</p>
            <h2 class="section-heading text-white">${escapeHtml(SITE_METADATA.publicName)}</h2>
          </div>
          <p class="leading-7 text-fog md:col-span-2">
            ${escapeHtml(SITE_METADATA.description)} Los enlaces de cada ficha apuntan a archivos oficiales publicados por
            war.gov o al reproductor DVIDS asociado por el CSV. Dataset local usado:
            <code>public/data/uap-release001.csv</code>. CSV oficial:
            <a class="underline" href="${OFFICIAL_CSV}" target="_blank" rel="noopener noreferrer">uap-release001.csv</a>.
          </p>
        </div>
      </section>

      <section id="faq" class="border-t border-line bg-panel">
        <div class="section-inner grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p class="label">Preguntas frecuentes</p>
            <h2 class="section-heading">UAP en español</h2>
          </div>
          <div class="grid gap-3">
            ${faqItem(
              "¿Este informe UAP es una fuente oficial?",
              "No. Es un informe independiente en español. Cada ficha conserva enlaces a fuentes oficiales como war.gov, AARO y DVIDS.",
            )}
            ${faqItem(
              "¿De dónde salen los documentos, imágenes y videos?",
              "Salen del CSV oficial PURSUE UAP Release 01 publicado por war.gov, que referencia PDFs, imágenes, miniaturas y videos DVIDS.",
            )}
            ${faqItem(
              "¿Las ubicaciones del mapa son coordenadas oficiales?",
              "No. El mapa usa ubicaciones aproximadas derivadas del campo oficial Incident Location para facilitar la navegación.",
            )}
            ${faqItem(
              "¿La traducción reemplaza el documento original?",
              "No. La traducción al español es orientativa; el documento oficial original en inglés sigue disponible en el detalle de cada ficha.",
            )}
          </div>
        </div>
      </section>

      <section class="border-t border-line bg-fog">
        <div class="mx-auto grid max-w-7xl gap-5 px-4 py-8 md:grid-cols-3">
          <div>
            <p class="label">Método y fuentes</p>
            <h2 class="section-heading">Trazabilidad</h2>
          </div>
          <div class="grid gap-3 text-sm leading-6 text-command md:col-span-2 md:grid-cols-3">
            <p class="content-panel bg-panel p-3">La fuente primaria es el CSV oficial de war.gov y los enlaces originales de war.gov o DVIDS conservados en cada ficha.</p>
            <p class="content-panel bg-panel p-3">El mapa usa ubicaciones aproximadas derivadas de <code>Incident Location</code>; no son coordenadas oficiales.</p>
            <p class="content-panel bg-panel p-3">La traducción y el resumen orientan la lectura en español, pero no reemplazan el documento original ni implican conclusión investigativa.</p>
          </div>
        </div>
      </section>
    </main>

    <footer id="aviso" class="border-t border-ink bg-ink text-white">
      <div class="mx-auto grid max-w-7xl gap-5 px-4 py-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p class="text-xs font-bold uppercase tracking-normal text-fog">Aviso no oficial</p>
          <p class="mt-2 font-serif text-2xl">Informe independiente</p>
        </div>
        <div class="space-y-4">
          <p class="leading-7 text-fog">
            ${escapeHtml(SITE_METADATA.repoName)} no es una fuente oficial ni representa al Gobierno de Estados Unidos, war.gov, AARO, DVIDS
            ni a ninguna agencia mencionada. Fue realizado por un usuario independiente con el simple mérito de
            informar en español, preservando enlaces a las fuentes oficiales originales.
          </p>
          <div class="flex flex-wrap gap-2">
            <a class="ghost-button border-fog text-fog hover:bg-command" href="${OFFICIAL_PAGE}" target="_blank" rel="noopener noreferrer">war.gov/UFO</a>
            <a class="ghost-button border-fog text-fog hover:bg-command" href="${OFFICIAL_CSV}" target="_blank" rel="noopener noreferrer">CSV oficial</a>
            <a class="ghost-button border-fog text-fog hover:bg-command" href="${AARO}" target="_blank" rel="noopener noreferrer">AARO</a>
          </div>
        </div>
      </div>
    </footer>

    ${state.selected ? renderModal(state.selected) : ""}
  `;

  bindEvents();
  syncUrlFromState();
  syncModalEffects();
}

function metric(label, value) {
  return `
    <div class="metric">
      <p class="label">${label}</p>
      <p class="mt-2 font-serif text-4xl leading-none">${value}</p>
    </div>
  `;
}

function faqItem(question, answer) {
  return `
    <article class="content-panel bg-fog">
      <h3 class="text-lg font-black text-ink">${escapeHtml(question)}</h3>
      <p class="mt-2 leading-7 text-command">${escapeHtml(answer)}</p>
    </article>
  `;
}

function selectControl(id, label, options, value) {
  const normalizedOptions = options.map((option) =>
    typeof option === "object" ? option : { value: option, label: option },
  );
  return `
    <label>
      <span class="label">${label}</span>
      <select id="${id}" class="control mt-1">
        ${normalizedOptions
          .map(
            (option) =>
              `<option value="${escapeHtml(option.value)}" ${option.value === value ? "selected" : ""}>${escapeHtml(option.label)}</option>`,
          )
          .join("")}
      </select>
    </label>
  `;
}

function getSortOptions() {
  return [
    { value: "releaseDateDesc", label: "Publicacion reciente" },
    { value: "incidentDateDesc", label: "Incidente reciente" },
    { value: "titleAsc", label: "Titulo A-Z" },
    { value: "agencyAsc", label: "Agencia A-Z" },
  ];
}

function renderMapSection() {
  const { mapped, special, all } = getLocationStats(state.records);
  const topLocations = all.slice(0, 8);
  const selectedLocation = all.find((item) => item.key === state.filters.location);
  const selectedRecords =
    state.filters.location === "Todas"
      ? []
      : state.records.filter((record) => record.locationKey === state.filters.location);

  return `
    <section id="mapa" class="section-band bg-panel">
      <div class="section-inner">
        <div class="mb-5 grid gap-4 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p class="label">Mapa aproximado</p>
            <h2 class="section-heading">Hechos por país o zona</h2>
          </div>
          <p class="leading-7 text-command">
            Mapa base: OpenStreetMap. Los puntos se calculan a partir del campo oficial <code>Incident Location</code>.
            Son referencias aproximadas para navegar el informe, no coordenadas oficiales ni conclusiones geoespaciales.
          </p>
        </div>

        <div class="mb-5 grid gap-3 md:grid-cols-4">
          ${metric("Zonas", all.length)}
          ${metric("En mapa", mapped.length)}
          ${metric("Grupo especial", special.reduce((sum, item) => sum + item.count, 0))}
          ${metric("Zona activa", state.filters.location === "Todas" ? "Todas" : selectedRecords.length)}
        </div>

        <div class="grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
          <div class="map-shell">
            <div id="uap-map" class="uap-leaflet-map" aria-label="Mapa mundial interactivo con ubicaciones UAP aproximadas"></div>
            <div class="map-caption">
              <strong>Mapa de navegación</strong>
              <span>Click en un marcador para ver los hechos de esa zona</span>
            </div>
          </div>

          <div class="space-y-4">
            <div class="content-panel bg-fog">
              <p class="label">Zonas principales</p>
              <div class="mt-3 grid gap-2">
                ${topLocations.map(renderLocationButton).join("")}
              </div>
            </div>
            ${renderSelectedLocationFacts(selectedLocation, selectedRecords)}
            <div class="content-panel bg-fog">
              <p class="label">Grupo especial</p>
              <div class="mt-3 grid gap-2">
                ${special.length ? special.map(renderLocationButton).join("") : `<p class="text-sm text-command">No hay ubicaciones fuera del mapa.</p>`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderLocationButton(item) {
  const active = state.filters.location === item.key;
  const typeSummary = Object.entries(item.types)
    .sort((a, b) => b[1] - a[1])
    .map(([type, count]) => `${type}: ${count}`)
    .join(" · ");
  return `
    <button class="location-row ${active ? "is-active" : ""}" type="button" data-location="${escapeHtml(item.key)}">
      <span>
        <strong>${escapeHtml(item.label)}</strong>
        <em>${escapeHtml(item.official)}</em>
      </span>
      <span>
        <b>${item.count}</b>
        <small>${escapeHtml(typeSummary)}</small>
      </span>
    </button>
  `;
}

function renderSelectedLocationFacts(location, records) {
  if (!location) {
    return `
      <div class="content-panel">
        <p class="label">Hechos por zona</p>
        <p class="mt-2 text-sm leading-6 text-command">
          Seleccioná una etiqueta del mapa o una zona principal para ver aquí los hechos asociados antes de abrir las fichas.
        </p>
      </div>
    `;
  }

  return `
    <div class="content-panel">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="label">Hechos seleccionados</p>
          <h3 class="mt-1 font-serif text-2xl">${escapeHtml(location.label)}</h3>
          <p class="mt-1 text-xs font-bold uppercase text-brass">Campo oficial: ${escapeHtml(location.official)}</p>
        </div>
        <span class="type-pill border-signal text-signal">${records.length}</span>
      </div>
      <div class="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
        ${records.map(renderLocationFact).join("")}
      </div>
    </div>
  `;
}

function renderLocationFact(record) {
  return `
    <button class="location-fact" type="button" data-open="${record.id}">
      <span class="block text-sm font-black text-ink">${escapeHtml(record.title)}</span>
      <span class="mt-1 block text-xs font-bold uppercase text-command">${escapeHtml(record.incidentDate)} · ${escapeHtml(record.agency)} · ${escapeHtml(record.mediaKind)}</span>
    </button>
  `;
}

function renderActiveFilters() {
  const activeFilters = getActiveFilters();
  if (!activeFilters.length) return "";

  return `
    <div class="mt-4 flex flex-col gap-3 rounded-md border border-line bg-panel p-3 shadow-sm md:flex-row md:items-center md:justify-between">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-sm font-semibold text-command">Filtros activos:</span>
        ${activeFilters.map(renderFilterChip).join("")}
      </div>
      ${activeFilters.length > 1 ? `<button class="ghost-button" type="button" data-clear-all-filters>Limpiar filtros</button>` : ""}
    </div>
  `;
}

function getActiveFilters() {
  const filters = [];
  if (state.filters.query) filters.push({ key: "query", label: `Busqueda: ${state.filters.query}` });
  if (state.filters.agency !== "Todas") filters.push({ key: "agency", label: `Agencia: ${state.filters.agency}` });
  if (state.filters.type !== "Todos") filters.push({ key: "type", label: `Tipo: ${state.filters.type}` });
  if (state.filters.media !== "Todos") filters.push({ key: "media", label: `Medio: ${state.filters.media}` });
  if (state.filters.translation !== "Todas") {
    filters.push({ key: "translation", label: `Traduccion: ${state.filters.translation}` });
  }
  if (state.filters.location !== "Todas") {
    filters.push({ key: "location", label: `Zona: ${getLocationLabel(state.filters.location)}` });
  }
  if (state.filters.year !== "Todos") filters.push({ key: "year", label: `Año: ${state.filters.year}` });
  return filters;
}

function renderFilterChip(filter) {
  return `
    <button class="filter-chip" type="button" data-clear-filter="${escapeHtml(filter.key)}">
      <span>${escapeHtml(filter.label)}</span>
      <b aria-hidden="true">x</b>
    </button>
  `;
}

function initLeafletMap() {
  const container = document.querySelector("#uap-map");
  if (!container) return;

  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
  }

  const { mapped } = getLocationStats(state.records);
  const maxCount = Math.max(...mapped.map((item) => item.count), 1);

  leafletMap = L.map(container, {
    center: [22, 20],
    zoom: 2,
    minZoom: 2,
    maxZoom: 7,
    worldCopyJump: true,
    scrollWheelZoom: false,
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(leafletMap);

  const bounds = [];
  mapped.forEach((item) => {
    const isActive = state.filters.location === item.key;
    const size = Math.round(34 + (item.count / maxCount) * 24);
    const marker = L.marker([item.point.lat, item.point.lon], {
      icon: L.divIcon({
        className: "",
        html: `
          <button class="leaflet-uap-marker ${isActive ? "is-active" : ""}" type="button" aria-label="Filtrar por ${escapeHtml(item.label)}">
            <span>${item.count}</span>
            <small>${escapeHtml(item.label)}</small>
          </button>
        `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      }),
      title: item.label,
    });

    marker
      .addTo(leafletMap)
      .bindPopup(renderMapPopup(item), { maxWidth: 280 })
      .on("mouseover", () => marker.openPopup())
      .on("click", () => {
        state.filters.location = item.key;
        state.page = 1;
        applyFilters();
        render();
        document.querySelector("#explorar")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    bounds.push([item.point.lat, item.point.lon]);
  });

  if (bounds.length) {
    leafletMap.fitBounds(bounds, { padding: [28, 28], maxZoom: 3 });
  }

  setTimeout(() => leafletMap?.invalidateSize(), 0);
}

function renderMapPopup(item) {
  const typeSummary = Object.entries(item.types)
    .sort((a, b) => b[1] - a[1])
    .map(([type, count]) => `${type}: ${count}`)
    .join(" · ");

  return `
    <div class="map-popup">
      <strong>${escapeHtml(item.label)}</strong>
      <span>Campo oficial: ${escapeHtml(item.official)}</span>
      <p>${item.count} registros · ${escapeHtml(typeSummary)}</p>
      <p>Click en el marcador para filtrar las fichas.</p>
    </div>
  `;
}

function renderPagination({ total, totalPages, start, end }, position) {
  if (totalPages <= 1) {
    return `
      <div class="${position === "top" ? "mt-4" : "mt-6"} rounded-md border border-line bg-panel p-3 text-sm font-semibold text-command shadow-sm">
        Mostrando ${start}-${end} de ${total} registros.
      </div>
    `;
  }

  const pages = getVisiblePages(totalPages);
  return `
    <nav class="${position === "top" ? "mt-4" : "mt-6"} pagination-shell" aria-label="Paginación de archivos">
      <p class="text-sm font-semibold text-command">Página ${state.page} de ${totalPages} · ${start}-${end} de ${total}</p>
      <div class="flex flex-wrap gap-2">
        <button class="ghost-button" type="button" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>Anterior</button>
        ${pages
          .map((page) =>
            page === "..."
              ? `<span class="inline-flex min-h-10 items-center px-2 text-sm font-bold text-command">...</span>`
              : `<button class="${page === state.page ? "source-button" : "ghost-button"}" type="button" data-page="${page}" aria-current="${page === state.page ? "page" : "false"}">${page}</button>`,
          )
          .join("")}
        <button class="ghost-button" type="button" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""}>Siguiente</button>
      </div>
    </nav>
  `;
}

function getVisiblePages(totalPages) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
  const pages = new Set([1, totalPages, state.page - 1, state.page, state.page + 1]);
  const sorted = [...pages].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);
  return sorted.flatMap((page, index) => {
    const previous = sorted[index - 1];
    return previous && page - previous > 1 ? ["...", page] : [page];
  });
}

function renderEmptyState() {
  const activeFilters = getActiveFilters();
  const filterText = activeFilters.length
    ? `Filtros aplicados: ${activeFilters.map((filter) => filter.label).join(" | ")}.`
    : "No hay filtros activos.";
  return `
    <div class="content-panel p-6 md:col-span-2 xl:col-span-3">
      <p class="font-serif text-2xl">No hay registros para estos filtros.</p>
      <p class="mt-2 text-command">${escapeHtml(filterText)}</p>
      ${activeFilters.length ? `<button class="ghost-button mt-4" type="button" data-clear-all-filters>Limpiar filtros</button>` : ""}
    </div>
  `;
}

function renderCard(record) {
  const badgeClass =
    record.mediaKind === "Video"
      ? "border-signal text-signal"
      : record.mediaKind === "Imagen"
        ? "border-field text-field"
        : "border-command text-command";
  return `
    <article class="file-card overflow-hidden">
      ${renderPreview(record)}
      <div class="file-card-body">
        <div class="flex flex-wrap items-center gap-2">
          <span class="type-pill ${badgeClass}">${record.mediaKind}</span>
          <span class="type-pill border-line text-brass">${escapeHtml(record.type)}</span>
          <span class="type-pill ${getTranslationBadgeClass(record.translationStatus)}">${escapeHtml(getTranslationLabel(record.translationStatus))}</span>
          <span class="text-xs font-bold uppercase text-command">${escapeHtml(record.agency)}</span>
        </div>
        <h3>${escapeHtml(record.title)}</h3>
        <p class="line-clamp-4 min-h-24 text-sm leading-6 text-command">${escapeHtml(record.descriptionEs || "Sin descripción en el CSV.")}</p>
        <dl class="grid grid-cols-2 gap-3 border-t border-line pt-3 text-sm">
          <div><dt class="label">Publicacion</dt><dd class="mt-1 font-semibold text-ink">${escapeHtml(record.releaseDate || "N/A")}</dd></div>
          <div><dt class="label">Incidente</dt><dd class="mt-1 font-semibold text-ink">${escapeHtml(record.incidentDate)}</dd></div>
          <div class="col-span-2"><dt class="label">Lugar</dt><dd class="mt-1 font-semibold text-ink">${escapeHtml(record.incidentLocation)}</dd></div>
        </dl>
        <div class="flex flex-wrap gap-2">
          <button class="source-button" data-open="${record.id}" type="button">Ver detalle</button>
          ${record.sourceUrl ? `<a class="ghost-button" href="${escapeHtml(record.sourceUrl)}" target="_blank" rel="noopener noreferrer">Fuente</a>` : ""}
        </div>
      </div>
    </article>
  `;
}

function getTranslationBadgeClass(status) {
  if (status === "translated") return "border-field text-field";
  if (status === "missing") return "border-brass text-brass";
  return "border-signal text-signal";
}

function renderPreview(record) {
  if (record.mediaKind === "Video" && record.dvidsIds[0]) {
    return `
      <div class="preview-frame bg-ink">
        <iframe
          title="Video oficial DVIDS ${escapeHtml(record.title)}"
          src="${DVIDS_EMBED}${encodeURIComponent(record.dvidsIds[0])}"
          allowfullscreen
          loading="lazy"
          class="h-full w-full border-0"
        ></iframe>
      </div>
    `;
  }

  if (record.imageUrl) {
    return `
      <div class="preview-frame">
        <img class="h-full w-full object-cover" src="${escapeHtml(record.imageUrl)}" alt="${escapeHtml(record.title)}" loading="lazy" />
      </div>
    `;
  }

  return `
    <div class="pdf-preview">
      <div>
        <p class="font-serif text-5xl">PDF</p>
        <p class="mt-2 text-sm font-bold uppercase text-command">Documento oficial</p>
      </div>
    </div>
  `;
}

function renderModal(record) {
  const { previous, next, position, total } = getAdjacentRecords(record);
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title-${record.id}" data-modal-backdrop>
      <div class="modal-shell">
        <div class="modal-header">
          <div>
            <p class="label">${escapeHtml(record.agency)} / ${escapeHtml(record.type)}</p>
            <h2 id="modal-title-${record.id}" class="mt-1 max-w-3xl font-serif text-2xl leading-tight sm:text-3xl">${escapeHtml(record.title)}</h2>
            <p class="mt-2 text-xs font-bold uppercase text-command">Resultado ${position} de ${total}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button class="ghost-button" data-open="${previous?.id || ""}" type="button" ${previous ? "" : "disabled"}>Anterior</button>
            <button class="ghost-button" data-open="${next?.id || ""}" type="button" ${next ? "" : "disabled"}>Siguiente</button>
            <button class="ghost-button" data-close type="button">Cerrar</button>
          </div>
        </div>
        <div class="grid gap-5 p-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div>${renderPreview(record)}</div>
          <div class="space-y-4">
            <p class="leading-7 text-command">${escapeHtml(record.descriptionEs || "Sin descripción en el CSV.")}</p>
            <p class="type-pill ${getTranslationBadgeClass(record.translationStatus)}">${escapeHtml(getTranslationLabel(record.translationStatus))}</p>
            ${record.description ? `<details class="rounded-sm border border-line bg-fog p-3 text-sm text-command"><summary class="cursor-pointer font-bold">Ver descripción oficial original en inglés</summary><p class="mt-3 leading-6">${escapeHtml(record.description)}</p></details>` : ""}
            <dl class="grid grid-cols-2 gap-3 text-sm">
              ${fact("Fecha de publicación", record.releaseDate)}
              ${fact("Agencia", record.agency)}
              ${fact("Fecha del incidente", record.incidentDate)}
              ${fact("Lugar del incidente", record.incidentLocation)}
              ${fact("ID DVIDS", record.dvidsIds.join(", ") || "N/A")}
              ${fact("Redacciones", record.redaction || "No indicado")}
            </dl>
            <div class="flex flex-wrap gap-2">
              ${record.sourceUrl ? `<a class="source-button" href="${escapeHtml(record.sourceUrl)}" target="_blank" rel="noopener noreferrer">Abrir archivo oficial</a>` : ""}
              ${record.dvidsIds.map((id) => `<a class="ghost-button" href="https://www.dvidshub.net/video/${encodeURIComponent(id)}" target="_blank" rel="noopener noreferrer">DVIDS ${escapeHtml(id)}</a>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getAdjacentRecords(record) {
  let records = state.filtered.length ? state.filtered : state.records;
  let index = records.findIndex((item) => item.id === record.id);
  if (index === -1) {
    records = state.records;
    index = records.findIndex((item) => item.id === record.id);
  }
  return {
    previous: index > 0 ? records[index - 1] : null,
    next: index >= 0 && index < records.length - 1 ? records[index + 1] : null,
    position: index >= 0 ? index + 1 : 1,
    total: records.length || 1,
  };
}

function clearFilter(key) {
  const defaults = {
    query: "",
    agency: "Todas",
    type: "Todos",
    media: "Todos",
    translation: "Todas",
    location: "Todas",
    year: "Todos",
  };
  if (Object.hasOwn(defaults, key)) state.filters[key] = defaults[key];
}

function resetFilters() {
  state.filters.query = "";
  state.filters.agency = "Todas";
  state.filters.type = "Todos";
  state.filters.media = "Todos";
  state.filters.translation = "Todas";
  state.filters.location = "Todas";
  state.filters.year = "Todos";
  state.filters.sort = "releaseDateDesc";
  state.pageSize = 12;
}

function fact(label, value) {
  return `<div class="fact-box"><dt class="label">${label}</dt><dd class="mt-1 font-semibold text-ink">${escapeHtml(value)}</dd></div>`;
}

function openRecord(recordId) {
  const record = state.records.find((item) => item.id === recordId);
  if (!record) return;
  if (!state.selected) state.scrollBeforeModal = window.scrollY;
  state.selected = record;
  render();
}

function closeSelectedModal() {
  if (!state.selected) return;
  const scrollTop = state.scrollBeforeModal;
  state.selected = null;
  render();
  requestAnimationFrame(() => window.scrollTo({ top: scrollTop, behavior: "auto" }));
}

function bindEvents() {
  initLeafletMap();

  const queryInput = document.querySelector("#query");
  if (queryInput) {
    queryInput.addEventListener("input", (event) => {
      const cursor = event.target.selectionStart;
      state.filters.query = event.target.value;
      state.page = 1;
      applyFilters();
      render();
      const nextQueryInput = document.querySelector("#query");
      if (nextQueryInput) {
        nextQueryInput.focus();
        nextQueryInput.setSelectionRange(cursor, cursor);
      }
    });
  }

  ["agency", "type", "media", "translation", "sort", "location", "year", "pageSize"].forEach((id) => {
    const el = document.querySelector(`#${id}`);
    if (!el) return;
    el.addEventListener("change", (event) => {
      if (id === "pageSize") {
        state.pageSize = Number(event.target.value);
      } else {
        state.filters[id] = event.target.value;
      }
      state.page = 1;
      applyFilters();
      render();
    });
  });

  document.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      const page = Number(button.dataset.page);
      if (!Number.isFinite(page)) return;
      state.page = page;
      clampPage();
      render();
      document.querySelector("#explorar")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-location]").forEach((button) => {
    button.addEventListener("click", () => {
      state.filters.location = button.dataset.location || "Todas";
      state.page = 1;
      applyFilters();
      render();
      document.querySelector("#explorar")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-clear-location]").forEach((button) => {
    button.addEventListener("click", () => {
      clearFilter("location");
      state.page = 1;
      applyFilters();
      render();
      document.querySelector("#mapa")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-clear-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      clearFilter(button.dataset.clearFilter);
      state.page = 1;
      applyFilters();
      render();
      document.querySelector("#explorar")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-clear-all-filters]").forEach((button) => {
    button.addEventListener("click", () => {
      resetFilters();
      state.page = 1;
      applyFilters();
      render();
      document.querySelector("#explorar")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      openRecord(button.dataset.open);
    });
  });

  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", closeSelectedModal);
  });

  document.querySelector("[data-modal-backdrop]")?.addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeSelectedModal();
  });

  document.onkeydown = (event) => {
    if (event.key === "Escape") closeSelectedModal();
  };
}

async function init() {
  app.innerHTML = `<main class="grid min-h-screen place-items-center bg-paper p-6 text-center"><p class="font-serif text-3xl">Cargando CSV oficial...</p></main>`;
  const response = await fetch(CSV_URL);
  if (!response.ok) throw new Error(`No se pudo cargar ${CSV_URL}`);
  state.records = toRecords(await response.text());
  readStateFromUrl();
  applyFilters();
  state.urlReady = true;
  render();
}

init().catch((error) => {
  app.innerHTML = `<main class="grid min-h-screen place-items-center p-6"><p class="max-w-xl text-center text-lg font-bold text-signal">${escapeHtml(error.message)}</p></main>`;
});
