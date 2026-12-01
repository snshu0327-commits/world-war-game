// 領土・国境管理システム

const territoryData = {
  currentDate: "1936-01-01",

  countries: {
    GER: "ドイツ",
    ENG: "イギリス",
    FRA: "フランス",
    JAP: "日本",
    ITA: "イタリア",
    USA: "アメリカ",
    SOV: "ソ連"
  },

  changes: [
  {
    region: "JAP",
    owner: "JAP",
    date: "1936-01-01",
    reason: "初期領土"
  }
]
};

// 領土変更を記録する
function changeTerritory(region, newOwner, date, reason) {
  territoryData.changes.push({
    region: region,
    owner: newOwner,
    date: date,
    reason: reason
  });

  console.log(
    region + "の領有国が" +
    territoryData.countries[newOwner] +
    "に変更されました"
  );
}

// ゲーム内の日付を更新する
function updateTerritoryDate(date) {
  territoryData.currentDate = date;
}

// 指定した地域の現在の領有国を取得する
function getTerritoryOwner(region, initialOwner) {
  let owner = initialOwner;

  territoryData.changes.forEach(change => {
    if (
      change.region === region &&
      change.date <= territoryData.currentDate
    ) {
      owner = change.owner;
    }
  });

  return owner;
}

console.log("領土管理システムを読み込みました");