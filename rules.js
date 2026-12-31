// 이미지 편집 앱의 규칙 값. 값을 바꿀 때는 이 파일만 고친다.
const RULES = {
  // 올리고 저장할 수 있는 형식: 파일 종류와 화면에 보이는 이름
  formats: {
    "image/jpeg": "JPG",
    "image/png": "PNG",
    "image/webp": "WebP",
  },

  // 용량이 이 값(KB)을 넘으면 MB로 보여 준다
  maxKB: 1000,

  // 자주 쓰는 가로 크기(px) 버튼
  widths: [
    { width: 1000, name: "상품 썸네일" },
    { width: 800, name: "상세페이지" },
    { width: 1080, name: "인스타" },
  ],

  // 입력할 수 있는 가장 큰 가로 크기(px)
  maxWidth: 4096,

  // 용량 압축 품질(%) 막대의 가장 작은 값, 가장 큰 값, 처음 값
  quality: { min: 10, max: 100, start: 80 },

  // 품질을 낮춰도 용량이 줄지 않는 형식
  noQuality: ["image/png"],

  // 투명한 부분이 있을 수 있는 형식. JPG로 바꾸면 흰색 배경이 추가된다
  transparent: ["image/png", "image/webp"],

  // ZIP으로 모두 받을 때 파일 이름의 앞글자. 뒤에 처리한 날짜와 장수가 붙는다
  zipName: "이미지가공",

  // 이 사진 자르기: 가장 작은 틀의 가로와 세로(px), 비율 버튼. ratio는 가로 ÷ 세로이고 0이면 자유롭게 자른다
  crop: {
    min: 50,
    ratios: [
      { name: "자유롭게", ratio: 0 },
      { name: "1:1", ratio: 1 },
      { name: "4:5", ratio: 4 / 5 },
      { name: "16:9", ratio: 16 / 9 },
    ],
  },
};
