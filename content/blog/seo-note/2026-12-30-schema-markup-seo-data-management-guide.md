---
title: "스키마 마크업은 SEO에 효과가 있을까? 추가할 데이터와 관리 방법"
description: "마이크로데이터와 스키마 마크업의 SEO 효과, 추가할 데이터와 관리 방법을 정리합니다. 기존 콘텐츠 정비와 리뷰 스키마 점검의 익명 사례도 함께 설명합니다."
summary: "구조화 데이터의 역할과 관리 방법을 설명하고, 실제 운영에서 활성 콘텐츠부터 점검한 과정과 오류 확인·수정 반영·재검증을 구분하는 기준을 정리합니다."
slug: "schema-markup-seo-data-management-guide"
url: "/blog/schema-markup-seo-data-management-guide/"
date: "2026-12-30T09:00:00+09:00"
lastmod: "2026-12-30T09:00:00+09:00"
draft: false
type: "blog"
disableAnchoredHeadings: true
schemaVisuals: true
categories: ["seo-note"]
tags: ["구조화 데이터", "스키마 마크업", "Microdata", "JSON-LD", "기술 SEO", "Search Console"]
cover:
  image: "/images/seo-notes/schema-markup-seo-data-management-guide.svg"
  alt: "콘텐츠의 정보를 Schema.org 어휘와 Microdata·JSON-LD 형식으로 표현하는 구조화 데이터 개념도"
  relative: false
---

상품 상세 페이지에 가격과 재고를 표시하고, 블로그에 작성자와 발행일을 적었습니다. 그런데 검색엔진도 이 정보를 사람이 읽는 것처럼 구분할 수 있을까요? 페이지의 내용을 분석해 의미를 파악할 수 있지만, 어떤 숫자가 가격이고 어떤 이름이 작성자인지 명확하게 전달하는 방법도 있습니다. 바로 **스키마 마크업을 이용한 구조화 데이터**입니다.

스키마 마크업은 검색엔진이 콘텐츠를 이해하도록 돕고, 지원되는 검색 기능에 활용될 수 있습니다. 다만 정상 적용과 실제 검색 노출, 유입 증가는 각각 확인해야 합니다. 이 글에서는 Google 검색을 기준으로 기대할 수 있는 효과와 추가할 데이터, 운영 중 관리 방법을 정리합니다. 콘텐츠 전체의 점검 항목은 [SEO 기본 체크리스트](/blog/seo-basic-checklist/)와 함께 확인할 수 있습니다.

## 1. 마이크로데이터와 스키마 마크업은 무엇이 다를까?

‘마이크로데이터에 스키마 데이터를 넣는다’는 표현은 HTML에 정보의 의미를 표시한다는 뜻으로 이해할 수 있습니다. 정확하게는 구조화 데이터, Schema.org, 작성 형식의 관계를 먼저 구분하면 좋습니다.

구조화 데이터는 페이지의 정보를 정해진 구조로 표현한 데이터입니다. Schema.org는 여기에 사용할 유형과 속성의 어휘를 정의합니다. 상품은 `Product`, 조직은 `Organization`, 블로그 글은 `BlogPosting`으로 설명할 수 있습니다. 이러한 어휘를 이용해 페이지에 마크업하는 작업을 흔히 스키마 마크업이라고 부릅니다.

마이크로데이터(Microdata)는 이를 HTML 태그의 속성으로 작성하는 형식입니다. `itemscope`로 대상의 범위를 정하고, `itemtype`으로 유형을, `itemprop`으로 개별 속성을 표시합니다. 개념과 문법은 [Schema.org의 마이크로데이터 시작 가이드](https://schema.org/docs/gs.html)에서 확인할 수 있습니다.

{{< schema-visual kind="concepts" >}}

같은 정보를 JSON-LD나 RDFa로 작성할 수도 있습니다. Google은 세 형식을 지원하며, 사이트 환경이 허용한다면 유지관리가 쉬운 JSON-LD를 권장합니다. 유효하게 구현했다면 형식 자체보다 내용의 정확성과 관리 가능성이 중요합니다. [Google의 구조화 데이터 형식 안내](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)를 기준으로 환경에 맞게 선택합니다.

<table class="article-table table-stack">
  <caption>Microdata·JSON-LD·RDFa의 구현과 관리 방식</caption>
  <thead><tr><th scope="col">형식</th><th scope="col">작성 위치와 방식</th><th scope="col">관리할 때 확인할 점</th></tr></thead>
  <tbody>
    <tr><th scope="row" data-label="형식">Microdata</th><td data-label="작성 위치와 방식">본문 HTML 태그에 itemscope·itemtype·itemprop 추가</td><td data-label="관리할 때 확인할 점">HTML 구조를 수정할 때 속성의 범위와 중첩도 유지되는가?</td></tr>
    <tr><th scope="row" data-label="형식">JSON-LD</th><td data-label="작성 위치와 방식">별도 application/ld+json 스크립트에 데이터 작성</td><td data-label="관리할 때 확인할 점">본문과 같은 원본 데이터를 참조하고 함께 갱신되는가?</td></tr>
    <tr><th scope="row" data-label="형식">RDFa</th><td data-label="작성 위치와 방식">HTML 속성으로 대상과 속성의 의미 표현</td><td data-label="관리할 때 확인할 점">기존 템플릿의 어휘·속성 관계를 일관되게 유지하는가?</td></tr>
  </tbody>
</table>

## 2. 스키마 마크업은 SEO에 어떤 효과가 있을까?

먼저 기대할 수 있는 효과는 **페이지에 있는 정보의 의미와 관계를 명확하게 전달하는 것**입니다. 상품과 판매 조건, 글과 작성자, 지점과 영업시간을 연결할 수 있습니다. Google은 구조화 데이터를 페이지 내용을 이해하고 사람·기업 등 대상에 관한 정보를 수집하는 데 활용한다고 설명합니다. [Google의 구조화 데이터 소개](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)에서 활용 방식을 확인할 수 있습니다.

지원되는 유형과 정책을 충족하면 리치 결과에 노출될 자격도 갖출 수 있습니다. 리치 결과는 일반적인 텍스트 결과에 상품 가격·재고·평점 등 추가 정보가 표시되는 검색 결과를 말합니다. 예를 들어 상품 정보를 적용하면 사용자가 클릭 전에 판매 조건을 판단하는 데 도움이 될 수 있습니다. 어떤 정보가 활용되는지는 [Google의 상품 구조화 데이터 안내](https://developers.google.com/search/docs/appearance/structured-data/product)를 참고합니다.

다만 구조화 데이터를 넣었다는 사실만으로 순위가 높아지거나 클릭이 늘었다고 설명할 수는 없습니다. Google은 검증을 통과한 마크업이라도 리치 결과 표시를 보장하지 않습니다. 검색어와 검색 환경, 콘텐츠·정책 요건에 따라 표시 여부가 달라집니다. 적용 성공과 노출, 성과를 나누어 보는 이유입니다. [Google의 구조화 데이터 일반 가이드라인](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)도 같은 점을 명시합니다.

{{< schema-visual kind="outcomes" >}}

## 3. 페이지별로 어떤 데이터를 추가할 수 있을까?

추가할 수 있는 속성을 모두 채우기보다 페이지의 주된 내용을 가장 잘 설명하는 유형부터 선택합니다. 블로그라면 글 정보, 쇼핑몰이라면 상품과 판매 조건, 매장 사이트라면 지점 정보를 먼저 정리할 수 있습니다.

아래 표의 데이터는 대표적인 검토 항목이며, 유형별 필수·권장 속성을 모두 나열한 목록은 아닙니다. Schema.org에 정의된 어휘와 Google 검색 기능에서 사용하는 범위도 다릅니다. 실제 적용 전에는 [Google의 지원 구조화 데이터 목록](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)과 연결된 유형별 문서를 확인합니다.

<table class="article-table table-stack table-action">
  <caption>페이지 유형별로 검토할 스키마와 대표 데이터</caption>
  <thead><tr><th scope="col">대상 페이지</th><th scope="col">검토할 유형</th><th scope="col">대표 데이터와 확인할 점</th></tr></thead>
  <tbody>
    <tr><th scope="row" data-label="대상 페이지">블로그·가이드·뉴스</th><td data-label="검토할 유형">BlogPosting · Article · NewsArticle</td><td data-label="대표 데이터와 확인할 점">제목, 이미지, 작성자, 발행일, 수정일. 글의 성격에 맞는 유형과 실제 수정 이력을 사용</td></tr>
    <tr><th scope="row" data-label="대상 페이지">상품 상세</th><td data-label="검토할 유형">Product · Offer</td><td data-label="대표 데이터와 확인할 점">상품명, 이미지, 브랜드, 식별자, 가격, 통화, 재고. 해당 상품·옵션의 판매 조건과 대조</td></tr>
    <tr><th scope="row" data-label="대상 페이지">기업·브랜드 소개</th><td data-label="검토할 유형">Organization</td><td data-label="대표 데이터와 확인할 점">조직명, URL, 로고, 연락처, 공식 프로필. 같은 조직을 가리키는 정보인지 확인</td></tr>
    <tr><th scope="row" data-label="대상 페이지">매장·지점 안내</th><td data-label="검토할 유형">LocalBusiness 및 적합한 하위 유형</td><td data-label="대표 데이터와 확인할 점">지점명, 주소, 전화, 위치, 영업시간. 본사와 지점 정보 및 휴무일을 구분</td></tr>
    <tr><th scope="row" data-label="대상 페이지">사이트 탐색 경로</th><td data-label="검토할 유형">BreadcrumbList</td><td data-label="대표 데이터와 확인할 점">각 단계의 이름, URL, 순서. 사용자가 페이지를 탐색하는 계층을 설명</td></tr>
    <tr><th scope="row" data-label="대상 페이지">동영상·행사·레시피 상세</th><td data-label="검토할 유형">VideoObject · Event · Recipe</td><td data-label="대표 데이터와 확인할 점">영상의 썸네일·업로드일, 행사의 일정·장소, 레시피의 재료·과정 등 실제 콘텐츠에 맞게 선택</td></tr>
  </tbody>
</table>

블로그에서는 작성자 이름과 프로필 URL을 연결하고, 발행일과 수정일을 구분합니다. 수정일은 매일 자동으로 오늘 날짜를 넣기보다 실제 콘텐츠 변경을 반영하도록 관리합니다. 제목·이미지·작성자 등의 속성은 [Google의 Article 가이드](https://developers.google.com/search/docs/appearance/structured-data/article)에서 확인할 수 있습니다.

쇼핑몰에서는 가격과 재고를 우선 점검합니다. 화면에는 할인가가 표시되는데 마크업에는 정상가가 남아 있거나, 품절된 옵션이 구매 가능한 것으로 전달되지 않아야 합니다. 상품 목록 페이지 전체를 개별 상품 하나처럼 설명하는 방식도 피합니다. 상품 스니펫은 특정 상품 또는 같은 상품의 변형을 다루는 페이지에 적용하는 것이 원칙입니다. [Google의 상품 스니펫 가이드](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)를 기준으로 대상 URL을 정합니다.

기업 정보와 매장 정보도 구분해야 합니다. 조직의 공식 URL과 로고를 정리한 뒤, 지점별 페이지에서는 각 지점의 주소와 영업시간을 설명합니다. [Google의 Organization 가이드](https://developers.google.com/search/docs/appearance/structured-data/organization)와 [LocalBusiness 가이드](https://developers.google.com/search/docs/appearance/structured-data/local-business)를 함께 참고할 수 있습니다.

### FAQ와 리뷰는 별도의 조건을 확인한다

**FAQ 콘텐츠를 작성하는 일과 FAQ 리치 결과를 얻는 일은 구분해야 합니다.** Google FAQ 리치 결과는 2026년 5월 7일부터 표시되지 않습니다. FAQPage가 Schema.org 어휘로 존재하더라도 Google 검색 결과 확장을 목적으로 도입하는 근거가 되지는 않습니다. 변경 내용은 [Google의 공식 업데이트 내역](https://developers.google.com/search/updates)에서 확인할 수 있습니다.

리뷰와 평점도 실제 데이터와 유형별 정책을 확인한 뒤 사용합니다. 임의로 별점을 만들거나 다른 사이트의 평점을 그대로 집계해서 넣지 않습니다. 특히 자사 LocalBusiness·Organization에 대한 자체 관리 리뷰는 Google의 별점 리치 결과 대상이 아닙니다. 리뷰 위젯을 외부에서 가져왔다는 이유만으로 이 제한이 없어지지는 않습니다. [Google의 리뷰 스니펫 가이드](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)를 기준으로 판단합니다.

## 4. Microdata와 JSON-LD로 작성하면 어떻게 다를까?

아래는 가상의 조직명을 표현한 최소 예시입니다. 형식의 차이를 설명하기 위한 코드이며, 특정 검색 기능의 모든 요건을 충족하는 완성본은 아닙니다.

Microdata는 화면에 표시할 이름을 감싼 HTML에 속성을 붙입니다.

```html
<div itemscope itemtype="https://schema.org/Organization">
  <span itemprop="name">예시 스튜디오</span>
</div>
```

JSON-LD는 같은 의미를 별도의 스크립트에 작성합니다. `@context`는 사용할 어휘의 기준을, `@type`은 대상의 유형을 나타냅니다. 스크립트를 추가해도 화면의 조직명이 저절로 바뀌지는 않으므로, 본문과 같은 원본에서 값을 가져오는 것이 좋습니다.

```html
<p>예시 스튜디오</p>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "예시 스튜디오"
}
</script>
```

두 예시는 같은 정보를 다른 형식으로 표현합니다. 기존 Microdata가 정확하게 작동한다면 JSON-LD로 바꾸는 것보다 누락된 속성과 갱신 오류를 먼저 확인할 수 있습니다. 전환한다면 기존 마크업과 새 마크업이 같은 대상을 서로 다른 값으로 설명하지 않는지도 점검합니다.

## 5. 스키마 데이터는 어떻게 관리하면 좋을까?

### 원본 데이터와 생성 위치를 먼저 정한다

페이지마다 코드를 복사해 넣으면 본문만 수정하고 마크업은 놓치기 쉽습니다. 가능하다면 CMS·상품·지점 관리 시스템의 원본 데이터를 화면과 구조화 데이터가 함께 참조하도록 구성합니다. 제목을 변경하면 `headline`도 바뀌고, 품절 처리 시 화면과 재고 속성이 함께 갱신되는 방식입니다.

{{< schema-visual kind="management" >}}

자동 생성만으로 관리가 끝나지는 않습니다. 캐시나 배포 시점 차이로 과거 값이 남을 수 있으므로 실제 출력까지 확인해야 합니다. 테마, SEO 플러그인, 별도 개발 코드가 같은 정보를 각각 생성하는지도 파악합니다. 여러 항목이 있다는 사실보다 같은 상품·조직의 이름이나 가격이 서로 충돌하는지가 중요합니다.

### 담당자와 갱신 시점을 기록한다

관리표에는 대상 템플릿, 스키마 유형, 원본 시스템, 생성 위치, 담당자, 변경일, 대표 검증 URL과 결과를 남깁니다. 아래는 업무 분담을 정할 때 사용할 수 있는 예시입니다.

<table class="article-table table-stack table-action">
  <caption>구조화 데이터 운영을 위한 관리 기준 예시</caption>
  <thead><tr><th scope="col">관리 대상</th><th scope="col">원본·담당</th><th scope="col">갱신 시점과 검증 항목</th></tr></thead>
  <tbody>
    <tr><th scope="row" data-label="관리 대상">글 정보</th><td data-label="원본·담당">CMS / 콘텐츠 담당</td><td data-label="갱신 시점과 검증 항목">제목·작성자·본문 수정 시 갱신. 발행일·수정일·이미지·작성자 대조</td></tr>
    <tr><th scope="row" data-label="관리 대상">가격·재고</th><td data-label="원본·담당">상품 시스템 / 이커머스 운영</td><td data-label="갱신 시점과 검증 항목">판매 조건 변경 시 갱신. 할인·품절·옵션별 대표 URL 확인</td></tr>
    <tr><th scope="row" data-label="관리 대상">주소·영업시간</th><td data-label="원본·담당">지점 시스템 / 매장 운영</td><td data-label="갱신 시점과 검증 항목">이전·휴무·영업시간 변경 시 갱신. 지점별 값과 예외 일정 확인</td></tr>
    <tr><th scope="row" data-label="관리 대상">마크업 생성 로직</th><td data-label="원본·담당">템플릿·플러그인 / 개발 담당</td><td data-label="갱신 시점과 검증 항목">배포·플러그인 변경 후 확인. 누락·충돌·빈 값·캐시 점검</td></tr>
  </tbody>
</table>

### 실무 사례: 활성 콘텐츠부터 정비 범위를 정했다

제가 참여한 콘텐츠 운영 프로젝트에서는 과거에 발행한 활성 페이지의 스키마 구조가 당시 운영 기준과 일부 맞지 않는 구간을 확인했습니다. 전체 페이지에 같은 코드를 다시 넣기보다 활성 페이지를 대상으로 유형, 필수 속성, 콘텐츠 목적의 정합성을 먼저 살폈습니다. 업체명과 원본 URL은 공개하지 않습니다.

당시에는 주요 페이지를 먼저 정비하고 유사 템플릿으로 확장하는 순서를 잡았습니다. 제 판단 기준은 **코드가 들어 있는가와 함께 그 코드가 지금 페이지의 역할을 설명하는가**였습니다. 다른 사이트의 문법상 유효한 코드를 가져와도 해당 페이지의 정보와 맞는지는 별도로 확인해야 합니다.

<table class="article-table table-stack table-action">
  <caption>기존 콘텐츠 스키마 정비에서 확인한 항목</caption>
  <thead><tr><th scope="col">확인 범위</th><th scope="col">점검 내용</th><th scope="col">후속 판단</th></tr></thead>
  <tbody>
    <tr><th scope="row" data-label="확인 범위">활성 콘텐츠</th><td data-label="점검 내용">기존 구조와 당시 운영 기준의 정합성</td><td data-label="후속 판단">우선 정비 대상을 분류</td></tr>
    <tr><th scope="row" data-label="확인 범위">페이지별 유형·속성</th><td data-label="점검 내용">스키마 유형·필수 속성과 콘텐츠 목적의 관계</td><td data-label="후속 판단">주요 페이지를 먼저 정비하는 순서 설정</td></tr>
    <tr><th scope="row" data-label="확인 범위">유사 템플릿</th><td data-label="점검 내용">주요 페이지 이후 적용 범위를 넓힐 대상</td><td data-label="후속 판단">페이지별 확인을 거쳐 확장하도록 계획</td></tr>
  </tbody>
</table>

별도의 의료기관 사이트에서는 `Review` 스키마의 오류 구간을 확인하고 개선 항목을 분리해 관리한 경험도 있습니다. 이때 오류를 확인하고 수정 대상으로 전달한 상태를 실제 반영·재검증 완료와 같은 상태로 기록하면 안 됩니다. 이 사례에서 설명할 수 있는 범위는 점검과 정비 우선순위이며, 리뷰 별점 노출이나 검색 유입 개선까지 검증한 결과는 아닙니다.

이런 업무를 이어서 관리한다면 **오류 확인 → 수정 요청 → 실제 반영 → 재검증**을 별도 상태로 두는 편이 좋습니다. 각 단계에 대표 URL과 확인일, 결과를 남기면 발견한 문제와 해결을 확인한 문제를 구분하기 쉽습니다.

## 6. 적용 후에는 무엇을 검증해야 할까?

검증은 문법, Google 검색 기능 요건, 실제 페이지의 접근·출력 상태를 나누어 진행합니다. 하나의 도구를 통과했다고 모든 조건이 확인된 것은 아닙니다.

1. **Schema.org 구성을 확인합니다.** [Schema Markup Validator](https://validator.schema.org/)로 유형과 속성의 관계를 확인합니다. 실제 내용이 정확한지도 별도로 대조합니다.
2. **Google의 리치 결과 요건을 확인합니다.** [리치 결과 테스트](https://search.google.com/test/rich-results)에서 지원되는 유형의 오류와 권장 보완 항목을 읽습니다. 지원 대상이 아닌 유형이 감지되지 않는다고 문법 오류로 단정하지 않습니다.
3. **배포된 대표 URL을 확인합니다.** Search Console URL 검사에서 Google의 접근 상태와 렌더링된 HTML을 살펴봅니다. 동적 생성 데이터가 실제 출력되는지, robots.txt·noindex·인증으로 접근이나 색인이 제한되는지 확인합니다.
4. **본문과 마크업을 대조합니다.** 가격·재고·날짜·영업시간이 같은지, 해당 페이지의 주제와 맞는지 확인합니다. 로그인한 관리자 화면에만 있는 정보를 공개 본문의 정보로 간주하지 않습니다.
5. **배포 이후의 오류 추이를 확인합니다.** 관련 Search Console 보고서가 제공되는 유형은 유효·무효 항목의 변화를 살펴봅니다. 보고서가 없는 유형은 대표 URL과 실제 출력 검증을 유지합니다.

Google은 개발 중에는 리치 결과 테스트를, 배포 후에는 관련 상태 보고서를 활용하도록 안내합니다. 기술 검사만으로 잡히지 않는 품질 문제도 있으므로 [구조화 데이터 일반 가이드라인](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)을 함께 확인합니다. 접근 설정의 차이가 헷갈린다면 [robots.txt와 noindex의 차이](/blog/robots-txt-noindex-difference-guide/)를 참고할 수 있습니다.

## 7. SEO 효과는 어떤 지표로 판단할까?

먼저 적용 URL과 배포일, 바꾼 속성을 기록합니다. Search Console에서 Google이 변경된 페이지를 다시 수집했는지도 확인합니다. 이후 같은 URL의 노출수, 클릭수, CTR, 평균 게재순위를 비교하고, 제공되는 경우 검색 노출 형태별 데이터도 함께 봅니다.

비교 조건은 검색어, 국가, 기기와 기간을 맞추는 것이 좋습니다. 구조화 데이터를 적용한 시점에 프로모션을 진행하거나 제목과 본문을 함께 수정했다면 클릭 증가를 스키마 효과로만 설명하기 어렵습니다. 유사한 미적용 페이지를 참고하고 계절성과 검색 결과 구성의 변화도 기록합니다. Google 역시 [구조화 데이터 효과 측정 안내](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data#measuring)에서 충분한 기간의 전후 비교를 제안합니다.

구매나 문의가 목적이라면 분석 도구에서 유기적 검색 유입 이후의 전환도 살펴봅니다. 이 데이터가 리치 결과만의 전환 성과를 자동으로 분리해주는 것은 아닙니다. CTR을 비교하는 조건과 변경 이력은 [SEO 제목·메타디스크립션 개선 가이드](/blog/seo-title-meta-description-ctr-guide/)의 측정 기준과도 연결할 수 있습니다.

## 자주 묻는 질문

### Microdata를 JSON-LD로 바꾸면 검색 순위가 오르나요?

형식을 바꾸는 것만으로 순위 상승을 기대하기는 어렵습니다. 두 형식 모두 지원되므로 데이터의 정확성, 본문과의 일치, 유지관리 가능성을 기준으로 결정합니다. 변경 과정에서 누락과 오류를 해결했다면 그 개선 내용도 따로 기록합니다.

### 한 페이지에 여러 스키마 유형을 넣어도 되나요?

페이지에 실제로 해당 정보가 있다면 가능합니다. 예를 들어 블로그 글과 탐색 경로를 함께 설명할 수 있습니다. 페이지의 주된 대상을 명확하게 하고 관련 항목의 관계를 일관되게 표현합니다. 여러 항목의 중첩과 연결 방법은 [Google의 복수 항목 안내](https://developers.google.com/search/docs/appearance/structured-data/sd-policies#multiple-items)를 참고할 수 있습니다.

### 플러그인에서 자동 생성하면 검증하지 않아도 되나요?

자동 생성은 입력 작업을 줄여주지만 실제 값의 정확성까지 보장하지 않습니다. 최초 적용 후와 템플릿·플러그인 변경 후에는 대표 URL을 확인합니다. 상품이라면 정상 판매·할인·품절처럼 상태가 다른 페이지도 포함하는 것이 좋습니다.

## 처음 적용할 때 확인할 항목

신규 도입이라면 사이트의 주요 페이지 한 유형부터 시작할 수 있습니다. 해당 유형에서 아래 항목을 확인한 뒤 적용 범위를 넓힙니다.

- 페이지의 주제와 적용할 스키마 유형이 맞는가?
- 실제 제공하는 정보로 필수·권장 속성을 구성했는가?
- 본문과 마크업이 같은 원본을 참조하고 함께 갱신되는가?
- 대표 URL에서 문법·검색 기능 요건·실제 출력을 확인했는가?
- 관리 담당자와 변경 이력, 적용 전 성과를 기록했는가?

점검 중 발견한 오류는 해당 페이지 값만 덮어쓰기보다 원본 데이터나 생성 템플릿에서 수정합니다. 그래야 같은 문제가 다른 상품과 글에 반복되는 것을 줄일 수 있습니다.
