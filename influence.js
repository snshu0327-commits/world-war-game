
const influenceData = {
  mode: "influence",

  countries: {
    GER: {
      name: "ドイツ",
      color: "#777777"
    },
    ENG: {
      name: "イギリス",
      color: "#c94b4b"
    },
    FRA: {
      name: "フランス",
      color: "#477ac7"
    },
    JAP: {
      name: "日本",
      color: "#d85b75"
    },
    SOV: {
      name: "ソ連",
      color: "#c94747"
    },
    ITA: {
      name: "イタリア",
      color: "#55a477"
    },
    USA: {
      name: "アメリカ",
      color: "#4779a8"
    }
  },

  relations: {},

  spheres: {}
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
