export const projects = [
  {
    title: "Plan.B Empty State",
    description: "일정이 없는 상황에서도 사용자가 다음 행동을 바로 이해할 수 있도록 CTA와 보조 안내 카드를 배치했습니다.",
    role: "Empty State UX",
    image: "/images/planb/home-empty.png",
    imageAlt: "Plan.B 홈 진행 중 일정 없음 화면",
    stack: ["Empty State", "CTA", "Guide Card"],
    points: ["빈 화면에서 다음 행동 안내", "주요 CTA 강조", "보조 안내 카드 구성"],
  },
  {
    title: "Place Search Flow",
    description: "검색 전, 검색 결과, 즐겨찾기, 리뷰 상세보기까지 장소 탐색 과정의 주요 상태를 나누어 설계했습니다.",
    role: "Search UX",
    image: "/images/planb/search-result.png",
    imageAlt: "Plan.B 장소 검색 결과 화면",
    stack: ["Search UI", "Map UI", "State UI"],
    points: ["검색 전후 상태 구분", "검색 결과 카드 구성", "즐겨찾기 탭 상태 설계", "리뷰 상세보기 흐름 고려"],
  },
  {
    title: "Date Picker",
    description: "출발일과 도착일 선택 과정을 명확히 보여주고, 적용 버튼으로 행동을 마무리하게 했습니다.",
    role: "Interaction UI",
    image: "/images/planb/date-picker.png",
    imageAlt: "Plan.B 여행 날짜 선택 화면",
    stack: ["Calendar UI", "Range Selection", "CTA"],
    points: ["날짜 범위 선택", "선택 상태 시각화", "적용 버튼 흐름 설계"],
  },
];
