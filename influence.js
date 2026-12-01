const influenceData = {
  mode: "influence",
  countries: {
  GER: {
    name: "ドイツ",
    color: "#111111"
  },
  ENG: {
    name: "イギリス",
    color: "#e53935"
  },
  FRA: {
    name: "フランス",
    color: "#2455c5"
  },
  JAP: {
    name: "日本",
    color: "#ffffff"
  },
  SOV: {
    name: "ソ連",
    color: "#8e0000"
  },
  ITA: {
    name: "イタリア",
    color: "#218c45"
  },
  USA: {
    name: "アメリカ",
    color: "#123a8c"
  }
},

  relations: {},

  spheres: {
  GER: "GER",
  ENG: "ENG",
  FRA: "FRA",
  JAP: "JAP",
  SOV: "SOV",
  ITA: "ITA",
  USA: "USA"
}
};

function setRelation(countryA, countryB, relation) {
  influenceData.relations[
    countryA + "_" + countryB
  ] = relation;

  influenceData.relations[
    countryB + "_" + countryA
  ] = relation;
}

function setSphere(country, leader) {
  influenceData.spheres[country] = leader;
}

function getRelationColor(relation) {
  const colors = {
    alliance: "#278c55",
    friendly: "#4d91c9",
    neutral: "#999999",
    hostile: "#c94b4b"
  };

  return colors[relation] || "#777777";
}

function getSphereColor(leader) {
  return influenceData.countries[leader]?.color || "#888888";
}

function setMapMode(mode) {
  if (mode !== "influence" && mode !== "diplomacy") {
    return;
  }

  influenceData.mode = mode;

  if (typeof renderInfluenceMap === "function") {
    renderInfluenceMap();
  }
}

console.log("勢力圏・外交関係システムを読み込みました");
