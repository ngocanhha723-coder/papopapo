const profileImage = ''
const links = { email: '', social: '', website: '' }

const navigation = [
  ['story', '나의 이야기'], ['philosophy', '교육 철학'], ['research', '연구 관심사'],
  ['projects', '학습 및 프로젝트'], ['goals', '미래 목표'], ['contact', '연락처'],
]

const philosophy = [
  ['♡', '학습자의 입장에서 생각하는 교육'],
  ['文', '언어와 문화를 함께 이해하는 한국어교육'],
  ['“ ”', '실제 의사소통 능력을 향상시키는 실용적인 교육'],
  ['✧', 'AI와 디지털 기술을 활용한 새로운 학습 기회 확대'],
]

const research = [
  '외국인을 위한 한국어교육',
  '베트남 학습자를 위한 효과적인 한국어 교수·학습 방법',
  '한국어교육기관의 운영 및 교육경영',
  'AI와 에듀테크를 활용한 한국어교육',
  '베트남 학습자 유치를 위한 한국어교육기관의 SNS 홍보 및 현지화 전략',
  '한국과 베트남의 교육 및 문화 교류',
]

const projects = [
  { title: '한국어교육 프로젝트', description: '베트남 학습자를 위한 한국어 교재 및 교육 자료 개발', motif: '한', image: '', url: '' },
  { title: '교육경영 프로젝트', description: '사설 어학원의 운영 문제 분석 및 개선 방안 탐구', motif: '▤', image: '', url: '' },
  { title: 'AI·에듀테크 프로젝트', description: '생성형 AI를 활용한 자기소개 웹페이지 및 챗봇 개발', motif: '✧', image: '', url: '' },
]

const goals = [
  '한국어교원 2급 자격증 취득',
  '한국어교육 및 교육경영 분야의 전문성 향상',
  'AI와 디지털 기술을 활용할 수 있는 한국어교육 전문가로 성장하기',
  '한국과 베트남의 교육 및 문화 교류에 기여하기',
]

function sectionTitle(english: string, korean: string) {
  return `<header class="section-title"><h2>${korean}</h2><p lang="en">${english}</p></header>`
}

export const profileMarkup = `
  <a class="skip" href="#main">본문으로 이동</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="#home"><span>하 티 응옥 아잉</span></a>
      <button class="menu-toggle" type="button" hidden aria-expanded="false" aria-controls="site-nav">메뉴</button>
      <nav id="site-nav" aria-label="주 메뉴">
        ${navigation.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}
      </nav>
    </div>
  </header>
  <main id="main">
    <section class="hero" id="home" aria-labelledby="profile-name">
      <div class="shell cover-layout">
        <div class="cover-copy">
          <h1 id="profile-name">하 티 응옥 아잉 <span class="vietnamese" lang="vi">Hà Thị Ngọc Anh</span></h1>
          <div class="cover-summary">
            <p class="tagline">언어와 교육을 통해<br>한국과 베트남을 연결하는 사람</p>
            <div class="hero-actions"><a class="button primary" href="#story">나의 이야기</a><a class="button secondary" href="#projects">학습 및 프로젝트</a></div>
          </div>
        </div>
        <figure class="hero-art">
          <div class="pearl-image" aria-hidden="true"></div>
          <div class="portrait">
            ${profileImage ? `<img src="${profileImage}" alt="하 티 응옥 아잉의 프로필 사진">` : '<div class="portrait-placeholder"><span>프로필 사진</span></div>'}
          </div>
          <figcaption class="art-caption"><span lang="vi">Việt Nam</span><span>대한민국</span></figcaption>
        </figure>
      </div>
    </section>

    <section class="section shell" id="story">
      ${sectionTitle('About me', '나의 이야기 및 학력')}
      <div class="story-grid">
        <article class="story-card">
          <p class="introduction">안녕하세요. 저는 베트남에서 온 하 티 응옥 아잉입니다. 명지대학교 국어국문학과를 졸업하고 현재 서울과학종합대학원대학교에서 한국교육경영과 국제한국어교육을 공부하고 있습니다. 새로운 배움과 도전을 통해 꾸준히 성장하고 있습니다.</p>
          <h3>베트남에서 한국으로</h3>
          <p>베트남에서 한국으로 유학을 와서 한국어와 한국 문화를 공부하고 있습니다. 한국에서의 유학 생활을 통해 다양한 문화와 사람들을 이해하는 능력을 키웠습니다.</p>
          <ul class="credentials"><li>한국어능력시험(TOPIK) 4급</li><li>사회통합프로그램(KIIP) 5단계 이수</li></ul>
        </article>
        <article class="timeline">
          <h3>학력</h3>
          <ol>
            <li><p class="date">2026년 3월 ~ 현재</p><h4>서울과학종합대학원대학교 재학</h4><p>한국교육경영 및 국제한국어교육 전공</p></li>
            <li><p class="date">2020년 9월 ~ 2024년 8월</p><h4>명지대학교 졸업</h4><p>국어국문학과</p></li>
          </ol>
        </article>
      </div>
    </section>

    <section class="section band" id="philosophy">
      <div class="shell">
        ${sectionTitle('Teaching philosophy', '나의 교육 철학')}
        <div class="philosophy-grid">${philosophy.map(([icon, title]) => `<article class="philosophy-card"><span class="tile-icon" aria-hidden="true">${icon}</span><h3>${title}</h3></article>`).join('')}</div>
      </div>
    </section>

    <section class="section shell research" id="research">
      ${sectionTitle('Research interests', '주요 연구 관심사')}
      <ul class="research-list">${research.map(item => `<li>${item}</li>`).join('')}</ul>
    </section>

    <section class="section band" id="projects">
      <div class="shell">
        ${sectionTitle('Learning &amp; projects', '학습 및 프로젝트')}
        <div class="project-grid">${projects.map(({ title, description, motif, image, url }) => `
          <article class="project-card">
            <div class="project-image">${image ? `<img src="${image}" alt="${title} 이미지" loading="lazy">` : `<span aria-hidden="true">${motif}</span><small>프로젝트 이미지</small>`}</div>
            <div class="project-copy"><h3>${title}</h3><p>${description}</p>${url ? `<a class="project-link" href="${url}">관련 링크 보기</a>` : '<span class="placeholder">[프로젝트 링크 입력]</span>'}</div>
          </article>`).join('')}</div>
      </div>
    </section>

    <section class="section shell goals" id="goals">
      ${sectionTitle('Future goals', '나의 미래 목표')}
      <ul class="goal-list">${goals.map(goal => `<li>${goal}</li>`).join('')}</ul>
    </section>

    <section class="section contact" id="contact">
      <div class="shell">
        ${sectionTitle('Contact', '연락처')}
        <dl class="contact-list">${[
          ['이메일', links.email ? `mailto:${links.email}` : '', links.email || '[이메일 입력]'],
          ['SNS', links.social, links.social ? 'SNS 방문' : '[SNS 링크 입력]'],
          ['관련 사이트', links.website, links.website ? '관련 사이트 방문' : '[링크 입력]'],
        ].map(([label, url, value]) => `<div><dt>${label}</dt><dd>${url ? `<a href="${url}">${value}</a>` : `<span class="placeholder">${value}</span>`}</dd></div>`).join('')}</dl>
      </div>
    </section>
  </main>
  <footer class="shell footer"><span lang="vi">Hà Thị Ngọc Anh</span><a href="#home">맨 위로</a></footer>
`
