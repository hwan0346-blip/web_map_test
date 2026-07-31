const places = [
  {
    name: "공주대학교",
    category: "교육 · 대학",
    emoji: "🎓",
    description: "나의 alma mater, 배움과 추억이 쌓인 곳",
    address: "충청남도 공주시 공주대학로 56",
    lat: 36.4702,
    lng: 127.1410,
  },
  {
    name: "공산성",
    category: "역사 · 관광",
    emoji: "🏯",
    description: "백제의 숨결이 살아 숨 쉬는 유네스코 세계유산",
    address: "충청남도 공주시 산성동 2번지",
    lat: 36.4633,
    lng: 127.1269,
  },
  {
    name: "제민천",
    category: "자연 · 산책",
    emoji: "🌊",
    description: "도심을 가로지르는 생태하천, 산책하기 좋은 곳",
    address: "충청남도 공주시 무령로 201",
    lat: 36.4567,
    lng: 127.1224,
  },
  {
    name: "매향",
    category: "맛집 · 음식",
    emoji: "🍜",
    description: "맷돌로 갈은 메밀 막국수와 냉면의 명소",
    address: "충청남도 공주시 백미고을길 18",
    lat: 36.4661,
    lng: 127.1229,
  },
  {
    name: "시장정육식당",
    category: "맛집 · 음식",
    emoji: "🥩",
    description: "알밤이 들어간 육회비빔밥이 일품인 한우 전문점",
    address: "충청남도 공주시 백미고을길 10-5",
    lat: 36.4658,
    lng: 127.1227,
  },
  {
    name: "신관짬뽕",
    category: "맛집 · 음식",
    emoji: "🍲",
    description: "공주 5대 짬뽕 중 하나, 깊고 진한 고기짬뽕",
    address: "충청남도 공주시 전막2길 32-7",
    lat: 36.4712,
    lng: 127.1291,
  },
];

const map = L.map("map", {
  scrollWheelZoom: true,
}).setView([36.465, 127.128], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 19,
}).addTo(map);

const markers = [];

function createEmojiIcon(emoji) {
  return L.divIcon({
    className: "emoji-marker",
    html: `<span>${emoji}</span>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
}

function buildPopupContent(place) {
  return `
    <div class="popup-content">
      <div class="popup-header">
        <span class="emoji">${place.emoji}</span>
        <h3>${place.name}</h3>
      </div>
      <span class="popup-category">${place.category}</span>
      <p class="popup-desc">${place.description}</p>
      <p class="popup-address">${place.address}</p>
    </div>
  `;
}

places.forEach((place) => {
  const marker = L.marker([place.lat, place.lng], {
    icon: createEmojiIcon(place.emoji),
  })
    .addTo(map)
    .bindPopup(buildPopupContent(place), {
      maxWidth: 280,
      minWidth: 220,
    });

  markers.push({ place, marker });
});

const placeList = document.getElementById("place-list");

markers.forEach(({ place, marker }) => {
  const li = document.createElement("li");
  li.innerHTML = `
    <span class="emoji">${place.emoji}</span>
    <span class="info">
      <span class="name">${place.name}</span>
      <span class="category">${place.category}</span>
    </span>
  `;

  li.addEventListener("click", () => {
    map.setView([place.lat, place.lng], 16, { animate: true });
    marker.openPopup();
  });

  placeList.appendChild(li);
});

const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
map.fitBounds(bounds, { padding: [40, 40] });
