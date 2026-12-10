const resortConfigs = {
  zieleniec: {
    name: "Zieleniec Ski Arena",
    subtitle: "Duszniki-Zdrój · Poland",
    region: "ORLICKÉ MOUNTAINS, POLAND",
    coordinates: "50.34° N, 16.38° E",
    center: [50.335, 16.384],
    inclineSource: "incline estimated from SRTM endpoints",
    data: window.ZIELENIEC_DATA,
    terrain: window.ZIELENIEC_TERRAIN_PROFILES,
    defaultPlannerDistance: "4000",
    sourceDate: "8 Dec 2026",
    description: "Explore mapped pistes and mountain stops at Zieleniec Ski Arena.",
    eveningTimetableUrl:
      "https://zieleniec.pl/aktualnosci/dzieki-za-swietny-poczatek-zimy-wracamy-juz-4-grudnia",
    runListSourceHtml:
      'Names are matched to mapped pistes. Evening hours use the resort’s <a href="https://zieleniec.pl/aktualnosci/dzieki-za-swietny-poczatek-zimy-wracamy-juz-4-grudnia" target="_blank" rel="noreferrer">seasonal timetable</a>; check <a href="https://zieleniec.pl/zima/aktualne-warunki" target="_blank" rel="noreferrer">current conditions</a> for changes.',
    aboutHtml:
      'Piste, lift and facility data are from an OpenStreetMap snapshot dated 8 December 2026. Piste lines preserve source way vertices, but sparse routes may not follow the exact on-snow edge. The standard OpenStreetMap basemap is used; the dashed ski-area outline is approximate, not official. Evening highlights are matched to lifts with published hours; the displayed hours come from the resort’s <a href="https://zieleniec.pl/aktualnosci/dzieki-za-swietny-poczatek-zimy-wracamy-juz-4-grudnia" target="_blank" rel="noreferrer">seasonal timetable</a> and can change. Check <a href="https://zieleniec.pl/zima/aktualne-warunki" target="_blank" rel="noreferrer">current conditions</a>. Lengths use mapped geometry. Incline and vertical drop use SRTM 90 m endpoint estimates; route direction uses five EU-DEM 25 m terrain samples per piste. These are not surveyed profiles. Parking fees are only shown when mapped; names and facility coverage may be incomplete.',
    eveningPisteSchedules: [
      { pattern: /^B1 Ośla Łączka$/i, lift: "B1 Talerzyk", hours: "Fri-Sat 09:00-20:00; Sun-Thu 09:00-16:00" },
      { pattern: /^D3 (Lewa|Prawa)$/i, lift: "D3 4-seat chairlift", hours: "Fri-Sat 09:00-20:00; Sun-Thu 09:00-16:00" },
      { pattern: /^G1 (Lewa|Prawa)$/i, lift: "Gryglówka G1", hours: "Fri-Sun 09:00-20:00; Mon-Thu 09:00-16:00" },
      { pattern: /^G2 Prawa$/i, lift: "Gryglówka G2", hours: "Fri-Sun 09:00-20:00; Mon-Thu 09:00-16:00" },
      { pattern: /^N4 Prawa$/i, lift: "N4 T-bar", hours: "Sat 09:00-20:00; Fri/Sun 09:00-16:00 (weekday hours not listed)" },
      { pattern: /^W3 (Lewa|Prawa)$/i, lift: "Winterpol W3", hours: "Fri-Sun 09:00-20:00; Mon-Thu 09:00-16:00" },
      { pattern: /^W5 (Lewa|Prawa)$/i, lift: "Winterpol W5", hours: "Sat 09:00-20:00; Fri/Sun 09:00-16:00 (Mon-Thu hours not listed)" },
    ],
  },
  szklarska: {
    name: "Szklarska Poręba",
    subtitle: "Karkonosze · Poland",
    region: "KARKONOSZE, POLAND",
    coordinates: "50.80° N, 15.51° E",
    center: [50.800, 15.510],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.SZKLARSKA_DATA,
    terrain: window.SZKLARSKA_TERRAIN_PROFILES,
    defaultPlannerDistance: "4000",
    sourceDate: "8 Dec 2026",
    description: "Explore mapped ski pistes and lifts around Szklarska Poręba.",
    runListSourceHtml:
      "Piste names, difficulty, and lighting tags come from OpenStreetMap. Same-name segments are combined on the map; displayed length, incline, and drop describe the longest mapped segment, not a summed or official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 8 December 2026. Same-name piste segments are combined for map display; shown length, incline, and drop describe the longest mapped segment, not a summed or official full-route measurement. Lines preserve mapped piste geometry; routes with sparse OSM points may not precisely follow the on-snow edge. Night-lit markers appear only where lighting is tagged in OSM. Live openings and operating hours are not included. The dashed ski-area outline is an approximate extent, not an official boundary. Incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Mapped names and facilities may be incomplete.",
  },
  karpacz: {
    name: "Karpacz",
    subtitle: "Karkonosze · Poland",
    region: "KARKONOSZE, POLAND",
    coordinates: "50.77° N, 15.75° E",
    center: [50.770, 15.750],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.KARPACZ_DATA,
    terrain: window.KARPACZ_TERRAIN_PROFILES,
    defaultPlannerDistance: "2000",
    sourceDate: "8 Dec 2026",
    description: "Explore Karpacz Ski Arena, Biały Jar, and other mapped ski pistes around Karpacz.",
    runListSourceHtml:
      "Includes mapped pistes and lifts at Karpacz Ski Arena (Kopa) and other Karpacz slopes. Piste names, difficulty, and lighting tags come from OpenStreetMap; check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 8 December 2026. Karpacz includes mapped pistes and lifts at Karpacz Ski Arena (Kopa) and other local slopes. Lines preserve mapped piste geometry; routes with sparse OSM points may not precisely follow the on-snow edge. Night-lit markers appear only where lighting is tagged in OSM. Live openings and operating hours are not included. Dashed ski-area outlines are approximate extents, not official boundaries. Incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Mapped names and facilities may be incomplete.",
  },
  pec: {
    name: "Pec pod Sněžkou",
    subtitle: "Krkonoše · Czech Republic",
    region: "KRKONOŠE, CZECH REPUBLIC",
    coordinates: "50.69° N, 15.73° E",
    center: [50.685, 15.728],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.PEC_DATA,
    terrain: window.PEC_TERRAIN_PROFILES,
    defaultPlannerDistance: "2000",
    sourceDate: "8 Dec 2026",
    description: "Explore mapped ski pistes and mountain facilities around Pec pod Sněžkou, Czech Republic.",
    runListSourceHtml:
      "Piste names, difficulty, and lighting tags come from OpenStreetMap. Connected same-name sections are combined on the map; displayed length and incline describe the longest mapped segment, not an official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 8 December 2026. The dashed ski-area outline follows the mapped Pec pod Sněžkou winter-sports extent and is approximate, not an official operating boundary. Same-name piste segments are combined only where their mapped endpoints connect; disconnected parts remain separate. Lengths use mapped geometry. Incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Night lighting and opening hours appear only where tagged in OpenStreetMap; live operations are not verified. Parking fees are shown only when mapped. Names and facility coverage may be incomplete.",
  },
  szczyrk: {
    name: "Szczyrk",
    subtitle: "Beskid Śląski · Poland",
    region: "BESKID ŚLĄSKI, POLAND",
    coordinates: "49.70° N, 19.01° E",
    center: [49.702, 19.011],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.SZCZYRK_DATA,
    terrain: window.SZCZYRK_TERRAIN_PROFILES,
    defaultPlannerDistance: "2000",
    sourceDate: "10 Dec 2026",
    description: "Explore mapped ski pistes and mountain facilities around Szczyrk, Poland.",
    runListSourceHtml:
      "Piste names, difficulty, and lighting tags come from OpenStreetMap. Connected same-name sections are combined on the map; displayed length and incline describe the longest mapped segment, not an official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 10 December 2026. Dashed ski-area outlines follow mapped winter-sports extents around Szczyrk and are approximate, not official operating boundaries. Same-name piste segments are combined only where mapped endpoints connect. Lengths use mapped geometry; incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Lighting and opening hours appear only where tagged in OpenStreetMap; live operations are not verified. Parking fees are shown only when mapped. Mapped features may be incomplete.",
  },
  bialka: {
    name: "Białka Tatrzańska",
    subtitle: "Podhale · Poland",
    region: "PODHALE, POLAND",
    coordinates: "49.38° N, 20.10° E",
    center: [49.378, 20.101],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.BIALKA_DATA,
    terrain: window.BIALKA_TERRAIN_PROFILES,
    defaultPlannerDistance: "1000",
    sourceDate: "10 Dec 2026",
    description: "Explore mapped ski pistes and mountain facilities around Białka Tatrzańska, Poland.",
    runListSourceHtml:
      "Includes mapped pistes across the Białka Tatrzańska ski areas. Connected same-name sections are combined on the map; displayed length and incline describe the longest mapped segment, not an official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 10 December 2026. This map includes mapped ski areas around Białka Tatrzańska, including Kotelnica Białczańska, Bania, Kaniówka, Grapa, and Rusiń-Ski. Dashed outlines follow mapped winter-sports extents and are approximate, not official operating boundaries. Same-name piste segments are combined only where mapped endpoints connect. Lengths use mapped geometry; incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Lighting and opening hours appear only where tagged in OpenStreetMap; live operations are not verified. Parking fees are shown only when mapped. Mapped features may be incomplete.",
  },
  "czarna-gora": {
    name: "Czarna Góra Resort",
    subtitle: "Masyw Śnieżnika · Poland",
    region: "MASSIF OF ŚNIEŻNIK, POLAND",
    coordinates: "50.25° N, 16.82° E",
    center: [50.253, 16.817],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.CZARNA_GORA_DATA,
    terrain: window.CZARNA_GORA_TERRAIN_PROFILES,
    defaultPlannerDistance: "2000",
    sourceDate: "10 Dec 2026",
    description: "Explore mapped ski pistes and mountain facilities at Czarna Góra Resort, Poland.",
    runListSourceHtml:
      "Piste names, difficulty, and lighting tags come from OpenStreetMap. Connected same-name sections are combined on the map; displayed length and incline describe the longest mapped segment, not an official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 10 December 2026. The dashed ski-area outline follows the mapped Czarna Góra Resort winter-sports extent and is approximate, not an official operating boundary. Same-name piste segments are combined only where mapped endpoints connect. Lengths use mapped geometry; incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Lighting and opening hours appear only where tagged in OpenStreetMap; live operations are not verified. Parking fees are shown only when mapped. Mapped features may be incomplete.",
  },
  krynica: {
    name: "Krynica-Zdrój",
    subtitle: "Beskid Sądecki · Poland",
    region: "BESKID SĄDECKI, POLAND",
    coordinates: "49.42° N, 20.92° E",
    center: [49.420, 20.921],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.KRYNICA_DATA,
    terrain: window.KRYNICA_TERRAIN_PROFILES,
    defaultPlannerDistance: "2000",
    sourceDate: "10 Dec 2026",
    description: "Explore mapped ski pistes and mountain facilities around Krynica-Zdrój, Poland.",
    runListSourceHtml:
      "Includes mapped pistes at Jaworzyna Krynicka and Słotwiny. Connected same-name sections are combined on the map; displayed length and incline describe the longest mapped segment, not an official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 10 December 2026. This map includes mapped winter-sports areas at Jaworzyna Krynicka and Słotwiny. Dashed outlines follow mapped extents and are approximate, not official operating boundaries. Same-name piste segments are combined only where mapped endpoints connect. Lengths use mapped geometry; incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Lighting and opening hours appear only where tagged in OpenStreetMap; live operations are not verified. Parking fees are shown only when mapped. Mapped features may be incomplete.",
  },
  zakopane: {
    name: "Zakopane",
    subtitle: "Podhale · Poland",
    region: "PODHALE, POLAND",
    coordinates: "49.27° N, 19.96° E",
    center: [49.270, 19.960],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.ZAKOPANE_DATA,
    terrain: window.ZAKOPANE_TERRAIN_PROFILES,
    defaultPlannerDistance: "1000",
    sourceDate: "10 Dec 2026",
    description: "Explore mapped ski pistes and mountain facilities around Zakopane, Poland.",
    runListSourceHtml:
      "Includes mapped pistes at Kasprowy Wierch, Nosal, and Polana Szymoszkowa. Connected same-name sections are combined on the map; displayed length and incline describe the longest mapped segment, not an official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 10 December 2026. This map includes mapped winter-sports areas at Kasprowy Wierch, Nosal, and Polana Szymoszkowa. Dashed outlines follow mapped extents and are approximate, not official operating boundaries. Same-name piste segments are combined only where mapped endpoints connect. Lengths use mapped geometry; incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Lighting and opening hours appear only where tagged in OpenStreetMap; live operations are not verified. Parking fees are shown only when mapped. Mapped features may be incomplete.",
  },
  wisla: {
    name: "Wisła",
    subtitle: "Beskid Śląski · Poland",
    region: "BESKID ŚLĄSKI, POLAND",
    coordinates: "49.64° N, 18.91° E",
    center: [49.640, 18.910],
    inclineSource: "incline estimated from EU-DEM 25 m endpoints",
    data: window.WISLA_DATA,
    terrain: window.WISLA_TERRAIN_PROFILES,
    defaultPlannerDistance: "1000",
    sourceDate: "10 Dec 2026",
    description: "Explore mapped ski pistes and mountain facilities around Wisła, Poland.",
    runListSourceHtml:
      "Includes mapped pistes at Nowa Osada, Cieńków, Skolnity, and nearby Wisła ski areas. Connected same-name sections are combined on the map; displayed length and incline describe the longest mapped segment, not an official full-route measurement. Check local operators for current openings and hours.",
    aboutHtml:
      "Piste, lift, and facility data are from an OpenStreetMap snapshot dated 10 December 2026. This map includes mapped winter-sports areas at Nowa Osada, Cieńków, Skolnity, and nearby Wisła ski areas. Dashed outlines follow mapped extents and are approximate, not official operating boundaries. Same-name piste segments are combined only where mapped endpoints connect. Lengths use mapped geometry; incline, vertical drop, and route direction are estimated from five EU-DEM 25 m terrain samples per piste via OpenTopoData, not surveyed profiles. Lighting and opening hours appear only where tagged in OpenStreetMap; live operations are not verified. Parking fees are shown only when mapped. Mapped features may be incomplete.",
  },
};
const selectedResortId = new URLSearchParams(window.location.search).get("resort") || "zieleniec";
const resortConfig = resortConfigs[selectedResortId];
if (!resortConfig) throw new Error(`Unknown ski area: ${selectedResortId}`);
const resortData = resortConfig.data;
const terrainProfiles = resortConfig.terrain;
if (!resortData?.runs || !terrainProfiles?.runProfiles) {
  throw new Error(`Missing map or terrain data for ${resortConfig.name}`);
}
document.title = `${resortConfig.name} — Alpine Atlas`;
document.querySelector('meta[name="description"]').content = resortConfig.description;
document.getElementById("resortName").textContent = resortConfig.name;
document.getElementById("resortSubtitle").textContent = resortConfig.subtitle;
document.querySelector(".breadcrumb strong").textContent = resortConfig.name;
document.getElementById("resortRegion").textContent = resortConfig.region;
document.getElementById("resortCoordinates").textContent = resortConfig.coordinates;
document.getElementById("resortDescription").textContent = resortConfig.description;
document.getElementById("snapshotDate").textContent = `OpenStreetMap snapshot · ${resortConfig.sourceDate}`;
document.getElementById("runListSource").innerHTML = resortConfig.runListSourceHtml;
document.getElementById("aboutCopy").innerHTML = resortConfig.aboutHtml;
document.getElementById("plannerEyebrow").textContent = `${resortConfig.name.toUpperCase()} ROUTE PLANNER`;
document.getElementById("plannerDistance").value = resortConfig.defaultPlannerDistance;
const resortPicker = document.getElementById("resortPicker");
const resortPickerButton = document.getElementById("resortSelectButton");
const resortOptions = document.getElementById("resortOptions");
for (const option of document.querySelectorAll("[data-resort]")) {
  const isSelected = option.dataset.resort === selectedResortId;
  option.setAttribute("aria-pressed", String(isSelected));
  option.addEventListener("click", () => {
    resortOptions.hidden = true;
    resortPickerButton.setAttribute("aria-expanded", "false");
    if (isSelected) return;
    const url = new URL(window.location.href);
    url.searchParams.set("resort", option.dataset.resort);
    window.location.assign(url);
  });
}
resortPickerButton.addEventListener("click", () => {
  const isExpanded = resortPickerButton.getAttribute("aria-expanded") === "true";
  resortPickerButton.setAttribute("aria-expanded", String(!isExpanded));
  resortOptions.hidden = isExpanded;
});
document.addEventListener("click", (event) => {
  if (resortPicker.contains(event.target)) return;
  resortOptions.hidden = true;
  resortPickerButton.setAttribute("aria-expanded", "false");
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || resortOptions.hidden) return;
  resortOptions.hidden = true;
  resortPickerButton.setAttribute("aria-expanded", "false");
  resortPickerButton.focus();
});
const runs = resortData.runs.filter((run) => !run.isArea);
const { lifts, places } = resortData;
const difficultyLabels = {
  novice: "Very easy",
  easy: "Easy",
  intermediate: "Difficult",
  advanced: "Difficult",
  expert: "Expert",
};
const difficultyColors = {
  novice: "#3f9364",
  easy: "#377fa1",
  intermediate: "#c94b4b",
  advanced: "#c94b4b",
  expert: "#292d2a",
  unknown: "#89958e",
};
const difficultyColorGroups = {
  novice: "green",
  easy: "blue",
  intermediate: "red",
  advanced: "red",
  expert: "black",
};
const placeLabels = {
  cafe: "Café",
  restaurant: "Restaurant",
  rental: "Ski rental",
  parking: "Parking",
};
const placeIcons = {
  cafe: "☕",
  restaurant: "♨",
  rental: "S",
  parking: "P",
};
const parkingFeeLabels = {
  free: "Free parking",
  paid: "Paid parking",
  unknown: "Parking fee unknown",
};
const eveningScheduleForRun = (run) => {
  const schedule = resortConfig.eveningPisteSchedules?.find(({ pattern }) => pattern.test(run.name));
  if (schedule) return schedule;
  if (run.lit) {
    return {
      lift: null,
      hours: run.openingHours || "Operating hours are not included in this OSM snapshot.",
    };
  }
  return null;
};
const runMetrics = new Map(
  runs.map((run) => {
    const lengthMeters = routeLength(run.coords);
    const verticalDrop = Math.abs(run.startElevation - run.endElevation);
    const averageIncline = Math.atan(verticalDrop / lengthMeters) * (180 / Math.PI);
    return [
      run.osmId,
      {
        lengthMeters,
        verticalDrop,
        averageIncline,
      },
    ];
  }),
);
const runById = new Map(runs.map((run) => [run.osmId, run]));
const runDisplayDifficulties = getRunDisplayDifficulties(runs);
const displayGroupsByKey = new Map();
for (const run of runs) {
  const isMergedPiste = run.hasName && (
    ["szklarska", "pec", "szczyrk", "bialka", "czarna-gora", "krynica", "zakopane", "wisla"].includes(selectedResortId) ||
    (selectedResortId === "karpacz" && normalizedText(run.name) === "kopa")
  );
  const key = isMergedPiste
    ? `name:${normalizedText(run.name)}`
    : `run:${run.osmId}`;
  if (!displayGroupsByKey.has(key)) {
    displayGroupsByKey.set(key, { key, name: run.name, hasName: run.hasName, runs: [] });
  }
  displayGroupsByKey.get(key).runs.push(run);
}
const difficultyRanksForDisplay = { unknown: -1, novice: 0, easy: 1, intermediate: 2, advanced: 2, expert: 3 };
const displayRunGroups = [...displayGroupsByKey.values()];
const runGroupById = new Map();
for (const group of displayRunGroups) {
  group.primaryRun = group.runs.reduce((longest, run) =>
    runMetrics.get(run.osmId).lengthMeters > runMetrics.get(longest.osmId).lengthMeters ? run : longest
  );
  group.metrics = runMetrics.get(group.primaryRun.osmId);
  group.geometry = joinConnectedRunSegments(group.runs);
  group.displayDifficulty = group.runs.reduce((hardest, run) => {
    const difficulty = runDisplayDifficulties.get(run.osmId) || "unknown";
    return difficultyRanksForDisplay[difficulty] > difficultyRanksForDisplay[hardest]
      ? difficulty
      : hardest;
  }, "unknown");
  group.eveningSchedule = group.runs.map(eveningScheduleForRun).find(Boolean) || null;
  for (const run of group.runs) runGroupById.set(run.osmId, group);
}

function joinConnectedRunSegments(groupRuns) {
  const segments = groupRuns.map((run) => [...run.coords]);
  const paths = [];
  const samePoint = (left, right) =>
    Math.abs(left[0] - right[0]) < 0.00001 && Math.abs(left[1] - right[1]) < 0.00001;

  while (segments.length) {
    let path = segments.shift();
    let joined = true;
    while (joined) {
      joined = false;
      const segmentIndex = segments.findIndex((segment) =>
        samePoint(path.at(-1), segment[0]) ||
        samePoint(path.at(-1), segment.at(-1)) ||
        samePoint(path[0], segment.at(-1)) ||
        samePoint(path[0], segment[0])
      );
      if (segmentIndex < 0) continue;

      let [segment] = segments.splice(segmentIndex, 1);
      if (samePoint(path.at(-1), segment.at(-1))) segment = segment.reverse();
      if (samePoint(path.at(-1), segment[0])) {
        path = [...path, ...segment.slice(1)];
      } else {
        if (samePoint(path[0], segment[0])) segment = segment.reverse();
        path = [...segment.slice(0, -1), ...path];
      }
      joined = true;
    }
    paths.push(path);
  }

  return paths.length === 1 ? paths[0] : paths;
}

let activeRunId = null;
let toastTimeout;

function routeLength(coords) {
  const earthRadiusMeters = 6371008.8;
  let distance = 0;

  for (let index = 1; index < coords.length; index += 1) {
    const [lat1, lon1] = coords[index - 1].map((value) => (value * Math.PI) / 180);
    const [lat2, lon2] = coords[index].map((value) => (value * Math.PI) / 180);
    const deltaLat = lat2 - lat1;
    const deltaLon = lon2 - lon1;
    const haversine =
      Math.sin(deltaLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;
    distance += 2 * earthRadiusMeters * Math.asin(Math.sqrt(haversine));
  }

  return distance;
}

function formatLength(meters) {
  return meters >= 1000 ? `${(meters / 1000).toFixed(2)} km` : `${Math.round(meters)} m`;
}

function formatVerticalDrop(meters) {
  return `~${Math.round(meters / 5) * 5} m`;
}

function difficultyLabel(difficulty) {
  return difficultyLabels[difficulty] || "Unrated";
}

function difficultyColor(difficulty) {
  return difficultyColors[difficulty] || difficultyColors.unknown;
}

function getRunDisplayDifficulties(routeRuns) {
  const difficultyRanks = { novice: 0, easy: 1, intermediate: 2, advanced: 2, expert: 3 };
  const endpoints = [];
  for (const run of routeRuns) {
    if (run.coords.length < 2 || runMetrics.get(run.osmId).lengthMeters < 30) continue;
    endpoints.push(
      { run, point: run.coords[0], neighbor: run.coords[1] },
      {
        run,
        point: run.coords[run.coords.length - 1],
        neighbor: run.coords[run.coords.length - 2],
      },
    );
  }

  // Join only unbranched, near-straight endpoints; forks and crossings keep separate grades.
  const endpointClusters = [];
  for (const endpoint of endpoints) {
    const cluster = endpointClusters.find(
      (candidate) => distanceBetweenPoints(candidate[0].point, endpoint.point) <= 1.5,
    );
    if (cluster) cluster.push(endpoint);
    else endpointClusters.push([endpoint]);
  }

  const pairClusters = new Map();
  for (const cluster of endpointClusters) {
    if (cluster.length !== 2 || cluster[0].run.osmId === cluster[1].run.osmId) continue;
    const ids = cluster.map(({ run }) => run.osmId).sort();
    const key = ids.join(":");
    if (!pairClusters.has(key)) pairClusters.set(key, []);
    pairClusters.get(key).push(cluster);
  }

  const parentById = new Map(routeRuns.map((run) => [run.osmId, run.osmId]));
  function findRoot(id) {
    const parent = parentById.get(id);
    if (parent !== id) parentById.set(id, findRoot(parent));
    return parentById.get(id);
  }

  function joinRuns(firstId, secondId) {
    parentById.set(findRoot(secondId), findRoot(firstId));
  }

  for (const [key, clusters] of pairClusters) {
    if (clusters.length !== 1) continue;
    const [first, second] = clusters[0];
    if (first.run.hasName && second.run.hasName && first.run.name !== second.run.name) continue;

    const direction = ({ point, neighbor }) => {
      const latitude = (point[0] * Math.PI) / 180;
      return {
        x: (neighbor[1] - point[1]) * Math.cos(latitude),
        y: neighbor[0] - point[0],
      };
    };
    const firstDirection = direction(first);
    const secondDirection = direction(second);
    const dot = firstDirection.x * secondDirection.x + firstDirection.y * secondDirection.y;
    const magnitude =
      Math.hypot(firstDirection.x, firstDirection.y) *
      Math.hypot(secondDirection.x, secondDirection.y);
    if (!magnitude) continue;
    const outwardAngle = Math.acos(Math.max(-1, Math.min(1, dot / magnitude))) * (180 / Math.PI);
    if (outwardAngle < 135) continue;

    const [firstId, secondId] = key.split(":");
    joinRuns(firstId, secondId);
  }

  const runsByRoot = new Map();
  for (const run of routeRuns) {
    const root = findRoot(run.osmId);
    if (!runsByRoot.has(root)) runsByRoot.set(root, []);
    runsByRoot.get(root).push(run);
  }

  const displayDifficulties = new Map();
  for (const group of runsByRoot.values()) {
    // Keep a continuous piste segment at its most difficult mapped level.
    const hardestDifficulty = group.reduce(
      (hardest, run) =>
        (difficultyRanks[run.difficulty] ?? -1) > (difficultyRanks[hardest] ?? -1)
          ? run.difficulty
          : hardest,
      group[0].difficulty,
    );
    for (const run of group) displayDifficulties.set(run.osmId, hardestDifficulty);
  }

  return displayDifficulties;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function runPopup(run) {
  const metrics = runMetrics.get(run.osmId);
  const eveningSchedule = runGroupById.get(run.osmId)?.eveningSchedule || eveningScheduleForRun(run);
  const eveningLabel = eveningSchedule?.lift
    ? `Evening skiing via ${escapeHtml(eveningSchedule.lift)}`
    : "Lighting tagged in OpenStreetMap";
  const timetableLink = resortConfig.eveningTimetableUrl
    ? `<br><a href="${resortConfig.eveningTimetableUrl}" target="_blank" rel="noreferrer">Official seasonal timetable</a>`
    : "";
  const reference = run.ref ? ` · piste ${escapeHtml(run.ref)}` : "";
  return `
    <div class="popup-title">${escapeHtml(run.name)}</div>
    <div class="popup-subtitle">${difficultyLabel(runGroupById.get(run.osmId)?.displayDifficulty || runDisplayDifficulties.get(run.osmId))}${reference}</div>
    <div class="popup-stats">
      <span>${formatLength(metrics.lengthMeters)}</span>
      <span>~${Math.round(metrics.averageIncline)}° avg incline</span>
      <span>${formatVerticalDrop(metrics.verticalDrop)} drop</span>
    </div>
    ${eveningSchedule ? `<div class="popup-night"><strong>${eveningLabel}</strong><br>${escapeHtml(eveningSchedule.hours)}${timetableLink}</div>` : ""}
    <div class="popup-source">Length from OSM line · ${resortConfig.inclineSource}</div>
  `;
}

function openRunPopup(run, latlng) {
  L.popup({ maxWidth: 250 })
    .setLatLng(latlng)
    .setContent(runPopup(run))
    .openOn(map);
}

function normalizedText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

const map = L.map("map", {
  zoomControl: false,
  scrollWheelZoom: true,
}).setView(resortConfig.center, 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
}).addTo(map);

const skiAreaBoundaries = [
  resortData.skiAreaBoundary,
  ...(resortData.additionalSkiAreaBoundaries || []),
].filter((boundary) => boundary?.length);
if (!skiAreaBoundaries.length) {
  throw new Error(`Missing mapped ski-area outline for ${resortConfig.name}`);
}
const boundaryLayer = L.featureGroup().addTo(map);
for (const boundary of skiAreaBoundaries) {
  L.polygon(boundary, {
    color: "#fff",
   weight: 4,
   opacity: 0.55,
    fillColor: "#fff",
    fillOpacity: 0.02,
    interactive: false,
  }).addTo(boundaryLayer);
  L.polygon(boundary, {
    color: "#5c8993",
    weight: 2,
    opacity: 0.72,
    dashArray: "4 7",
    lineJoin: "round",
    fillColor: "#b9dfe6",
    fillOpacity: 0.04,
    interactive: false,
  }).addTo(boundaryLayer);
}

const runLayer = L.featureGroup().addTo(map);
const liftLayer = L.featureGroup().addTo(map);
const placeLayer = L.featureGroup();
const plannerLayer = L.featureGroup();
const eveningLayer = L.featureGroup();
const placeMarkers = new Map();
const placeMarkersByType = new Map();

const hitTestRuns = [...runs].sort((left, right) => {
  const namePriority = Number(left.hasName) - Number(right.hasName);
  if (namePriority) return namePriority;
  return runMetrics.get(right.osmId).lengthMeters - runMetrics.get(left.osmId).lengthMeters;
});
const displayGroupsToDraw = [...displayRunGroups].sort((left, right) => {
  const namePriority = Number(left.hasName) - Number(right.hasName);
  if (namePriority) return namePriority;
  return right.metrics.lengthMeters - left.metrics.lengthMeters;
});
for (const group of displayGroupsToDraw) {
  const outline = L.polyline(group.geometry, {
    color: "#fff",
    weight: 6.5,
    opacity: 0.78,
    lineCap: "round",
    lineJoin: "round",
    interactive: false,
    smoothFactor: 0,
  });
  const line = L.polyline(group.geometry, {
    color: difficultyColor(group.displayDifficulty),
    weight: 3.2,
    opacity: 0.94,
    lineCap: "round",
    lineJoin: "round",
    interactive: false,
    smoothFactor: 0,
    className: `piste-line piste-${difficultyColorGroups[group.displayDifficulty] || "unknown"}`,
  });
  runLayer.addLayer(outline);
  runLayer.addLayer(line);
  group.line = line;
  group.outline = outline;
}

for (const run of hitTestRuns) {
  const hitArea = L.polyline(run.coords, {
    color: "#fff",
    weight: 18,
    opacity: 0.01,
    lineCap: "round",
    lineJoin: "round",
    className: "piste-hit-area",
    smoothFactor: 0,
  });
  hitArea.on("click", (event) => {
    const closestRun = findClosestRun(event.latlng);
    selectRun(closestRun.osmId, false);
    openRunPopup(closestRun, event.latlng);
  });
  hitArea.on("add", () => {
    const path = hitArea.getElement();
    if (!run.hasName || !path || path.dataset.keyboardBound) return;
    path.dataset.keyboardBound = "true";
    path.setAttribute("aria-label", `${run.name}, ${difficultyLabel(runGroupById.get(run.osmId)?.displayDifficulty || runDisplayDifficulties.get(run.osmId))} piste`);
    path.setAttribute("role", "button");
    path.setAttribute("tabindex", "0");
    path.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      selectRun(run.osmId);
      openRunPopup(run, run.coords[Math.floor(run.coords.length / 2)]);
    });
  });
  runLayer.addLayer(hitArea);
}

for (const group of displayRunGroups) {
  if (!group.eveningSchedule) continue;
  L.polyline(group.geometry, {
    color: "#e0a52e",
    weight: 8,
    opacity: 0.78,
    dashArray: "1 10",
    lineCap: "round",
    lineJoin: "round",
    interactive: false,
    smoothFactor: 0,
    className: "evening-piste-highlight",
  }).addTo(eveningLayer);
}

function distanceBetweenPoints(first, second) {
  const earthRadiusMeters = 6371008.8;
  const radians = Math.PI / 180;
  const latitudeDelta = (second[0] - first[0]) * radians;
  const longitudeDelta = (second[1] - first[1]) * radians;
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(first[0] * radians) *
      Math.cos(second[0] * radians) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 2 * earthRadiusMeters * Math.asin(Math.sqrt(haversine));
}

function runEndpoint(run, endpoint) {
  return run.coords[endpoint === 0 ? 0 : run.coords.length - 1];
}

function distanceToSegment(point, start, end) {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const segmentLengthSquared = deltaX ** 2 + deltaY ** 2;
  const ratio = segmentLengthSquared === 0
    ? 0
    : Math.max(
      0,
      Math.min(
        1,
        ((point.x - start.x) * deltaX + (point.y - start.y) * deltaY) / segmentLengthSquared,
      ),
    );
  return Math.hypot(point.x - (start.x + ratio * deltaX), point.y - (start.y + ratio * deltaY));
}

function findClosestRun(latlng) {
  const point = map.latLngToLayerPoint(latlng);
  let closestRun = null;
  let closestDistance = Infinity;

  for (const run of runs) {
    let runDistance = Infinity;
    for (let index = 1; index < run.coords.length; index += 1) {
      const start = map.latLngToLayerPoint(run.coords[index - 1]);
      const end = map.latLngToLayerPoint(run.coords[index]);
      runDistance = Math.min(runDistance, distanceToSegment(point, start, end));
    }

    const equalDistance = Math.abs(runDistance - closestDistance) < 0.5;
    const preferredTie = equalDistance && (
      (run.hasName && !closestRun.hasName) ||
      (run.hasName === closestRun.hasName &&
        runMetrics.get(run.osmId).lengthMeters < runMetrics.get(closestRun.osmId).lengthMeters)
    );
    if (runDistance < closestDistance - 0.5 || preferredTie) {
      closestRun = run;
      closestDistance = runDistance;
    }
  }

  return closestRun;
}

const minimumProfileDropMeters = 5;
const runDownhillEndpoints = new Map(
  runs.map((run) => {
    const profile = terrainProfiles.runProfiles[run.osmId];
    if (!profile || profile.length !== 5 || profile.some((elevation) => !Number.isFinite(elevation))) {
      throw new Error(`Missing terrain profile for piste ${run.osmId}`);
    }

    const meanElevation = profile.reduce((sum, elevation) => sum + elevation, 0) / profile.length;
    const trend = profile.reduce(
      (sum, elevation, index) => sum + (index / 4 - 0.5) * (elevation - meanElevation),
      0,
    );
    const estimatedDrop = -trend / 0.625;
    if (Math.abs(estimatedDrop) < minimumProfileDropMeters) return [run.osmId, null];

    const startEnd = estimatedDrop > 0 ? 0 : 1;
    return [run.osmId, { startEnd, exitEnd: 1 - startEnd }];
  }),
);

const routeConnectionLimitMeters = 40;
const runConnections = new Map(runs.map((run) => [run.osmId, []]));
for (const firstRun of runs) {
  const firstDirection = runDownhillEndpoints.get(firstRun.osmId);
  if (!firstDirection) continue;

  for (const secondRun of runs) {
    if (firstRun.osmId === secondRun.osmId) continue;
    const secondDirection = runDownhillEndpoints.get(secondRun.osmId);
    if (!secondDirection) continue;

    const distanceMeters = distanceBetweenPoints(
      runEndpoint(firstRun, firstDirection.exitEnd),
      runEndpoint(secondRun, secondDirection.startEnd),
    );
    if (distanceMeters <= routeConnectionLimitMeters) {
      runConnections.get(firstRun.osmId).push({
        runId: secondRun.osmId,
        fromEnd: firstDirection.exitEnd,
        toEnd: secondDirection.startEnd,
        distanceMeters,
      });
    }
  }
}

for (const lift of lifts) {
  const line = L.polyline(lift.coords, {
    color: "#627d6b",
    weight: 2,
    opacity: 0.8,
    dashArray: "5 6",
  })
    .bindTooltip(escapeHtml(lift.name), { sticky: true })
    .bindPopup(
      `<div class="popup-title">${escapeHtml(lift.name)}</div><div class="popup-subtitle">Lift · ${escapeHtml(lift.liftType.replaceAll("_", " "))}</div>`,
    );
  liftLayer.addLayer(line);
}

for (const place of places) {
  const category = placeLabels[place.type] || "Mountain place";
  const feeLabel = place.type === "parking" ? parkingFeeLabels[place.feeStatus] || parkingFeeLabels.unknown : "";
  const marker = L.marker(place.coords, {
    icon: L.divIcon({
      className: "",
      html: `<span class="place-marker ${place.type} ${place.feeStatus || ""}" aria-hidden="true">${placeIcons[place.type] || "•"}</span>`,
      iconSize: [25, 25],
      iconAnchor: [12, 12],
    }),
    keyboard: true,
    title: `${place.name} — ${category}${feeLabel ? ` · ${feeLabel}` : ""}`,
  }).bindPopup(
    `<div class="popup-title">${escapeHtml(place.name)}</div><div class="popup-subtitle">${category}</div>${feeLabel ? `<div class="fee-status ${place.feeStatus || "unknown"}">${feeLabel}</div>` : ""}`,
  );
  placeLayer.addLayer(marker);
  placeMarkers.set(place.osmId, marker);
  if (!placeMarkersByType.has(place.type)) placeMarkersByType.set(place.type, []);
  placeMarkersByType.get(place.type).push(marker);
}

function selectRun(runId, shouldPan = true) {
  const run = runById.get(runId);
  if (!run) return;
  const selectedGroup = runGroupById.get(runId);

  activeRunId = runId;
  if (!map.hasLayer(runLayer)) setLayerVisible("runs", true);

  for (const group of displayRunGroups) {
    const selected = group === selectedGroup;
    group.line.setStyle({ weight: selected ? 5 : 3.2, opacity: selected ? 1 : 0.94 });
    group.outline.setStyle({ weight: selected ? 8 : 6.5, opacity: selected ? 0.92 : 0.78 });
  }

  document.querySelectorAll(".run-card").forEach((card) => {
    const selected = runGroupById.get(card.dataset.runId) === selectedGroup;
    card.classList.toggle("selected", selected);
    card.setAttribute("aria-expanded", String(selected));
  });

  const line = selectedGroup.line;
  if (shouldPan) {
    map.fitBounds(line.getBounds(), { padding: [55, 55], maxZoom: 16, animate: true });
  }
}

function setLayerVisible(layerName, visible) {
  const layers = {
    runs: runLayer,
    lifts: liftLayer,
    places: placeLayer,
    boundary: boundaryLayer,
    evening: eveningLayer,
  };
  const button = document.querySelector(`.layer-button[data-layer="${layerName}"]`);
  if (visible) layers[layerName].addTo(map);
  else map.removeLayer(layers[layerName]);
  button.classList.toggle("active", visible);
  button.setAttribute("aria-pressed", String(visible));
  if (layerName === "places") {
    document.getElementById("placeFilters").hidden = !visible;
    button.setAttribute("aria-expanded", String(visible));
  }
}

const namedRuns = displayRunGroups
  .filter((group) => group.hasName)
  .sort((left, right) => left.name.localeCompare(right.name, "pl"));
const runList = document.getElementById("runList");
const runDifficultyFilter = document.getElementById("runDifficultyFilter");
const namedRunCount = document.getElementById("namedRunCount");
const runListEmpty = document.getElementById("runListEmpty");
let runSearchQuery = "";

for (const group of namedRuns) {
  const run = group.primaryRun;
  const metrics = group.metrics;
  const displayDifficulty = group.displayDifficulty;
  const eveningSchedule = group.eveningSchedule;
  const colorGroup = difficultyColorGroups[displayDifficulty] || "unknown";
  const metricLengthLabel = group.runs.length > 1 ? "Longest mapped segment" : "Length";
  const card = document.createElement("button");
  card.type = "button";
  card.className = "run-card";
  card.dataset.runId = run.osmId;
  card.setAttribute("aria-expanded", "false");
  card.innerHTML = `
    <span class="difficulty-mark ${colorGroup}" aria-hidden="true" style="background:${difficultyColor(displayDifficulty)}"></span>
    <span class="run-card-main">
      <span class="run-name">${escapeHtml(run.name)}</span>
      <span class="run-level"><i class="difficulty-dot ${colorGroup}" style="background:${difficultyColor(displayDifficulty)}"></i>${difficultyLabel(displayDifficulty)}${run.ref ? ` · ${escapeHtml(run.ref)}` : ""}${eveningSchedule ? '<span class="night-badge" title="Evening service or lighting mapped for this piste">☾ Night</span>' : ""}</span>
    </span>
    <span class="run-length" title="${metricLengthLabel}">${formatLength(metrics.lengthMeters)}</span>
    <span class="run-detail"><strong>${metricLengthLabel}</strong> ${formatLength(metrics.lengthMeters)}<br><strong>Approx. avg incline${group.runs.length > 1 ? " (segment)" : ""}</strong> ~${Math.round(metrics.averageIncline)}°<br><strong>Approx. vertical drop${group.runs.length > 1 ? " (segment)" : ""}</strong> ${formatVerticalDrop(metrics.verticalDrop)}${eveningSchedule ? `<br><strong>${eveningSchedule.lift ? `Evening skiing via ${escapeHtml(eveningSchedule.lift)}` : "Lighting tagged in OpenStreetMap"}</strong><br>${escapeHtml(eveningSchedule.hours)}` : ""}</span>
  `;
  card.addEventListener("click", () => selectRun(run.osmId));
  runList.append(card);
}

function updateRunList() {
  let visibleCount = 0;
  for (const card of runList.children) {
    const group = runGroupById.get(card.dataset.runId);
    const difficultyGroup = difficultyColorGroups[group.displayDifficulty];
    const matchesDifficulty =
      runDifficultyFilter.value === "all" ||
      (runDifficultyFilter.value === "unrated" && !difficultyGroup) ||
      difficultyGroup === runDifficultyFilter.value;
    const matchesSearch = normalizedText(group.name).includes(runSearchQuery);
    card.hidden = !matchesDifficulty || !matchesSearch;
    if (!card.hidden) visibleCount += 1;
  }

  runListEmpty.hidden = visibleCount > 0;
  namedRunCount.textContent =
    runDifficultyFilter.value === "all" && !runSearchQuery
      ? `${namedRuns.length} named in OSM`
      : `${visibleCount} of ${namedRuns.length}`;
}

runDifficultyFilter.addEventListener("change", updateRunList);

const difficultyRanks = { novice: 0, easy: 0, intermediate: 1, advanced: 2, expert: 3 };
const difficultyLimits = { easy: 0, intermediate: 1, advanced: 3 };
const plannerStart = document.getElementById("plannerStart");

for (const group of namedRuns) {
  const run = group.runs.find((candidate) => runDownhillEndpoints.get(candidate.osmId));
  if (!run) continue;
  const option = document.createElement("option");
  option.value = run.osmId;
  option.textContent = group.name;
  plannerStart.append(option);
}

function findPlannedRoute(difficulty, targetMeters, startId) {
  const maxDifficulty = difficultyLimits[difficulty];
  const allowedRuns = runs.filter(
    (run) =>
      (difficultyRanks[run.difficulty] ?? 3) <= maxDifficulty &&
      runDownhillEndpoints.get(run.osmId),
  );
  const allowedIds = new Set(allowedRuns.map((run) => run.osmId));
  const startingRuns = startId
    ? allowedRuns.filter((run) => run.osmId === startId)
    : allowedRuns;

  if (!startingRuns.length) return null;

  const stateScore = (state) => {
    const targetDifference = Math.abs(targetMeters - state.lengthMeters);
    const tooShortPenalty = state.lengthMeters < targetMeters * 0.7 ? targetMeters * 0.2 : 0;
    const singleRunPenalty = state.legs.length < 2 ? targetMeters : 0;
    return targetDifference + tooShortPenalty + singleRunPenalty + state.connectionMeters;
  };
  let frontier = startingRuns.map((run) => ({
    legs: [{
      runId: run.osmId,
      orientation: runDownhillEndpoints.get(run.osmId).startEnd,
      connectionMeters: 0,
    }],
    usedIds: new Set([run.osmId]),
    lengthMeters: runMetrics.get(run.osmId).lengthMeters,
    verticalDrop: runMetrics.get(run.osmId).verticalDrop,
    connectionMeters: 0,
  }));
  let bestRoute = null;
  const maxRuns = 14;
  const beamWidth = 180;

  for (let depth = 0; depth < maxRuns && frontier.length; depth += 1) {
    const candidates = [];

    for (const state of frontier) {
      if (
        state.legs.length >= 2 &&
        state.lengthMeters >= targetMeters * 0.55 &&
        (!bestRoute || stateScore(state) < stateScore(bestRoute))
      ) {
        bestRoute = state;
      }

      if (state.lengthMeters >= targetMeters * 1.15 || state.legs.length >= maxRuns) continue;

      const currentLeg = state.legs.at(-1);
      const currentRun = runById.get(currentLeg.runId);
      const exitEnd = runDownhillEndpoints.get(currentRun.osmId).exitEnd;
      const nextConnections = runConnections
        .get(currentRun.osmId)
        .filter((connection) => connection.fromEnd === exitEnd && allowedIds.has(connection.runId));

      for (const connection of nextConnections) {
        if (state.usedIds.has(connection.runId)) continue;

        const nextRunMetrics = runMetrics.get(connection.runId);
        const usedIds = new Set(state.usedIds);
        usedIds.add(connection.runId);
        candidates.push({
          legs: [
            ...state.legs,
            {
              runId: connection.runId,
              orientation: connection.toEnd,
              connectionMeters: connection.distanceMeters,
            },
          ],
          usedIds,
          lengthMeters: state.lengthMeters + nextRunMetrics.lengthMeters,
          verticalDrop: state.verticalDrop + nextRunMetrics.verticalDrop,
          connectionMeters: state.connectionMeters + connection.distanceMeters,
        });
      }
    }

    const uniqueCandidates = new Map();
    for (const candidate of candidates) {
      const key = candidate.legs.map((leg) => `${leg.runId}:${leg.orientation}`).join(",");
      if (!uniqueCandidates.has(key)) uniqueCandidates.set(key, candidate);
    }
    frontier = [...uniqueCandidates.values()]
      .sort((left, right) => stateScore(left) - stateScore(right))
      .slice(0, beamWidth);
  }

  return bestRoute;
}

const plannerDialog = document.getElementById("plannerDialog");
const plannerForm = document.getElementById("plannerForm");
const plannerError = document.getElementById("plannerError");
const plannedRoutePanel = document.getElementById("plannedRoute");

function drawPlannedRoute(route) {
  plannerLayer.clearLayers();
  for (const [index, leg] of route.legs.entries()) {
    const run = runById.get(leg.runId);
    const coordinates = leg.orientation === 0 ? run.coords : [...run.coords].reverse();
    plannerLayer.addLayer(L.polyline(coordinates, {
      color: "#fff",
      weight: 7,
      opacity: 0.48,
      lineCap: "round",
      lineJoin: "round",
      interactive: false,
      smoothFactor: 0,
      className: "planned-route-halo",
    }));
    plannerLayer.addLayer(L.polyline(coordinates, {
      color: "#694694",
      weight: 3.5,
      opacity: 0.88,
      dashArray: "8 5",
      lineCap: "round",
      lineJoin: "round",
      interactive: false,
      smoothFactor: 0,
      className: "planned-route-line",
    }));

    plannerLayer.addLayer(L.marker(coordinates[Math.floor(coordinates.length / 2)], {
      icon: L.divIcon({
        className: "",
        html: `<span class="planner-step-marker">${index + 1}</span>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      }),
      interactive: false,
      keyboard: false,
    }));
  }

  plannerLayer.addTo(map);
  setLayerVisible("runs", true);
  map.fitBounds(plannerLayer.getBounds().pad(0.12), { padding: [35, 35], animate: true });
}

function renderPlannedRoute(route, difficulty) {
  const totalLength = route.lengthMeters;
  const estimatedDrop = Math.round(route.verticalDrop / 5) * 5;
  const difficultyName = difficulty === "advanced"
    ? "Advanced-friendly"
    : difficulty === "easy"
      ? "Easy"
      : "Intermediate-friendly";
  document.getElementById("planTitle").textContent = `${difficultyName} route suggestion`;
  document.getElementById("planSummary").textContent =
    `${route.legs.length} connected pistes · ${formatLength(totalLength)} downhill · ~${estimatedDrop} m estimated drop`;

  const steps = document.getElementById("plannedRouteSteps");
  steps.replaceChildren();
  for (const [index, leg] of route.legs.entries()) {
    const run = runById.get(leg.runId);
    const metrics = runMetrics.get(run.osmId);
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "planned-route-step";
    button.innerHTML = `
      <span class="planner-step-index">${index + 1}</span>
      <span class="planner-step-copy"><strong>${escapeHtml(run.name)}</strong><small>${difficultyLabel(runDisplayDifficulties.get(run.osmId))} · ${formatLength(metrics.lengthMeters)}</small></span>
      <span class="planner-step-arrow" aria-hidden="true">→</span>
    `;
    button.addEventListener("click", () => {
      selectRun(run.osmId);
      openRunPopup(run, run.coords[Math.floor(run.coords.length / 2)]);
    });
    item.append(button);
    steps.append(item);
  }

  plannedRoutePanel.hidden = false;
  drawPlannedRoute(route);
  plannedRoutePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function clearPlannedRoute() {
  if (map.hasLayer(plannerLayer)) map.removeLayer(plannerLayer);
  plannerLayer.clearLayers();
  plannedRoutePanel.hidden = true;
  for (const group of displayRunGroups) {
    group.line.setStyle({ color: difficultyColor(group.displayDifficulty), weight: 3.2, opacity: 0.94 });
    group.outline.setStyle({ weight: 6.5, opacity: 0.78 });
  }
}

document.getElementById("openPlanner").addEventListener("click", () => {
  plannerError.hidden = true;
  plannerDialog.showModal();
});
document.getElementById("closePlanner").addEventListener("click", () => plannerDialog.close());
document.getElementById("cancelPlanner").addEventListener("click", () => plannerDialog.close());
document.getElementById("changeRoute").addEventListener("click", () => plannerDialog.showModal());
plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const route = findPlannedRoute(
    document.getElementById("plannerDifficulty").value,
    Number(document.getElementById("plannerDistance").value),
    plannerStart.value,
  );

  if (!route) {
    plannerError.textContent = "No connected piste sequence found for these choices. Try a shorter distance or another start piste.";
    plannerError.hidden = false;
    clearPlannedRoute();
    return;
  }

  plannerError.hidden = true;
  renderPlannedRoute(route, document.getElementById("plannerDifficulty").value);
  plannerDialog.close();
});

document.getElementById("clearRoute").addEventListener("click", () => {
  clearPlannedRoute();
});

for (const checkbox of document.querySelectorAll("[data-place-filter]")) {
  const type = checkbox.dataset.placeFilter;
  const count = places.filter((place) => place.type === type).length;
  document.querySelector(`[data-place-count="${type}"]`).textContent = count;
  checkbox.addEventListener("change", () => {
    for (const marker of placeMarkersByType.get(type) || []) {
      if (checkbox.checked) placeLayer.addLayer(marker);
      else placeLayer.removeLayer(marker);
    }
  });
}

document.getElementById("snapshotRunCount").textContent = displayRunGroups.length;
document.getElementById("snapshotNamedCount").textContent = namedRuns.length;
document.getElementById("snapshotLiftCount").textContent = lifts.length;
document.getElementById("snapshotPlaceCount").textContent = places.length;
updateRunList();
document.getElementById("mapRunCount").textContent = displayRunGroups.length;
document.getElementById("mapLiftCount").textContent = lifts.length;
document.getElementById("mapPlaceCount").textContent = places.length;

document.querySelectorAll(".layer-button").forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  if (button.dataset.layer === "places") button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    setLayerVisible(button.dataset.layer, !button.classList.contains("active"));
  });
});

document.getElementById("zoomIn").addEventListener("click", () => map.zoomIn());
document.getElementById("zoomOut").addEventListener("click", () => map.zoomOut());
const mapCard = document.querySelector(".map-card");
const fullscreenMapButton = document.getElementById("fullscreenMap");
fullscreenMapButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === mapCard) await document.exitFullscreen();
    else await mapCard.requestFullscreen();
  } catch (error) {
    console.error("Could not toggle map fullscreen", error);
    showToast("Fullscreen is unavailable in this browser.");
  }
});
document.addEventListener("fullscreenchange", () => {
  const isFullscreen = document.fullscreenElement === mapCard;
  fullscreenMapButton.setAttribute("aria-label", isFullscreen ? "Exit map fullscreen" : "View map fullscreen");
  fullscreenMapButton.title = isFullscreen ? "Exit map fullscreen" : "View map fullscreen";
  map.invalidateSize();
  window.requestAnimationFrame(() => map.fitBounds(runLayer.getBounds().pad(0.08)));
});
window.addEventListener("resize", () => map.invalidateSize());
document.getElementById("locateButton").addEventListener("click", () => {
  map.fitBounds(runLayer.getBounds().pad(0.08), { animate: true });
});

const searchInput = document.getElementById("mapSearch");
searchInput.addEventListener("input", () => {
  runSearchQuery = normalizedText(searchInput.value.trim());
  const matchingRun = runs.find((run) => normalizedText(run.name).includes(runSearchQuery));
  const matchingPlace = places.find((place) => normalizedText(place.name).includes(runSearchQuery));

  updateRunList();

  if (!runSearchQuery) return;

  if (matchingRun) {
    selectRun(matchingRun.osmId);
    openRunPopup(matchingRun, matchingRun.coords[Math.floor(matchingRun.coords.length / 2)]);
  } else if (matchingPlace) {
    const categoryFilter = document.querySelector(`[data-place-filter="${matchingPlace.type}"]`);
    if (categoryFilter && !categoryFilter.checked) {
      categoryFilter.checked = true;
      categoryFilter.dispatchEvent(new Event("change"));
    }
    setLayerVisible("places", true);
    const marker = placeMarkers.get(matchingPlace.osmId);
    map.setView(matchingPlace.coords, 16, { animate: true });
    marker.openPopup();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
    searchInput.blur();
  }
});

document.getElementById("showAllRuns").addEventListener("click", () => {
  document.querySelectorAll(".run-card").forEach((card) => { card.hidden = false; });
  searchInput.value = "";
  setLayerVisible("runs", true);
  map.fitBounds(runLayer.getBounds().pad(0.08), { padding: [30, 30], animate: true });
});

const toast = document.getElementById("toast");
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

document.getElementById("shareButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Map link copied to clipboard");
  } catch {
    showToast("Copy this page URL to share the map");
  }
});

const aboutDialog = document.getElementById("aboutDialog");
document.getElementById("aboutButton").addEventListener("click", () => aboutDialog.showModal());
document.getElementById("closeDialog").addEventListener("click", () => aboutDialog.close());
document.getElementById("dialogDone").addEventListener("click", () => aboutDialog.close());

map.fitBounds(runLayer.getBounds().pad(0.08));
