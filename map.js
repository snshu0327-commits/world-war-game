// 国番号と国コードの対応表
const countryNumberToCode = {
  "276": "GER",
  "826": "ENG",
  "250": "FRA",
  "392": "JAP",
  "643": "SOV",
  "380": "ITA",
  "840": "USA"
};

// 地図の切り替えボタン
function addMapModeButtons() {
  const map = document.getElementById("world-map");
  if (!map) return;

  if (document.getElementById("map-mode-buttons")) return;

  const controls = document.createElement("div");
  controls.id = "map-mode-buttons";
  controls.style.display = "flex";
  controls.style.gap = "8px";
  controls.style.marginBottom = "10px";
  controls.style.flexWrap = "wrap";

  const influenceButton = document.createElement("button");
  influenceButton.textContent = "勢力圏マップ";
  influenceButton.onclick = () => {
    setMapMode("influence");
  };

  const diplomacyButton = document.createElement("button");
  diplomacyButton.textContent = "外交関係マップ";
  diplomacyButton.onclick = () => {
    setMapMode("diplomacy");
  };

  controls.append(influenceButton, diplomacyButton);
  map.parentElement.insertBefore(controls, map);
}

// 地図を表示する
async function renderInfluenceMap() {
  const container = document.getElementById("world-map");
  if (!container) return;

  if (
    typeof influenceData === "undefined" ||
    typeof d3 === "undefined" ||
    typeof topojson === "undefined"
  ) {
    container.innerHTML = "地図の読み込みに失敗しました。";
    return;
  }

  container.innerHTML = "世界地図を読み込み中...";

  try {
    const response = await fetch(
      "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
    );

    if (!response.ok) {
      throw new Error("地図データを取得できませんでした");
    }

    const world = await response.json();

    const countries = topojson.feature(
      world,
      world.objects.countries
    );

    const width = 1000;
    const height = 520;

    const svg = d3.select(container)
      .html("")
      .append("svg")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("width", "100%");

    const projection = d3.geoNaturalEarth1()
      .fitSize([width, height], countries);

    const path = d3.geoPath().projection(projection);

    svg.selectAll("path")
      .data(countries.features)
      .join("path")
      .attr("d", path)
      .attr("fill", d => {
        const code = countryNumberToCode[String(d.id)];

        if (!code) return "#d0d0d0";

        if (influenceData.mode === "influence") {
          const leader = influenceData.spheres[code];
          return leader ? getSphereColor(leader) : "#d0d0d0";
        }

        const relation =
          influenceData.relations["JAP_" + code] || "neutral";

        return getRelationColor(relation);
      })
      .attr("stroke", "#202a35")
      .attr("stroke-width", 0.7)
      .append("title")
      .text(d => {
        const code = countryNumberToCode[String(d.id)];

        if (
          code &&
          influenceData.countries[code]
        ) {
          return influenceData.countries[code].name;
        }

        return "その他の国";
      });

    console.log("世界地図の読み込み成功");

  } catch (error) {
    container.innerHTML = "地図を読み込めませんでした。";
    console.error(error);
  }
}

// 初期化
addMapModeButtons();
renderInfluenceMap();