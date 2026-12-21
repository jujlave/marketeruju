---
title: "다국어 사이트 SEO는 번역만 하면 될까? hreflang과 국가별 URL 설계 가이드"
description: "다국어 SEO를 위한 언어·국가별 URL 설계와 hreflang 적용 방법을 설명합니다. canonical의 역할 차이, 상호 참조, 언어 전환 링크, 배포 후 점검 순서를 정리합니다."
slug: "multilingual-seo-hreflang-url-guide"
url: "/blog/multilingual-seo-hreflang-url-guide/"
date: "2026-11-27"
draft: false
type: "blog"
categories: ["seo-note"]
tags: ["다국어 SEO", "hreflang", "글로벌 SEO", "URL 설계", "기술 SEO"]
cover:
  image: "/images/seo-notes/multilingual-seo-hreflang-url-guide.svg"
  alt: "다국어 SEO: 언어별 URL과 hreflang 연결 구조"
  relative: false
---

<p>한국어 글을 영어와 일본어로 번역해도 각 언어의 사용자가 알맞은 페이지를 찾는다고 보장되지는 않습니다. 언어별 주소가 따로 열리는지, 서로 대응하는 페이지가 연결되어 있는지, 대표 URL 설정이 충돌하지 않는지 함께 확인해야 합니다.</p>

<p><strong>다국어 SEO는 각 시장의 질문에 맞는 콘텐츠를 제공하고, 언어·지역별 페이지 관계를 검색엔진과 사용자에게 전달하는 작업</strong>입니다. 이 글에서는 URL 설계와 hreflang, canonical, 언어 전환 링크를 중심으로 기본 점검 순서를 정리합니다.</p>

<h2>1. 언어와 국가를 먼저 구분한다</h2>

<p>다국어 사이트는 여러 언어로 정보를 제공하고, 다지역 사이트는 여러 국가나 지역을 대상으로 운영합니다. 영어 페이지가 있다고 해서 모두 미국 대상은 아닙니다. 한국에서 서비스를 이용하려는 영어 사용자와 미국에서 상품을 구매하려는 사용자는 필요한 가격, 배송, 이용 조건이 다를 수 있습니다.</p>

<p>먼저 언어, 대상 시장, 페이지 목적, 운영 URL을 표로 정리합니다. 아래는 구조를 설명하기 위한 가상 예시입니다.</p>

<table class="article-table table-scroll table-code">
  <caption>언어와 국가를 먼저 구분한다</caption>
  <thead><tr><th scope="col">콘텐츠</th><th scope="col">대상</th><th scope="col">URL 예시</th><th scope="col">hreflang 예시</th></tr></thead>
  <tbody>
    <tr><th scope="row" data-label="콘텐츠">한국어 러닝화 선택 가이드</th><td data-label="대상">한국어 사용자</td><td data-label="URL 예시"><code>https://example.com/ko/running-guide/</code></td><td data-label="hreflang 예시"><code>ko</code></td></tr>
    <tr><th scope="row" data-label="콘텐츠">영어 러닝화 선택 가이드</th><td data-label="대상">지역을 한정하지 않은 영어 사용자</td><td data-label="URL 예시"><code>https://example.com/en/running-guide/</code></td><td data-label="hreflang 예시"><code>en</code></td></tr>
    <tr><th scope="row" data-label="콘텐츠">일본어 러닝화 선택 가이드</th><td data-label="대상">일본어 사용자</td><td data-label="URL 예시"><code>https://example.com/ja/running-guide/</code></td><td data-label="hreflang 예시"><code>ja</code></td></tr>
  </tbody>
</table>

<p>특정 국가의 영어 페이지를 구분한다면 <code>en-US</code>, <code>en-GB</code>처럼 언어 뒤에 지역 코드를 붙일 수 있습니다. 지역 코드만 쓰는 방식은 올바른 hreflang 형식이 아닙니다. 일본어 언어 코드는 <code>ja</code>이며 국가 코드인 <code>JP</code>와 구분해야 합니다.</p>

<h2>2. 언어별로 직접 열리는 URL을 만든다</h2>

<p>Google은 언어별로 별도의 URL을 사용하는 방식을 권장합니다. 같은 주소에서 쿠키나 브라우저 설정에 따라 본문만 바꾸면 모든 버전이 발견·수집되지 않을 수 있습니다. 국가 도메인, 서브도메인, 하위 디렉터리 등 구조 선택과 접근 방식은 <a href="https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites" target="_blank" rel="noopener">다지역·다국어 사이트 운영 안내</a>를 참고할 수 있습니다.</p>

<p>소규모 사이트는 <code>/ko/</code>, <code>/en/</code>, <code>/ja/</code>처럼 같은 도메인의 디렉터리로 운영하면 매핑과 배포를 함께 관리하기 편할 수 있습니다. 이미 시장별 도메인이 정착되어 있다면 조직과 운영 조건을 고려해 유지 여부를 판단합니다. 특정 구조를 선택했다는 사실만으로 순위가 높아지는 것은 아닙니다.</p>

<p>사용자가 다른 언어를 직접 선택할 수 있는 경로도 제공합니다. 위치나 브라우저 언어만 보고 강제로 이동시키면 원하는 버전을 읽기 어렵고 크롤러의 접근에도 문제가 생길 수 있습니다. URL을 직접 열었을 때 해당 언어의 본문이 유지되는지 확인합니다.</p>

<h2>3. hreflang으로 대응하는 페이지를 연결한다</h2>

<p>hreflang은 같은 콘텐츠의 다른 언어·지역 버전 관계를 Google에 알려주는 표기입니다. 모든 일본어 페이지를 일본어 홈으로 연결하는 방식이 아니라, 한국어 러닝화 가이드와 그에 대응하는 일본어 러닝화 가이드를 연결합니다. 번역본이 아직 없다면 무관한 페이지를 대신 넣지 않습니다.</p>

<p>아래는 HTML의 <code>&lt;head&gt;</code>에 넣는 가상 예시입니다. 세 언어 페이지에 자기 자신을 포함한 같은 alternate 목록을 넣습니다. 각 페이지의 canonical은 다음 절에서 별도로 설정합니다.</p>

<pre><code class="language-html">&lt;link rel="alternate" hreflang="ko" href="https://example.com/ko/running-guide/"&gt;
&lt;link rel="alternate" hreflang="en" href="https://example.com/en/running-guide/"&gt;
&lt;link rel="alternate" hreflang="ja" href="https://example.com/ja/running-guide/"&gt;</code></pre>

<p>연결은 상호 참조되어야 합니다. 한국어 페이지가 일본어 페이지를 지정했다면 일본어 페이지도 한국어 페이지를 지정해야 합니다. URL은 프로토콜과 도메인을 포함한 절대 주소를 사용합니다. hreflang은 HTML, HTTP 헤더, XML 사이트맵으로 전달할 수 있으며 여러 방식을 중복 적용할 필요는 없습니다. 형식과 지원 코드는 <a href="https://developers.google.com/search/docs/specialty/international/localized-versions" target="_blank" rel="noopener">Google의 현지화 버전 안내</a>를 기준으로 확인합니다.</p>

<p><code>x-default</code>는 나열된 언어·지역에 해당하지 않는 사용자에게 보여줄 기본 페이지를 지정할 때 사용할 수 있습니다. 대응하는 언어 선택 화면이나 기본 버전이 있다면 해당 URL을 정합니다. 모든 글에 홈페이지를 기계적으로 넣기보다 그 콘텐츠의 기본 목적지를 먼저 판단합니다.</p>

<h2>4. canonical과 hreflang의 역할을 나눈다</h2>

<p>canonical은 중복·유사 페이지의 대표 URL을 제안하고, hreflang은 언어·지역 버전 사이의 관계를 전달합니다. 서로 대체하는 기능이 아닙니다. 한국어, 영어, 일본어로 본문을 각각 번역해 독립적으로 제공한다면 번역했다는 이유만으로 모두 한국어 원문을 canonical로 지정하지 않습니다.</p>

<p>위 가상 예시의 한국어 페이지는 다음과 같이 자신을 canonical로 지정할 수 있습니다. 영어와 일본어 페이지도 각자의 URL을 기준으로 설정합니다.</p>

<pre><code class="language-html">&lt;!-- 한국어 페이지의 head 예시 --&gt;
&lt;link rel="canonical" href="https://example.com/ko/running-guide/"&gt;</code></pre>

<p>반면 같은 언어로 내용이 거의 같은 국가별 페이지가 여러 개 있다면 대표 URL 정책을 별도로 검토해야 합니다. Google의 <a href="https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" target="_blank" rel="noopener">canonical 지정 안내</a>는 hreflang을 사용할 때 같은 언어의 대표 URL을 지정하는 기준을 설명합니다. 기본 동작과 내부 링크·사이트맵의 일관성은 <a href="/blog/canonical-tag-seo-guide/">캐노니컬 태그 가이드</a>에서 더 자세히 확인할 수 있습니다.</p>

<h2>5. 번역한 내용과 언어 전환 링크를 함께 점검한다</h2>

<p>기술 표기가 맞더라도 본문이 해당 시장의 질문을 해결해야 합니다. 제목과 설명문만 번역하고 본문은 원문으로 남겨두거나, 현지에서 구매할 수 없는 상품을 같은 조건으로 안내하지는 않는지 확인합니다. 검색 의도를 다시 판단하는 기준은 <a href="/blog/seo-content-writing-search-intent-guide/">검색 의도 기반 콘텐츠 설계</a>를 참고할 수 있습니다.</p>

<p>언어 전환 링크는 가능하면 현재 글의 대응 버전으로 연결합니다. 대응 글이 없으면 사용자에게 그 상황을 알리고 해당 언어의 목록 등 다른 경로를 안내할 수 있지만, 이를 동일 콘텐츠의 hreflang 관계로 표시하지는 않습니다. 본문에서 관련 글을 연결할 때도 같은 언어의 목적지를 우선 검토합니다.</p>

<p>hreflang 표기 자체는 사용자가 누르는 메뉴가 아닙니다. 실제 탐색을 위해서는 별도의 링크가 필요합니다. 연결할 페이지와 문구를 고르는 기준은 <a href="/blog/internal-link-blog-plp-guide/">내부 링크 설계 가이드</a>와 같습니다. 목적지를 예상할 수 있어야 하고, 링크를 따라 정상적인 콘텐츠에 도착해야 합니다.</p>

<h2>6. 배포 후에는 대응 페이지를 묶어서 검증한다</h2>

<p>한 언어 페이지의 코드만 확인하면 다른 버전에서 빠진 상호 참조를 놓칠 수 있습니다. 대응 URL을 한 묶음으로 관리하고 다음 항목을 함께 확인합니다.</p>

<ul>
  <li>각 URL이 정상 응답하고 로그인 없이 해당 언어 본문을 제공하는가?</li>
  <li>검색에 제공할 페이지가 robots.txt나 noindex로 차단되지 않았는가?</li>
  <li>자기 자신과 대응 버전이 hreflang 목록에 있으며 서로 연결되는가?</li>
  <li>언어·지역 코드와 실제 콘텐츠의 대상이 일치하는가?</li>
  <li>목적지가 삭제되거나 다른 주소로 리다이렉트되지 않는가?</li>
  <li>canonical, 내부 링크, 사이트맵에서 사용하는 대표 URL이 일관되는가?</li>
</ul>

<p>Search Console URL 검사로 개별 페이지의 색인 상태와 Google이 선택한 대표 URL을 확인할 수 있습니다. 다만 URL 검사 하나로 전체 hreflang 관계의 정확성을 검증할 수는 없습니다. 페이지별 표기와 상호 연결은 별도로 확인하고, 접근·색인 오류가 있다면 <a href="/blog/search-console-indexing-troubleshooting-guide/">색인 문제 점검 순서</a>에 따라 해결합니다.</p>

<p>운영 이후에는 국가와 페이지별 검색 실적을 비교합니다. 특정 시장의 유입이 줄었다면 <a href="/blog/search-console-traffic-drop-analysis-guide/">트래픽 하락 분석 절차</a>로 범위를 좁힐 수 있습니다. 국가 데이터만으로 검색 언어를 단정하지 말고 쿼리와 노출 URL도 함께 봅니다.</p>

<p>언어·지역별 AI 인용까지 살펴본다면 <a href="/blog/ai-search-citations-language-region-aeo-geo-strategy/">Citations 분석 글</a>을 함께 참고할 수 있습니다. hreflang 설정만으로 AI 서비스의 인용 대상이나 지역별 노출을 통제할 수는 없습니다. 먼저 사용자가 원하는 언어의 정보를 찾고 읽을 수 있도록 콘텐츠와 연결 구조를 일관되게 관리하는 것이 중요합니다.</p>
