(() => {
  const routes = [
    { path: '/', language: 'ko', country: 'KR', source: 'bokki', medium: 'directory', campaign: 'official_home_kr' },
    { path: '/', language: 'ko', country: 'KR', source: 'hzmz', medium: 'directory', campaign: 'mobile_catalog_kr' },
    { path: '/chamma-ja.html', language: 'ja', country: 'JP', source: 'app_yokocho', medium: 'community', campaign: 'mobile_catalog_jp' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'aisland', medium: 'community', campaign: 'mobile_catalog_tw' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'rankbid', medium: 'directory', campaign: 'mobile_catalog_tw' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'vibecoding_tw', medium: 'directory', campaign: 'mobile_discovery_tw' },
    { path: '/chamma-guide-ko.html', language: 'ko', country: 'KR', source: 'vibecrew', medium: 'community', campaign: 'first_boss_guide_kr' },
    { path: '/chamma-guide-ja.html', language: 'ja', country: 'JP', source: 'indielift', medium: 'directory', campaign: 'first_boss_guide_jp' },
    { path: '/chamma-idle-faq-ko.html', language: 'ko', country: 'KR', source: 'dreamboat', medium: 'devlog', campaign: 'idle_hunt_faq_kr' },
    { path: '/chamma-idle-faq-ko.html', language: 'ko', country: 'KR', source: 'naver_cafe', medium: 'community', campaign: 'idle_hunt_faq_kr' },
  ];
  const received = new URLSearchParams(window.location.search);
  const sources = received.getAll('utm_source');
  const media = received.getAll('utm_medium');
  const campaigns = received.getAll('utm_campaign');
  if (sources.length !== 1 || media.length !== 1 || campaigns.length !== 1) return;

  const route = routes.find(({ path, source, medium, campaign }) => (
    path === window.location.pathname && source === sources[0] && medium === media[0] && campaign === campaigns[0]
  ));
  if (!route) return;

  const store = new URL('https://play.google.com/store/apps/details');
  store.search = new URLSearchParams({
    id: 'com.chamma.training',
    hl: route.language,
    gl: route.country,
    utm_source: route.source,
    utm_medium: route.medium,
    utm_campaign: route.campaign,
  }).toString();

  for (const link of document.querySelectorAll('a[data-play-attribution]')) {
    link.href = store.href;
  }
})();
