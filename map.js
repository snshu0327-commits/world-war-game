
async function createWorldMap() {
  const container = document.getElementById("world-map");

  if (!container) {
    console.error("地図を表示する場所がありません");
    return;
  }

  container.innerHTML = "世界地図を読み込み中...";

  try {
    const response = await fetch(
      "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
    );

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

    const colors = [
      "#527da8", "#a76d57", "#668d70",
      "#a28aaf", "#b29b53", "#568f98"
    ];

    svg.selectAll("path")
      .data(countries.features)
      .join("path")
      .attr("d", path)
      .attr("fill", (d, i) => colors[i % colors.length])
      .attr("stroke", "#202a35")
      .attr("stroke-width", 0.7)
      .append("title")
      .text(d => "国番号: " + d.id);

    console.log("世界地図の読み込み成功");
  } catch (error) {
    container.innerHTML = "地図を読み込めませんでした。";
    console.error(error);
  }
}

createWorldMap();
