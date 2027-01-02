(() => {
  const playStoreDetails = 'https://play.google.com/store/apps/details';
  const appId = 'com.chamma.training';
  const routes = [
    { path: '/', language: 'ko', country: 'KR', source: 'bokki', medium: 'directory', campaign: 'official_home_kr' },
    { path: '/', language: 'ko', country: 'KR', source: 'hzmz', medium: 'directory', campaign: 'mobile_catalog_kr' },
    { path: '/chamma-en.html', language: 'en', country: 'US', source: 'get_indie_apps', medium: 'directory', campaign: 'official_home_us' },
    { path: '/chamma-en.html', language: 'en', country: 'US', source: 'gamehavn', medium: 'directory', campaign: 'official_home_us' },
    { path: '/chamma-en.html', language: 'en', country: 'US', source: 'pixelpicked', medium: 'directory', campaign: 'official_home_us' },
    { path: '/chamma-en.html', language: 'en', country: 'US', source: 'viberank', medium: 'directory', campaign: 'mobile_catalog_us' },
    { path: '/chamma-en.html', language: 'en', country: 'US', source: 'naver_cafe', medium: 'owned', campaign: 'english_home_notice_kr' },
    { path: '/chamma-narae-en.html', language: 'en', country: 'US', source: 'naver_cafe', medium: 'owned', campaign: 'english_narae_notice_kr' },
    { path: '/chamma-guardians-en.html', language: 'en', country: 'US', source: 'naver_cafe', medium: 'owned', campaign: 'english_guardians_notice_kr' },
    { path: '/chamma-ja.html', language: 'ja', country: 'JP', source: 'ayunigames_website', medium: 'internal', campaign: 'locale_hint_jp' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'ayunigames_website', medium: 'internal', campaign: 'locale_hint_tw' },
    { path: '/chamma-ja.html', language: 'ja', country: 'JP', source: 'app_yokocho', medium: 'community', campaign: 'mobile_catalog_jp' },
    { path: '/chamma-ja.html', language: 'ja', country: 'JP', source: 'ai_tsukutta', medium: 'community', campaign: 'mobile_catalog_jp' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'aisland', medium: 'community', campaign: 'mobile_catalog_tw' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'indie_hackers_taiwan', medium: 'community', campaign: 'feedback_listing_tw' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'rankbid', medium: 'directory', campaign: 'mobile_catalog_tw' },
    { path: '/chamma-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'vibecoding_tw', medium: 'directory', campaign: 'mobile_discovery_tw' },
    { path: '/chamma-guide-ko.html', language: 'ko', country: 'KR', source: 'ayunigames_website', medium: 'internal', campaign: 'world_first_boss_kr' },
    { path: '/chamma-guide-ja.html', language: 'ja', country: 'JP', source: 'ayunigames_website', medium: 'internal', campaign: 'world_first_boss_jp' },
    { path: '/chamma-guide-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'ayunigames_website', medium: 'internal', campaign: 'world_first_boss_tw' },
    { path: '/chamma-guide-ko.html', language: 'ko', country: 'KR', source: 'vibecrew', medium: 'community', campaign: 'first_boss_guide_kr' },
    { path: '/chamma-guide-ko.html', language: 'ko', country: 'KR', source: 'naver_cafe', medium: 'owned', campaign: 'friendly_duel_guide_kr' },
    { path: '/chamma-guide-ja.html', language: 'ja', country: 'JP', source: 'indielift', medium: 'directory', campaign: 'first_boss_guide_jp' },
    { path: '/chamma-guide-ja.html', language: 'ja', country: 'JP', source: 'game_takitsubo', medium: 'podcast', campaign: 'fifth_night_jp' },
    { path: '/chamma-idle-faq-ko.html', language: 'ko', country: 'KR', source: 'dreamboat', medium: 'devlog', campaign: 'idle_hunt_faq_kr' },
    { path: '/chamma-idle-faq-ko.html', language: 'ko', country: 'KR', source: 'naver_cafe', medium: 'community', campaign: 'idle_hunt_faq_kr' },
    { path: '/chamma-idle-faq-zh-hant.html', language: 'zh_TW', country: 'TW', source: 'yapi_flow', medium: 'community', campaign: 'idle_ui_verification_tw' },
    { path: '/chamma-chorong-ko.html', language: 'ko', country: 'KR', source: 'naver_cafe', medium: 'owned', campaign: 'chorong_character_kr' },
    { path: '/chamma-guardians-ko.html', language: 'ko', country: 'KR', source: 'naver_cafe', medium: 'owned', campaign: 'guardian_guide_kr' },
    { path: '/chamma-narae-ko.html', language: 'ko', country: 'KR', source: 'naver_cafe', medium: 'owned', campaign: 'narae_character_kr' },
    { path: '/chamma-story-ko.html', language: 'ko', country: 'KR', source: 'somusoft', medium: 'devlog', campaign: 'webtoon_combat_kr' },
    { path: '/chamma-world-ko.html', language: 'ko', country: 'KR', source: 'naver_cafe', medium: 'owned', campaign: 'world_prologue_kr' },
  ];
  const received = new URLSearchParams(window.location.search);
  const sources = received.getAll('utm_source');
  const media = received.getAll('utm_medium');
  const campaigns = received.getAll('utm_campaign');
  const route = sources.length === 1 && media.length === 1 && campaigns.length === 1
    ? routes.find(({ path, source, medium, campaign }) => (
      path === window.location.pathname && source === sources[0] && medium === media[0] && campaign === campaigns[0]
    ))
    : undefined;

  if (route) {
    const campaign = {
      utm_source: route.source,
      utm_medium: route.medium,
      utm_campaign: route.campaign,
    };
    const store = new URL(playStoreDetails);
    store.search = new URLSearchParams({
      id: appId,
      hl: route.language,
      gl: route.country,
      ...campaign,
      referrer: new URLSearchParams(campaign).toString(),
    }).toString();

    for (const link of document.querySelectorAll('a[data-play-attribution]')) {
      link.href = store.href;
    }
  }

  for (const link of document.querySelectorAll(`a[href^="${playStoreDetails}?"]`)) {
    const store = new URL(link.href);
    const params = store.searchParams;
    if (params.has('referrer') || params.get('id') !== appId) continue;

    const keys = [...params.keys()];
    if (new Set(keys).size !== keys.length) continue;

    const source = params.get('utm_source');
    const medium = params.get('utm_medium');
    const campaign = params.get('utm_campaign');
    if (source !== 'ayunigames_website' || medium !== 'organic' ||
      !campaign || !/^[a-z0-9]+(?:_[a-z0-9]+)*$/.test(campaign)) continue;

    params.set('referrer', new URLSearchParams({
      utm_source: source,
      utm_medium: medium,
      utm_campaign: campaign,
    }).toString());
    link.href = store.href;
  }
})();
