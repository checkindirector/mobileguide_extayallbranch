# EXTAY 전체 지점 랜딩페이지

동대문 공용 공간을 큰 사진으로 소개하고, 아래 지점을 같은 크기의 사진 2열로 배치한 모바일 퍼스트 정적 페이지입니다. 별도 설치나 빌드가 필요 없습니다.

## 콘텐츠

- 익스테이 섹션에는 운영 중인 7개 공간과 오픈 예정인 불광점·신당점을 표시하며, 다른 브랜드 5개 공간은 별도 컬렉션으로 구분합니다. 연남과 해방촌은 같은 줄의 왼쪽과 오른쪽에 표시합니다.
- 첫 화면의 ‘전체 지점 보기’와 목록 위 도시 링크는 해당 섹션으로 이동합니다. 서울 지도에는 한강과 다섯 동네를, 부산 지도에는 전포와 길잡이 지점인 부산역·해운대를 표시합니다.
- ‘또 다른 머무름’은 같은 서울 지도를 사용하며 을지로·종로5가, 제기, 삼성을 표시합니다.
- ‘예약하기’는 예약처 선택창을 엽니다. ‘홈페이지 바로가기’는 지점 전용 홈페이지 또는 공간로드의 해당 숙소 소개 페이지로 이동합니다.
- 전포와 청량리는 운영 중이며, 불광은 2026년 12월, 신당은 2027년 3월 오픈 예정으로 표시합니다. 전포에는 공식 가이드의 객실 사진과 에어비앤비 링크를 사용합니다.
- 설명은 제공된 안내와 공개 사진에서 확인할 수 있는 공간 특징을 요약했습니다. 요금, 객실 수, 운영 상태 등 미확인 정보는 추가하지 않았습니다.
- 기존 사진은 사용자 프로젝트 자료·공식 가이드·사용자 제공 아고다 페이지, 추가 사진은 https://spaceroad.co.kr/project 의 해당 프로젝트 대표 이미지입니다.
- 상단·하단과 숙소 사진이 없는 카드에는 공식 EXTAY 로고를 사용합니다. 브라우저 탭 아이콘은 로고의 첫 글자로 만들었습니다. 공유 이미지는 크림베이지 바탕에 같은 로고와 ‘익스테이 지점 안내’를 넣은 1200 × 630 PNG이며, assets/extay-share-magazine.png를 OG/Twitter에 연결합니다.
- Apple SD Gothic Neo를 우선 사용하며, 설치되지 않은 기기에는 자체 호스팅한 Pretendard Variable 1.3.9를 표시합니다. 원본과 SIL OFL은 https://github.com/orioncactus/pretendard 에서 가져왔으며 라이선스는 assets/fonts/LICENSE.txt에 보관합니다.

## 관리

branches.js의 배열 순서대로 표시됩니다. id, name, region, description, image, imageAlt를 입력합니다. featureImage와 featureImageAlt는 목록 위에 소개하는 지점의 대표 사진에 사용합니다.

도시별 목록과 바로가기는 region의 도시명에서 생성합니다. 두 도시의 외곽선은 [2025년 4월 통계청 SGIS 기반 행정 경계](https://github.com/SHINSUNGH/admdongkor_geojson/tree/master/ver20250401)를, 한강은 [OpenStreetMap 수계](https://waterwaymap.org/river/%ED%95%9C%EA%B0%95%20000285482957/)를 사용합니다. 부산역과 해운대 기준점은 [부산시티투어 정류장 데이터](https://www.data.go.kr/data/15160397/fileData.do), [해운대해수욕장 위치 데이터](https://www.data.go.kr/data/15139229/standard.do)를 참고했습니다. 지도 이미지는 assets의 map-seoul-neighborhoods.png와 map-busan-neighborhoods.png에 있습니다. 서울 지도 위 점과 연결선은 index.html, 지명 위치는 styles.css에 정의되어 있습니다.

구·군 경계는 같은 통계청 SGIS 자료의 시군구 코드로 합쳐 만든 투명 PNG(map-seoul-districts.png와 map-busan-districts.png)를 기존 지도에 겹쳐 표시합니다.

예약 링크는 bookingLinks: [{provider: "booking", url: "https://..."}] 형식으로 추가합니다. provider는 booking, agoda, trip, airbnb를 지원합니다. 날짜·인원·검색 세션이 없는 해당 숙소의 상세 주소를 사용합니다. 예약 링크를 확인하지 못한 운영 지점에는 ‘예약 링크 준비 중’을 표시합니다. 홈페이지 주소는 branchUrl에 입력하며, 전용 홈페이지가 없는 지점은 sourceUrl의 해당 숙소 공식 소개 페이지로 연결합니다. 날짜별 객실 재고 및 요금은 예약 사이트에서 확인합니다.

## 예약 링크 확인 기록 (2026-12-01)

10개 숙소에 22개 예약 링크를 연결했습니다. 각 원본 주소는 branches.js에 기록되어 있습니다. 부킹닷컴은 동일 숙소의 한국어 경로를 사용합니다.

| 숙소 | 확인된 예약처 | 숙소 식별 근거 |
| --- | --- | --- |
| 익스테이 맨션 해방촌 | 에어비앤비 | 사용자 제공 숙소 ID 1560509983672541545, 날짜·검색 매개변수 제거 |
| 익스테이 맨션 충무로 | 부킹닷컴, 아고다, 트립닷컴 | EXTAY Chungmuro, 퇴계로 238 / 충무로5가 77-2, 라운지·계단 사진 |
| 익스테이 동대문 | 부킹닷컴, 아고다, 트립닷컴 | EXTAY Dongdaemun, 종로 294 4층, 사용자 제공 아고다 |
| 익스테이 어나더하우스 | 부킹닷컴, 트립닷컴 | Another House, 종로 294 5층, 여성 전용 숙소 |
| 익스테이 맨션 연남 | 부킹닷컴, 아고다, 트립닷컴 | 성미산로23길 20, EXTAY Mansion Yeonnam 소개, 3BR·2Bath |
| 익스테이 전포 | 에어비앤비 | 익스테이 전포 공식 가이드에 표시된 예약 주소 |
| 스테이멜로우 제기 | 부킹닷컴, 트립닷컴 | Stay Mellow Dongdaemun, 왕산로 88 6층 |
| 니어블루 삼성 | 부킹닷컴, 트립닷컴 | Near Blue, 삼성로92길 28 6–7층 |
| 스테이네모 을지로 | 부킹닷컴, 트립닷컴 | STAY NEMO Seoul Myeongdong, 을지로3가 291-37 3층 |
| 스테이사이 종로5가 | 부킹닷컴, 아고다, 트립닷컴 | Stay Sai, 종로31길 12-5 |

해방촌은 사용자가 제공한 에어비앤비 숙소 링크를 연결했습니다. 스테이나루 제기는 정확한 예약 페이지를 특정하지 못했습니다. 사용자 지시에 따라 확인된 링크만 배포하며, 스테이나루에는 임의의 검색 결과나 타지역 동명 숙소를 연결하지 않습니다. 어나더하우스는 아고다 목록에서 이름이 검색되지만 직접 상세 주소를 확보하지 못해 추가하지 않았습니다.

청량리는 운영 중이며 [청량리점 공식 가이드](https://extaycheongnyangni-guide.vercel.app/)를 지점 홈페이지로 연결합니다.

group: collection은 ‘또 다른 머무름’에 표시됩니다. status: coming-soon은 익스테이 카드 목록에 COMING SOON과 openingLabel을 표시합니다. openingMonth는 YYYY-MM 형식이며 예약 링크는 표시하지 않습니다. visible: false는 숨김 처리합니다. 실제 확인된 공간만 추가하세요.

## 배포

Vercel checkin-director/mobileguide-extayallbranch의 GitHub main 연동으로 정적 배포합니다.

- 저장소: https://github.com/checkindirector/mobileguide_extayallbranch
- 공개 페이지: https://extayallbranch-guide.vercel.app/
- 레이아웃 참고: https://litt.ly/loop.seoul
