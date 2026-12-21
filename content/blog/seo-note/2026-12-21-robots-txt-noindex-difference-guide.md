---
title: "robots.txt와 noindex의 차이: 검색 제외 전에 확인할 설정"
description: "robots.txt와 noindex의 차이를 크롤링과 색인 관점에서 설명합니다. 동시 적용 시 주의점, 메타 태그·HTTP 헤더 예시, 상황별 선택 기준과 Search Console 점검 순서를 정리합니다."
summary: "robots.txt는 크롤링을, noindex는 색인 여부를 제어합니다. 공개 페이지의 검색 제외, 중복 URL 정리, 비공개 자료 보호를 구분하고 목적에 맞는 설정과 확인 방법을 살펴봅니다."
slug: "robots-txt-noindex-difference-guide"
url: "/blog/robots-txt-noindex-difference-guide/"
date: "2026-12-21"
draft: false
type: "blog"
disableAnchoredHeadings: true
categories: ["seo-note"]
tags: ["robots.txt", "noindex", "크롤링", "색인", "Search Console", "기술 SEO"]
cover:
  image: "/images/seo-notes/robots-txt-noindex-difference-guide.svg"
  alt: "robots.txt의 크롤링 제어와 noindex의 검색 색인 제외를 구분하는 가이드"
  relative: false
---

검색 결과에서 빼고 싶은 페이지를 robots.txt로 차단했는데도 URL이 계속 보일 수 있습니다. 페이지에는 `noindex`까지 넣었으니 시간이 지나면 해결될 것 같지만, 두 설정을 함께 적용한 상태가 문제일 수도 있습니다.

**robots.txt는 검색로봇의 크롤링을 제어하고, noindex는 페이지를 검색 색인에서 제외하도록 지시합니다.** Google이 페이지를 가져오지 못하면 그 안에 있는 noindex도 읽을 수 없습니다. 설정을 더 많이 넣는 것보다 무엇을 막으려는지 먼저 구분해야 합니다. [Google의 noindex 안내](https://developers.google.com/search/docs/crawling-indexing/block-indexing)에서도 크롤러가 해당 지시를 읽을 수 있어야 한다고 설명합니다.

이 글은 Google 검색을 기준으로 설정의 차이와 선택 방법을 다룹니다. 개별 URL이 검색되지 않는 원인을 먼저 찾고 있다면 [Search Console 색인 문제 점검 순서](/blog/search-console-indexing-troubleshooting-guide/)부터 확인할 수 있습니다.

## 1. robots.txt와 noindex는 무엇이 다를까?

크롤링은 검색로봇이 URL에 접근해 내용을 가져오는 과정이고, 색인은 가져온 정보를 검색에 활용할 수 있도록 처리하는 과정입니다. robots.txt의 접근 규칙과 페이지에 들어 있는 색인 지시는 서로 다른 단계에서 작동합니다.

<table class="article-table table-stack">
  <caption>robots.txt와 noindex의 역할 비교</caption>
  <thead><tr><th scope="col">구분</th><th scope="col">robots.txt의 Disallow</th><th scope="col">noindex</th></tr></thead>
  <tbody>
    <tr><th scope="row" data-label="구분">제어하는 대상</th><td data-label="robots.txt의 Disallow">지정한 크롤러의 경로 접근</td><td data-label="noindex">해당 지시를 지원하는 검색엔진의 색인 생성</td></tr>
    <tr><th scope="row" data-label="구분">설정 위치</th><td data-label="robots.txt의 Disallow">사이트의 robots.txt 파일</td><td data-label="noindex">HTML의 robots 메타 태그 또는 HTTP 응답 헤더</td></tr>
    <tr><th scope="row" data-label="구분">검색 결과 제외</th><td data-label="robots.txt의 Disallow">HTML 페이지의 URL이 검색 결과에서 사라진다고 보장할 수 없음</td><td data-label="noindex">Google이 지시를 수집·처리하면 해당 페이지를 검색 결과에서 제외</td></tr>
    <tr><th scope="row" data-label="구분">페이지 접근</th><td data-label="robots.txt의 Disallow">규칙에 해당하는 크롤링을 차단</td><td data-label="noindex">지시를 읽도록 크롤러의 접근이 가능해야 함</td></tr>
    <tr><th scope="row" data-label="구분">사용자의 직접 방문</th><td data-label="robots.txt의 Disallow">차단하지 않음</td><td data-label="noindex">차단하지 않음</td></tr>
  </tbody>
</table>

예를 들어 공개 안내 페이지를 링크로 방문할 수 있게 유지하면서 Google 검색에서는 제외하려면 noindex를 검토할 수 있습니다. 반대로 불필요한 경로에 대한 크롤러 접근을 조절하려는 목적이라면 robots.txt의 규칙을 검토합니다. 어느 쪽도 사용자 인증을 대신하지 않습니다.

## 2. robots.txt로 차단했는데 URL이 검색되는 이유

robots.txt는 규칙을 따르는 크롤러에게 특정 경로를 가져오지 않도록 알리는 파일입니다. 외부 링크 등 다른 경로로 URL이 발견되면, Google이 페이지 본문을 읽지 못해도 그 주소를 검색 결과에 표시할 수 있습니다. **HTML 페이지의 크롤링 차단과 검색 결과 제외를 같은 효과로 보면 안 되는 이유**입니다. [Google의 robots.txt 소개](https://developers.google.com/search/docs/crawling-indexing/robots/intro)에서 이 한계를 확인할 수 있습니다.

다음은 크롤링 제어 형식을 설명하기 위한 가상 예시입니다. 실제 사이트에 적용하는 규칙은 아닙니다.

```text
User-agent: Googlebot
Disallow: /crawl-test/
```

이 규칙은 Googlebot이 `/crawl-test/`로 시작하는 경로를 크롤링하지 않도록 지정합니다. 해당 경로를 비공개로 만들거나, 이미 알려진 URL을 Google 검색에서 즉시 삭제하는 설정은 아닙니다.

또한 robots.txt 규칙이 모든 봇의 행동을 강제하지는 않습니다. 로그인한 사용자만 봐야 하는 자료는 크롤러 지시보다 인증과 접근 권한으로 보호해야 합니다.

## 3. noindex는 페이지나 응답 헤더에 설정한다

HTML 페이지에서는 `<head>` 안에 다음 메타 태그를 넣을 수 있습니다.

```html
<meta name="robots" content="noindex">
```

CMS를 사용한다면 검색 노출 설정이나 SEO 플러그인에서 같은 지시를 추가할 수도 있습니다. 관리자 화면에서 선택한 옵션이 실제 HTML에 어떻게 출력되는지 확인해야 합니다.

PDF처럼 HTML 메타 태그를 넣을 수 없는 파일에는 서버의 HTTP 응답 헤더를 이용할 수 있습니다. 아래는 PDF 응답의 일부를 단순화한 예시입니다.

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
X-Robots-Tag: noindex
```

`X-Robots-Tag`는 본문에 적는 문구가 아니라 서버가 전달하는 응답 헤더입니다. 적용 방법은 호스팅·서버·CDN 환경에 따라 다릅니다. 태그와 헤더의 위치 및 지원 규칙은 [Google의 robots 메타 태그·X-Robots-Tag 명세](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)를 기준으로 확인할 수 있습니다.

운영 중에는 페이지 소스와 응답 헤더를 함께 살펴보는 편이 좋습니다. 템플릿에서 메타 태그를 제거했어도 서버나 CDN의 헤더에 noindex가 남아 있을 수 있기 때문입니다. 공통 템플릿을 수정할 때는 의도한 URL에만 적용되는지도 확인합니다.

## 4. robots.txt와 noindex를 함께 넣으면 어떻게 될까?

공개된 `/guide/` 페이지를 검색에서 제외하려고 robots.txt에서 해당 경로를 차단하고, 페이지에도 noindex를 넣었다고 가정해보겠습니다. Googlebot이 robots.txt 규칙에 따라 접근하지 못하면 페이지 안의 noindex를 확인할 수 없습니다. 차단 규칙이 색인 제외 지시를 읽는 길까지 막는 셈입니다.

공개 페이지를 유지하며 noindex로 검색 제외를 처리하려는 경우에는 다음을 확인합니다.

1. 대상 페이지에 noindex 메타 태그 또는 응답 헤더가 있는지 확인합니다.
2. robots.txt가 그 URL의 크롤링을 막고 있는지 확인합니다.
3. Google이 페이지와 지시를 읽을 수 있도록 접근 상태를 점검합니다.
4. 마지막 크롤링 시점과 이후 색인 상태를 확인합니다.

noindex가 반영되려면 Google의 재크롤링과 처리가 필요합니다. 변경 직후 검색 결과에 남아 있다는 사실만으로 설정 실패를 단정하지 않습니다. 반대로 설정만 저장하고 실제 출력이나 접근 여부를 확인하지 않은 채 기다리는 것도 피해야 합니다. 적용 조건과 확인 방법은 [Google의 noindex 문제 해결 안내](https://developers.google.com/search/docs/crawling-indexing/block-indexing#debugging-noindex-issues)를 참고할 수 있습니다.

위 순서는 공개 페이지의 색인 제외를 위한 것입니다. 비공개 자료를 Google에 읽히기 위해 공개하거나 인증을 해제하는 방식으로 처리하지 않습니다.

## 5. 상황에 따라 선택할 설정이 달라진다

검색 제외 요청을 받았다면 대상 URL과 함께 목적을 기록합니다. 사용자는 계속 방문해야 하는지, 다른 URL로 통합할 것인지, 허가된 사용자만 봐야 하는지에 따라 필요한 조치가 달라집니다.

<table class="article-table table-stack table-action">
  <caption>페이지 목적에 따른 설정 판단 예시</caption>
  <thead><tr><th scope="col">상황</th><th scope="col">검토할 방법</th><th scope="col">확인할 점</th></tr></thead>
  <tbody>
    <tr><th scope="row" data-label="상황">공개 페이지는 유지하고 Google 검색에서만 제외</th><td data-label="검토할 방법">noindex</td><td data-label="확인할 점">Google이 페이지와 지시를 읽을 수 있는가?</td></tr>
    <tr><th scope="row" data-label="상황">검색 유입을 원하지 않는 공개 내부 검색 결과</th><td data-label="검토할 방법">페이지 목적을 확인한 뒤 noindex 검토</td><td data-label="확인할 점">검색 결과 URL만 대상인지, 일반 콘텐츠에도 적용됐는지 확인</td></tr>
    <tr><th scope="row" data-label="상황">불필요한 경로의 크롤러 접근을 조절</th><td data-label="검토할 방법">robots.txt 규칙 검토</td><td data-label="확인할 점">검색 결과 제외와 별개의 목적임을 구분</td></tr>
    <tr><th scope="row" data-label="상황">동일·유사 콘텐츠의 대표 URL을 정리</th><td data-label="검토할 방법">canonical 또는 URL 통합에 맞는 리다이렉트 검토</td><td data-label="확인할 점">중복 관계와 대표 URL, 기존 URL의 유지 필요성 확인</td></tr>
    <tr><th scope="row" data-label="상황">고객 자료·사내 문서 등 비공개 콘텐츠 보호</th><td data-label="검토할 방법">인증과 접근 권한 설정</td><td data-label="확인할 점">주소를 아는 비인가 사용자도 내용을 열 수 없는가?</td></tr>
    <tr><th scope="row" data-label="상황">이미 검색되는 URL을 신속하게 숨겨야 함</th><td data-label="검토할 방법">Search Console 임시 삭제와 지속적인 제외 조치 병행</td><td data-label="확인할 점">검색 결과 숨김과 원본 콘텐츠의 공개 상태를 각각 처리</td></tr>
  </tbody>
</table>

중복 URL은 검색 제외만의 문제가 아닙니다. Google은 같은 사이트 안에서 대표 URL을 고르기 위한 수단으로 noindex를 사용하는 것을 권장하지 않으며, canonical 등의 표준화 방식을 안내합니다. [Google의 표준 URL 지정 가이드](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls#best-practices)와 이 사이트의 [캐노니컬 태그 기본 가이드](/blog/canonical-tag-seo-guide/)를 함께 확인할 수 있습니다.

비공개 자료는 별도로 판단해야 합니다. 검색 결과에 보이지 않아도 주소로 직접 접근할 수 있다면 자료 보호가 된 상태는 아닙니다. [Google의 콘텐츠 공유 제어 안내](https://developers.google.com/search/docs/crawling-indexing/control-what-you-share#how-to-block-content)도 비공개 콘텐츠에는 비밀번호 보호 등 접근 통제가 필요하다고 설명합니다.

이미 검색되는 URL을 급하게 숨겨야 한다면 소유한 Search Console 속성의 삭제 도구를 검토할 수 있습니다. 다만 **임시 삭제는 원본 페이지를 삭제하거나 영구적으로 검색 제외하는 기능이 아닙니다.** 페이지의 공개·존재 상태나 noindex 등 목적에 맞는 지속적인 조치가 필요합니다. 사용 범위는 [Search Console 삭제 도구 안내](https://support.google.com/webmasters/answer/9689846?hl=ko)에서 확인할 수 있습니다.

## 6. Search Console에서 설정 결과를 확인하는 순서

Search Console에서는 이전에 처리한 색인 상태와 현재 페이지의 접근 상태를 나누어 봅니다. 기본 URL 검사 결과는 실시간 상태가 아니므로, 수정 직후의 페이지와 다를 수 있습니다.

1. **정확한 URL을 검사합니다.** 프로토콜, 도메인, 경로가 요청받은 대상과 같은지 확인합니다. 리다이렉트가 있다면 최종 도착 URL도 구분합니다.
2. **기존 처리 상태를 읽습니다.** 색인 여부, 크롤링 허용 여부, 마지막 크롤링 시점과 페이지 가져오기 결과를 확인합니다.
3. **실제 URL 테스트로 현재 상태를 점검합니다.** 현재 접근이 가능한지, 색인 제외 지시가 감지되는지 확인하고 실제 HTML·응답 헤더와 대조합니다.
4. **목적과 결과가 일치하는지 판단합니다.** 검색 제외가 목적이라면 noindex 감지는 의도한 결과일 수 있습니다. 공개 노출이 목적이라면 의도하지 않은 차단이나 noindex가 남아 있지 않아야 합니다.
5. **수정 이후의 처리를 확인합니다.** 변경일을 기록하고 재크롤링 후 상태를 다시 살펴봅니다. 공개하려는 페이지는 필요한 경우 색인 생성 요청을 검토할 수 있습니다.

실제 URL 테스트를 통과했다고 색인이나 검색 노출이 보장되지는 않습니다. 또한 임시 삭제 여부 등 테스트로 확인하지 않는 항목도 있으므로, 관련 조치를 했다면 해당 도구의 상태도 확인해야 합니다. 검사 결과의 범위는 [Search Console URL 검사 도구 안내](https://support.google.com/webmasters/answer/9012289?hl=ko)를 기준으로 읽습니다.

## 자주 묻는 질문

### robots.txt 파일에 noindex를 적으면 되나요?

Google은 robots.txt 파일 안의 noindex 규칙을 지원하지 않습니다. 페이지의 robots 메타 태그 또는 HTTP 응답 헤더로 전달해야 합니다. 구체적인 형식은 [Google의 noindex 구현 안내](https://developers.google.com/search/docs/crawling-indexing/block-indexing#implementing-noindex)를 참고할 수 있습니다.

### noindex를 삭제했는데 바로 검색되지 않는 이유는 무엇인가요?

페이지가 변경된 뒤 Google이 다시 크롤링하고 처리할 시간이 필요합니다. noindex를 지우는 것만으로 색인이 보장되는 것도 아닙니다. 현재 접근 상태, 다른 제외 지시, 마지막 크롤링 시점을 확인하고 미색인 사유를 점검합니다.

### robots.txt 차단이 있으면 검색 제외는 불가능한가요?

robots.txt 차단 자체가 HTML 페이지의 검색 제외를 보장하지 않는다는 뜻입니다. noindex로 제외하려면 Google이 그 지시를 읽을 수 있어야 합니다. 콘텐츠를 삭제하거나 접근 권한으로 보호하는 경우는 목적과 동작이 다르므로, 페이지를 계속 공개할 필요가 있는지부터 판단합니다.

## 설정 변경 기록에 남길 내용

설정을 바꿀 때는 대상 URL, 변경 목적, 기존 규칙, 수정한 위치, 변경일과 확인 결과를 함께 남깁니다. 그래야 검색에서 제외하려던 페이지가 정상적으로 빠진 것인지, 공개해야 할 페이지가 잘못 차단된 것인지 구분할 수 있습니다.

페이지의 색인 여부를 확인한 뒤 콘텐츠와 내부 링크까지 점검하려면 [SEO 기본 체크리스트](/blog/seo-basic-checklist/)를 이어서 참고할 수 있습니다.
