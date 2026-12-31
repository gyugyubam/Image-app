# 이미지 편집

상품 이미지와 광고 배너의 크기, 용량, 형식을 한 번에 바꾸는 웹 앱이에요. 설치 없이 브라우저에서 바로 열려요.

올린 이미지는 내 컴퓨터의 브라우저 안에서만 처리하고, 서버로 보내지 않아요.

## 할 수 있는 것

- **여러 장 올리기:** 버튼으로 고르거나 끌어다 놓아요. JPG, PNG, WebP를 쓸 수 있어요.
- **사진 자르기:** 고른 사진을 자유롭게 자르거나 1:1, 4:5, 16:9 비율로 잘라요. 가로와 세로를 숫자로 적을 수도 있어요.
- **크기 바꾸기:** 가로 크기를 정하면 세로는 비율대로 맞춰요. 원본보다 크게 늘리지는 않아요.
- **용량 줄이기:** 품질을 10%부터 100%까지 조절해요.
- **형식 바꾸기:** JPG, PNG, WebP로 바꿔요.
- **한꺼번에 적용하기:** 올린 이미지 모두에 같은 설정을 적용하고, 줄어든 용량을 보여 줘요.
- **미리보기:** 원본과 결과를 나란히 비교해요.
- **내려받기:** 한 장씩 받거나 ZIP 파일 하나로 모두 받아요.

## 여는 방법

1. 이 페이지 위쪽의 **Code** 버튼을 누르고 **Download ZIP**을 골라요.
2. 받은 ZIP 파일의 압축을 풀어요.
3. 폴더 안의 `index.html`을 더블클릭해요.

`index.html`만 따로 옮기면 작동하지 않아요. `rules.js`와 `lib` 폴더를 함께 두세요.

Chrome과 Edge(Windows)에서 확인했어요.

## 알아둘 점

- PNG는 품질을 조절할 수 없어요. 크기를 줄이거나 WebP로 바꾸면 용량을 줄일 수 있어요.
- 투명한 PNG나 WebP를 JPG로 바꾸면 투명한 부분이 흰색으로 채워져요.
- 자주 쓰는 가로 크기, 품질 범위, 자르기 비율은 `rules.js`에서 바꿀 수 있어요.

## 사용한 오픈소스

| 이름 | 버전 | 하는 일 | 라이선스 | GitHub |
|---|---|---|---|---|
| Compressor.js | 1.4.0 | 크기, 용량, 형식 바꾸기 | MIT | https://github.com/fengyuanchen/compressorjs |
| JSZip | 3.10.2 | ZIP 파일 만들기 | MIT (MIT와 GPLv3 중 MIT 선택) | https://github.com/Stuk/jszip |

두 라이브러리 안에 함께 들어 있는 오픈소스예요.

| 이름 | 들어 있는 곳 | 라이선스 | GitHub |
|---|---|---|---|
| JavaScript Canvas to Blob | Compressor.js | MIT | https://github.com/blueimp/JavaScript-Canvas-to-Blob |
| is-blob | Compressor.js | MIT | https://github.com/sindresorhus/is-blob |
| pako | JSZip | MIT, Zlib | https://github.com/nodeca/pako |
| lie | JSZip | MIT | https://github.com/calvinmetcalf/lie |
| immediate | JSZip | MIT | https://github.com/calvinmetcalf/immediate |
| setImmediate | JSZip | MIT | https://github.com/YuzuJS/setImmediate |

저작권과 라이선스 전문은 `lib` 폴더에 있어요.
