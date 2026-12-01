(function installAnalytics(window, document) {
  const id = 'G-04ZGJFZJWL', key = 'gongola-ict-hub.analytics.v1', disable = 'ga-disable-' + id;
  const panel = document.getElementById('hub-analytics-panel');
  const status = document.getElementById('hub-analytics-status');
  const settings = document.getElementById('hub-analytics-settings');
  let choice = null, loaded = false;
  try { choice = window.localStorage.getItem(key); } catch (_) {}
  if (choice !== 'allow' && choice !== 'decline') choice = null;
  window[disable] = true;
  function store(value) { choice = value; try { window.localStorage.setItem(key, value); } catch (_) {} }
  function tag() { window.dataLayer.push(arguments); }
  function enable() {
    window[disable] = false;
    if (loaded) { tag('consent', 'update', {analytics_storage:'granted'}); return; }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('consent','update',{analytics_storage:'granted'});
    tag('js',new Date());
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin + '/'; } catch (_) {}
    tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:'gongola_ict_hub',cookie_path:'/gongola-ict-hub-site/',page_location:'https://gongolatechlab.github.io/gongola-ict-hub-site/',page_referrer:referrer});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function refresh() {
    status.textContent = choice === 'allow' ? 'Optional analytics enabled.' : choice === 'decline' ? 'Optional analytics disabled.' : 'Optional analytics not enabled.';
  }
  function decide(value) {
    store(value);
    if (value === 'allow') enable();
    else {
      window[disable] = true;
      if (loaded) tag('consent','update',{analytics_storage:'denied'});
      // Clear only this website's own prefixed analytics cookies.
      document.cookie.split(';').forEach(item => {
        const name = item.split('=')[0].trim();
        if (name.indexOf('gongola_ict_hub_') !== 0) return;
        const expired = name + '=; Max-Age=0; Path=/gongola-ict-hub-site/; SameSite=Lax; Secure';
        document.cookie = expired;
        document.cookie = expired + '; Domain=' + window.location.hostname;
      });
    }
    refresh();
    panel.hidden = true;
    settings.setAttribute('aria-expanded','false');
    settings.focus();
  }
  settings.addEventListener('click',() => { panel.hidden = !panel.hidden; settings.setAttribute('aria-expanded',String(!panel.hidden)); });
  document.getElementById('hub-analytics-allow').addEventListener('click',() => decide('allow'));
  document.getElementById('hub-analytics-decline').addEventListener('click',() => decide('decline'));
  const events = {
    'https://gongolaictbot.vercel.app/terminal':'terminal_open_click',
    'https://gongolaictbot.vercel.app/intelligence':'intelligence_open_click',
    'https://gongolatechlab.github.io/trading-journal/':'journal_open_click',
    'https://t.me/gongolaicthub':'community_open_click',
    'https://gongolatechlab.github.io/gongola-ict-hub/glossary/':'glossary_open_click'
  };
  document.addEventListener('click',e => {
    if (choice !== 'allow' || !loaded || window[disable]) return;
    const link = e.target.closest && e.target.closest('a[href]');
    if (link && Object.prototype.hasOwnProperty.call(events,link.href)) tag('event',events[link.href],{send_to:id});
  });
  refresh();
  if (choice === 'allow') enable();
  if (choice === null) { panel.hidden=false; settings.setAttribute('aria-expanded','true'); }
})(window, document);
