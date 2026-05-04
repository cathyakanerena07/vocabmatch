export interface Card {
  id: number;
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  level: number;
  nextReview?: number;
  sourceDeckId?: string;
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  colorClass: string;
  cards: Card[];
}

export const INITIAL_DECKS: Deck[] = [
  {
    id: 'deck-basic',
    title: 'My Deck',
    description: '日常の基本単語',
    colorClass: 'gradient-deck-blue',
    cards: [
      { id: 101, word: "Epiphany", pronunciation: "/ɪˈpɪfəni/", meaning: "突然のひらめき", example: "I had an epiphany.", level: 0 },
      { id: 102, word: "Serendipity", pronunciation: "/ˌserənˈdɪpəti/", meaning: "素敵な偶然", example: "It was pure serendipity.", level: 0 },
      { id: 103, word: "Resilience", pronunciation: "/rɪˈzɪliəns/", meaning: "回復力", example: "She showed resilience.", level: 0 },
      { id: 104, word: "Nostalgia", pronunciation: "/nɒˈstældʒə/", meaning: "懐かしさ", example: "Fills me with nostalgia.", level: 0 },
      { id: 105, word: "Eloquent", pronunciation: "/ˈeləkwənt/", meaning: "雄弁な", example: "An eloquent speech.", level: 0 },
      { id: 106, word: "Meticulous", pronunciation: "/məˈtɪkjələs/", meaning: "綿密な", example: "He is meticulous.", level: 0 },
      { id: 107, word: "Ambiguous", pronunciation: "/æmˈbɪɡjuəs/", meaning: "曖昧な", example: "The answer was ambiguous.", level: 0 },
      { id: 108, word: "Procrastinate", pronunciation: "/prəˈkræstɪneɪt/", meaning: "先延ばしにする", example: "Don't procrastinate.", level: 0 },
      { id: 109, word: "Inevitable", pronunciation: "/ɪˈnevɪtəbl/", meaning: "避けられない", example: "Change is inevitable.", level: 0 },
      { id: 110, word: "Compassion", pronunciation: "/kəmˈpæʃn/", meaning: "思いやり", example: "Treat with compassion.", level: 0 },
    ]
  },
  {
    id: 'deck-test',
    title: 'テスト勉強',
    description: 'テストに向けた重要語',
    colorClass: 'gradient-deck-purple',
    cards: [
      { id: 201, word: "Hypothesis", pronunciation: "/haɪˈpɒθəsɪs/", meaning: "仮説", example: "Test the hypothesis.", level: 0 },
      { id: 202, word: "Significant", pronunciation: "/sɪɡˈnɪfɪkənt/", meaning: "重要な", example: "Significant improvement.", level: 0 },
      { id: 203, word: "Analysis", pronunciation: "/əˈnæləsɪs/", meaning: "分析", example: "Data analysis.", level: 0 },
      { id: 204, word: "Evaluate", pronunciation: "/ɪˈvæljueɪt/", meaning: "評価する", example: "Evaluate the results.", level: 0 },
      { id: 205, word: "Conclusion", pronunciation: "/kənˈkluːʒn/", meaning: "結論", example: "Draw a conclusion.", level: 0 },
      { id: 206, word: "Evidence", pronunciation: "/ˈevɪdəns/", meaning: "証拠", example: "Scientific evidence.", level: 0 },
      { id: 207, word: "Variable", pronunciation: "/ˈveəriəbl/", meaning: "変数", example: "Independent variable.", level: 0 },
      { id: 208, word: "Theory", pronunciation: "/ˈθɪəri/", meaning: "理論", example: "In theory.", level: 0 },
      { id: 209, word: "Concept", pronunciation: "/ˈkɒnsept/", meaning: "概念", example: "Basic concept.", level: 0 },
      { id: 210, word: "Method", pronunciation: "/ˈmeθəd/", meaning: "方法", example: "New method.", level: 0 },
    ]
  },
  {
    id: 'deck-travel',
    title: '海外旅行',
    description: '空港・ホテル・移動',
    colorClass: 'gradient-deck-orange',
    cards: [
      { id: 301, word: "Itinerary", pronunciation: "/aɪˈtɪnərəri/", meaning: "旅程", example: "Check itinerary.", level: 0 },
      { id: 302, word: "Accommodation", pronunciation: "/əˌkɒməˈdeɪʃn/", meaning: "宿泊施設", example: "Book accommodation.", level: 0 },
      { id: 303, word: "Departure", pronunciation: "/dɪˈpɑːtʃə/", meaning: "出発", example: "Departure time.", level: 0 },
      { id: 304, word: "Souvenir", pronunciation: "/ˌsuːvəˈnɪə/", meaning: "お土産", example: "Buy a souvenir.", level: 0 },
      { id: 305, word: "Vacancy", pronunciation: "/ˈveɪkənsi/", meaning: "空室", example: "No vacancies.", level: 0 },
      { id: 306, word: "Baggage", pronunciation: "/ˈbæɡɪdʒ/", meaning: "手荷物", example: "Claim baggage.", level: 0 },
      { id: 307, word: "Destination", pronunciation: "/ˌdestɪˈneɪʃn/", meaning: "目的地", example: "Final destination.", level: 0 },
      { id: 308, word: "Aisle", pronunciation: "/aɪl/", meaning: "通路", example: "Aisle seat.", level: 0 },
      { id: 309, word: "Customs", pronunciation: "/ˈkʌstəmz/", meaning: "税関", example: "Clear customs.", level: 0 },
      { id: 310, word: "Sightseeing", pronunciation: "/ˈsaɪtsiːɪŋ/", meaning: "観光", example: "Go sightseeing.", level: 0 },
    ]
  },
  {
    id: 'deck-food',
    title: 'レストラン',
    description: '食事・メニュー',
    colorClass: 'gradient-deck-green',
    cards: [
      { id: 401, word: "Appetizer", pronunciation: "/ˈæpɪtaɪzə/", meaning: "前菜", example: "Order appetizers.", level: 0 },
      { id: 402, word: "Beverage", pronunciation: "/ˈbevərɪdʒ/", meaning: "飲み物", example: "Cold beverages.", level: 0 },
      { id: 403, word: "Ingredients", pronunciation: "/ɪnˈɡriːdiənts/", meaning: "材料", example: "Fresh ingredients.", level: 0 },
      { id: 404, word: "Authentic", pronunciation: "/ɔːˈθentɪk/", meaning: "本場の", example: "Authentic taste.", level: 0 },
      { id: 405, word: "Exquisite", pronunciation: "/ɪkˈskwɪzɪt/", meaning: "絶品の", example: "Exquisite flavor.", level: 0 },
      { id: 406, word: "Reservation", pronunciation: "/ˌrezəˈveɪʃn/", meaning: "予約", example: "Make a reservation.", level: 0 },
      { id: 407, word: "Recommendation", pronunciation: "/ˌrekəmenˈdeɪʃn/", meaning: "おすすめ", example: "Chef's recommendation.", level: 0 },
      { id: 408, word: "Vegetarian", pronunciation: "/ˌvedʒəˈteəriən/", meaning: "菜食主義者", example: "Vegetarian menu.", level: 0 },
      { id: 409, word: "Bill", pronunciation: "/bɪl/", meaning: "お会計", example: "Check the bill.", level: 0 },
      { id: 410, word: "Cuisine", pronunciation: "/kwɪˈziːn/", meaning: "料理", example: "French cuisine.", level: 0 },
    ]
  }
];

// Spaced repetition algorithm
export const calculateNextReview = (currentLevel: number, isCorrect: boolean) => {
  const now = Date.now();
  const ONE_DAY = 24 * 60 * 60 * 1000;
  
  if (!isCorrect) {
    return { level: 0, nextReview: now };
  }
  
  const newLevel = currentLevel + 1;
  let interval = 0;
  
  switch (newLevel) {
    case 1: interval = ONE_DAY; break;
    case 2: interval = 3 * ONE_DAY; break;
    case 3: interval = 7 * ONE_DAY; break;
    case 4: interval = 14 * ONE_DAY; break;
    case 5: interval = 30 * ONE_DAY; break;
    default: interval = 60 * ONE_DAY; break;
  }
  
  return { level: newLevel, nextReview: now + interval };
};
