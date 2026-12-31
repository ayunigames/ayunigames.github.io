(() => {
  const routes = new Map([
    ['/', { language: 'ko', country: 'KR', source: 'bokki', medium: 'directory', campaign: 'official_home_kr' }],
    ['/chamma-ja.html', { language: 'ja', country: 'JP', source: 'app_yokocho', medium: 'community', campaign: 'mobile_catalog_jp' }],
    ['/chamma-zh-hant.html', { language: 'zh_TW', country: 'TW', source: 'aisland', medium: 'community', campaign: 'mobile_catalog_tw' }],
    ['/chamma-guide-ko.html', { language: 'ko', country: 'KR', source: 'vibecrew', medium: 'community', campaign: 'first_boss_guide_kr' }],
  ]);
  const route = routes.get(window.location.pathname);
  if (!route) return;

  const received = new URLSearchParams(window.location.search);
  const approved = {
    utm_source: route.source,
    utm_medium: route.medium,
    utm_campaign: route.campaign,
  };
  const matches = Object.entries(approved).every(([key, value]) => {
    const values = received.getAll(key);
    return values.length === 1 && values[0] === value;
  });
  if (!matches) return;

  const store = new URL('https://play.google.com/store/apps/details');
  store.search = new URLSearchParams({
    id: 'com.chamma.training',
    hl: route.language,
    gl: route.country,
    ...approved,
  }).toString();

  for (const link of document.querySelectorAll('a[data-play-attribution]')) {
    link.href = store.href;
  }
})();
