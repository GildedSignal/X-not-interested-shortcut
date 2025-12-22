'use strict';

(() => {
  const BUTTON_CLASS = 'xi-not-interested-button';
  const WRAPPER_CLASS = 'xi-not-interested-wrapper';
  const BUTTON_LABEL = 'Not interested';
  const ACTION_TYPES = {
    NOT_INTERESTED: 'not_interested',
    MUTE: 'mute',
    BLOCK: 'block'
  };
  const NOT_INTERESTED_TRANSLATIONS = {
    en: ['not interested', 'not interested in this post', 'not interested in this tweet'],
    es: ['no me interesa', 'no me interesa esta publicacion', 'no me interesa esta publicación'],
    fr: ['pas interesse', 'pas intéressé', 'pas interesse par cette publication', 'pas intéressé par cette publication'],
    de: ['nicht interessiert', 'an diesem beitrag nicht interessiert'],
    it: ['non interessato', 'non sono interessato a questo post'],
    pt: ['nao interessado', 'não interessado', 'nao me interesso', 'não me interesso', 'isso nao me interessa', 'isso não me interessa'],
    nl: ['niet geinteresseerd', 'niet geïnteresseerd'],
    pl: ['nie zainteresowany', 'nie interesuje mnie ten post'],
    cs: ['neinteresuje', 'nezajima me to', 'nezajímá mě to'],
    sk: ['nezaujima ma to'],
    ru: ['неинтересно', 'мне это не интересно'],
    uk: ['мені це нецікаво', 'нецікаво'],
    tr: ['ilgilenmiyorum', 'bunu istemiyorum'],
    ar: ['غير مهتم', 'لست مهتما'],
    hi: ['dilchaspi nahi hai', 'मुझे रुचि नहीं है'],
    id: ['tidak tertarik', 'saya tidak tertarik'],
    ms: ['tidak berminat'],
    th: ['ไม่สนใจ', 'ฉันไม่สนใจ'],
    vi: ['khong quan tam', 'không quan tâm'],
    ja: ['興味がない'],
    ko: ['관심 없음', '관심없음'],
    zhHans: ['不感兴趣'],
    zhHant: ['不感興趣']
  };
  const MUTE_TRANSLATIONS = {
    en: ['mute', 'mute this account', 'mute this user'],
    es: ['silenciar', 'silenciar a este usuario'],
    fr: ['masquer', 'masquer ce compte'],
    de: ['stummschalten', 'diesen account stummschalten'],
    it: ['silenzia', 'silenzia questo account'],
    pt: ['silenciar', 'silenciar esta conta'],
    nl: ['dempen', 'dempen van dit account'],
    pl: ['wycisz', 'wycisz to konto'],
    cs: ['ztlumit', 'ztlumit tento ucet', 'ztlumit tento účet'],
    sk: ['stisit', 'stišit tento účet', 'stíšiť tento účet'],
    ru: ['включить немой режим', 'заглушить'],
    uk: ['заглушити'],
    tr: ['sessize al', 'bu hesabi sessize al', 'bu hesabı sessize al'],
    ar: ['كتم', 'كتم هذا الحساب'],
    hi: ['mute karo', 'इस खाता को म्यूट करें'],
    id: ['bisukan', 'bisukan akun ini', 'bisukan pengguna ini'],
    ms: ['senyapkan', 'senyapkan akaun ini'],
    th: ['ปิดเสียง', 'ปิดเสียงบัญชีนี้'],
    vi: ['tắt tiếng', 'tắt tiếng tài khoản này'],
    ja: ['ミュート', 'このアカウントをミュート'],
    ko: ['뮤트', '이 계정을 뮤트'],
    zhHans: ['静音', '静音此帐户', '静音此賬戶'],
    zhHant: ['靜音', '靜音此帳戶']
  };
  const BLOCK_TRANSLATIONS = {
    en: ['block', 'block this account', 'block this user'],
    es: ['bloquear', 'bloquear a este usuario'],
    fr: ['bloquer', 'bloquer ce compte'],
    de: ['blockieren', 'diesen account blockieren'],
    it: ['blocca', 'blocca questo account'],
    pt: ['bloquear', 'bloquear esta conta'],
    nl: ['blokkeren', 'blokkeer deze account'],
    pl: ['zablokuj', 'zablokuj to konto'],
    cs: ['blokovat', 'blokovat tento ucet', 'blokovat tento účet'],
    sk: ['blokovať', 'zablokovat tento ucet', 'zablokovať tento účet'],
    ru: ['заблокировать', 'заблокировать этот аккаунт'],
    uk: ['заблокувати', 'заблокувати цей акаунт'],
    tr: ['engelle', 'bu hesabi engelle', 'bu hesabı engelle'],
    ar: ['حظر', 'حظر هذا الحساب'],
    hi: ['block karo', 'इस खाता को ब्लॉक करें'],
    id: ['blokir', 'blokir akun ini'],
    ms: ['sekat', 'sekat akaun ini'],
    th: ['บล็อก', 'บล็อกบัญชีนี้'],
    vi: ['chặn', 'chặn tài khoản này'],
    ja: ['ブロック', 'このアカウントをブロック'],
    ko: ['차단', '이 계정을 차단'],
    zhHans: ['屏蔽', '屏蔽此帐户', '屏蔽此賬戶'],
    zhHant: ['封鎖', '封鎖此帳戶']
  };
  const ACTION_PATTERNS = {
    [ACTION_TYPES.NOT_INTERESTED]: buildMenuPatterns(NOT_INTERESTED_TRANSLATIONS),
    [ACTION_TYPES.MUTE]: buildMenuPatterns(MUTE_TRANSLATIONS),
    [ACTION_TYPES.BLOCK]: buildMenuPatterns(BLOCK_TRANSLATIONS)
  };
  const ACTIONS = [
    {
      key: ACTION_TYPES.NOT_INTERESTED,
      label: 'Not interested',
      patterns: ACTION_PATTERNS[ACTION_TYPES.NOT_INTERESTED],
      testIdPatterns: ['notinterested', 'not_interested'],
      exclusions: [],
      iconNode: null
    },
    {
      key: ACTION_TYPES.MUTE,
      label: 'Mute',
      patterns: ACTION_PATTERNS[ACTION_TYPES.MUTE],
      testIdPatterns: ['mute'],
      exclusions: ['unmute', 'conversation', 'conversacion', 'conversacao', 'conversa', 'konversation'],
      iconNode: null
    },
    {
      key: ACTION_TYPES.BLOCK,
      label: 'Block',
      patterns: ACTION_PATTERNS[ACTION_TYPES.BLOCK],
      testIdPatterns: ['block'],
      exclusions: ['unblock', 'un block', 'un_block'],
      iconNode: null
    }
  ];
  const ACTION_MAP = ACTIONS.reduce((map, action) => {
    map[action.key] = action;
    return map;
  }, {});
  const TAB_FOR_YOU_PATTERNS = buildTabPatterns([
    'for you',
    'foryou',
    'para ti',
    'para voce',
    'para você',
    'pour vous',
    'fur dich',
    'für dich',
    'per te',
    'voor jou',
    'dla ciebie',
    'pro vas',
    'pro vás',
    'pre vas',
    'pre vás',
    'dla vas',
    'dla vás',
    'senin icin',
    'senin için',
    'untuk anda',
    'untukmu',
    'danh cho ban',
    'dành cho bạn'
  ]);
  const TAB_FOLLOWING_PATTERNS = buildTabPatterns([
    'following',
    'seguindo',
    'siguiendo',
    'suivis',
    'abonnements',
    'abonnes',
    'abonnés',
    'folgend',
    'abonnierte',
    'abonniert',
    'volgend',
    'obserwuje',
    'obserwujesz',
    'sledovani',
    'sledovanie',
    'seguiti',
    'takip edilenler',
    'takip ettiklerin'
  ]);
  const HOME_PATHS = new Set(['', '/', '/home']);

  const MENU_TIMEOUT_MS = 1500;
  const MENU_POLL_INTERVAL_MS = 40;
  const RETRY_LIMIT = 6;
  const TWEET_SELECTOR = [
    'article[data-testid="tweet"]',
    'article[data-testid^="tweet-"]',
    'article[data-testid*="tweet"]',
    'article[data-testid*="post"]'
  ].join(', ');
  const ACTION_LIKE_SELECTORS = [
    '[data-testid="like"]',
    '[data-testid="unlike"]',
    '[data-testid^="like"]',
    '[data-testid*="like"]',
    'button[aria-label*="Like"]'
  ];
  const ACTION_REPLY_SELECTORS = [
    '[data-testid="reply"]',
    '[data-testid^="reply"]',
    '[data-testid*="reply"]',
    'button[aria-label*="Reply"]'
  ];
  const ACTION_OVERFLOW_SELECTORS = [
    'div[data-testid="caret"]',
    'button[data-testid="caret"]',
    'div[data-testid="ellipsis"]',
    'button[data-testid="ellipsis"]',
    '[data-testid="tweetActionMore"]',
    '[data-testid*="overflow"]',
    '[data-testid*="more"]',
    'button[aria-label*="More"]',
    '[role="button"][aria-label*="More"]'
  ];
  const ACTION_GROUP_MIN_BUTTONS = 3;
  const LOGGER_PREFIX = '[X Not Interested]';
  const POST_VIEW_REGEX = /^\/[^/]+\/status\/\d+(?:\/.*)?$/;
  const UNAVAILABLE_LABEL = 'Not available on opened posts';

  const state = {
    observer: null,
    retries: new WeakMap(),
    pendingNodes: new Set(),
    flushScheduled: false,
    buttonsByAction: new Map()
  };

  const log = (...args) => console.log(LOGGER_PREFIX, ...args);
  const warn = (...args) => console.warn(LOGGER_PREFIX, ...args);

  ready(() => {
    log('Script ready');
    attachGlobalListeners();
    scanTweets(document);
    attachObserver();
  });

  function ready(callback) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback, { once: true });
      return;
    }
    callback();
  }

  function attachObserver() {
    if (state.observer || !document.body) {
      return;
    }
    state.observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          state.pendingNodes.add(node);
        });
      }
      scheduleFlush();
    });
    state.observer.observe(document.body, { childList: true, subtree: true });
  }

  function scheduleFlush() {
    if (state.flushScheduled) return;
    state.flushScheduled = true;
    requestAnimationFrame(flushPendingNodes);
  }

  function flushPendingNodes() {
    state.flushScheduled = false;
    if (!state.pendingNodes.size) return;
    const nodes = Array.from(state.pendingNodes);
    state.pendingNodes.clear();
    for (const node of nodes) {
      if (!node.isConnected || !(node instanceof HTMLElement)) continue;
      processAddedNode(node);
    }
  }

  function processAddedNode(node) {
    if (node.matches?.(TWEET_SELECTOR)) {
      enhanceTweet(node);
      return;
    }
    node.querySelectorAll?.(TWEET_SELECTOR).forEach(enhanceTweet);
  }

  function attachGlobalListeners() {
    document.addEventListener('click', (event) => {
      const button = event.target.closest?.(`[data-xi-button]`);
      if (!button) return;
      event.preventDefault();
      event.stopPropagation();
      if (button.disabled && button.dataset.xiUnavailable === 'true') {
        return;
      }
      handleClick(button);
    });

    document.addEventListener('keydown', (event) => {
      const button = event.target.closest?.(`[data-xi-button]`);
      if (!button) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
      }
    });
  }

  function scanTweets(root) {
    root.querySelectorAll?.(TWEET_SELECTOR).forEach(enhanceTweet);
  }

  function enhanceTweet(article) {
    if (!(article instanceof HTMLElement)) return;
    if (article.querySelector(`.${BUTTON_CLASS}`)) return;
    if (isPostView()) return;
    if (!isNotInterestedContext(article)) return;

    const actionRow = findActionRow(article);
    if (!actionRow) {
      scheduleRetry(article);
      return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = WRAPPER_CLASS;
    wrapper.dataset.xiColumn = 'true';
    for (const action of ACTIONS) {
      wrapper.appendChild(buildButton(action));
    }

    actionRow.appendChild(wrapper);
    state.retries.delete(article);
  }

  function findActionRow(article) {
    const like = findFirst(article, ACTION_LIKE_SELECTORS);
    const reply = findFirst(article, ACTION_REPLY_SELECTORS);
    const overflow = findFirst(article, ACTION_OVERFLOW_SELECTORS);

    const groups = article.querySelectorAll('[role="group"]');
    for (const group of groups) {
      if (group.contains(like) || group.contains(reply) || group.contains(overflow)) {
        return group;
      }
    }

    if (overflow?.closest('[role="group"]')) {
      return overflow.closest('[role="group"]');
    }

    const denseGroup = findDenseActionGroup(groups);
    return denseGroup || like?.closest('[role="group"]') || reply?.closest('[role="group"]') || null;
  }

  function findFirst(root, selectors) {
    for (const selector of selectors) {
      const el = root.querySelector(selector);
      if (el) return el;
    }
    return null;
  }

  function findDenseActionGroup(groups) {
    const list = Array.from(groups);
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const group = list[i];
      const buttons = group.querySelectorAll('button, [role="button"]');
      if (buttons.length >= ACTION_GROUP_MIN_BUTTONS) {
        return group;
      }
    }
    return null;
  }

  function scheduleRetry(article) {
    const attempts = state.retries.get(article) || 0;
    if (attempts >= RETRY_LIMIT) {
      warn('Giving up on tweet after retries');
      return;
    }
    state.retries.set(article, attempts + 1);
    setTimeout(() => {
      if (!article.isConnected) return;
      enhanceTweet(article);
    }, 140 * (attempts + 1));
  }

  function buildButton(action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `${BUTTON_CLASS} ${BUTTON_CLASS}--${action.key}`;
    button.dataset.xiButton = 'true';
    button.dataset.xiAction = action.key;
    button.dataset.xiLabel = action.label;
    button.setAttribute('aria-label', action.label);
    button.title = action.label;

    const iconWrapper = document.createElement('span');
    iconWrapper.className = `${BUTTON_CLASS}__icon-wrapper`;
    button.appendChild(iconWrapper);

    const label = document.createElement('span');
    label.className = `${BUTTON_CLASS}__label`;
    label.textContent = action.label;
    button.appendChild(label);

    registerActionButton(action.key, button);
    renderActionIcon(button, action);

    return button;
  }

  function registerActionButton(actionKey, button) {
    if (!state.buttonsByAction.has(actionKey)) {
      state.buttonsByAction.set(actionKey, new Set());
    }
    state.buttonsByAction.get(actionKey).add(button);
  }

  function renderActionIcon(button, action) {
    const iconWrapper = button.querySelector(`.${BUTTON_CLASS}__icon-wrapper`);
    if (!iconWrapper) return;
    iconWrapper.textContent = '';
    const icon = cloneActionIcon(action) || createDefaultIcon(action.key);
    if (icon) {
      iconWrapper.appendChild(icon);
    }
  }

  function cloneActionIcon(action) {
    if (!action?.iconNode) return null;
    return action.iconNode.cloneNode(true);
  }

  function createDefaultIcon(actionKey) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add(`${BUTTON_CLASS}__icon`);

    for (const d of getDefaultIconPaths(actionKey)) {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'currentColor');
      svg.appendChild(path);
    }
    return svg;
  }

  function getDefaultIconPaths(actionKey) {
    switch (actionKey) {
      case ACTION_TYPES.MUTE:
        return [
          'M14.5 5.5c0-.82-.93-1.28-1.6-.79L9.5 7H7c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h2.5l3.4 2.29c.67.49 1.6.03 1.6-.79V5.5z',
          'M18.28 8.22a.75.75 0 0 0-1.06 1.06l1.22 1.22-1.22 1.22a.75.75 0 1 0 1.06 1.06L19.56 11l1.22 1.22a.75.75 0 1 0 1.06-1.06L20.62 10l1.22-1.22a.75.75 0 0 0-1.06-1.06L19.56 8.94z'
        ];
      case ACTION_TYPES.BLOCK:
        return [
          'M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm6 10a5.96 5.96 0 0 1-1.016 3.318L8.682 7.016A6 6 0 0 1 18 12zm-12 0a5.96 5.96 0 0 1 1.016-3.318l8.302 8.302A6 6 0 0 1 6 12z'
        ];
      default:
        return [
          'M9.5 7c.828 0 1.5 1.119 1.5 2.5S10.328 12 9.5 12 8 10.881 8 9.5 8.672 7 9.5 7zm5 0c.828 0 1.5 1.119 1.5 2.5s-.672 2.5-1.5 2.5S13 10.881 13 9.5 13.672 7 14.5 7zM12 22.25C6.348 22.25 1.75 17.652 1.75 12S6.348 1.75 12 1.75 22.25 6.348 22.25 12 17.652 22.25 12 22.25zm0-18.5c-4.549 0-8.25 3.701-8.25 8.25s3.701 8.25 8.25 8.25 8.25-3.701 8.25-8.25S16.549 3.75 12 3.75zM8.947 17.322l-1.896-.638C7.101 16.534 8.322 13 12 13s4.898 3.533 4.949 3.684l-1.897.633c-.031-.09-.828-2.316-3.051-2.316s-3.021 2.227-3.053 2.322z'
        ];
    }
  }

  async function handleClick(button) {
    const actionKey = button.dataset.xiAction || ACTION_TYPES.NOT_INTERESTED;
    const action = ACTION_MAP[actionKey];
    if (!action) {
      warn('Unknown action for button click');
      return;
    }
    const article = button.closest?.(TWEET_SELECTOR);
    if (!article) {
      warn('Button click without containing article');
      return;
    }
    const snapshot = setBusy(button);
    try {
      await triggerMenuAction(article, action);
      showEphemeral(button, 'Done', snapshot, false);
    } catch (error) {
      warn(`Failed to trigger menu selection for ${action.label}`, error);
      showEphemeral(button, 'Retry?', snapshot, true);
    }
  }

  function setBusy(button) {
    const labelEl = button.querySelector(`.${BUTTON_CLASS}__label`);
    const fallbackLabel = button.dataset.xiLabel || BUTTON_LABEL;
    const snapshot = {
      label: labelEl?.textContent || fallbackLabel,
      minWidth: button.style.minWidth
    };
    button.style.minWidth = `${button.offsetWidth}px`;
    setButtonLabel(button, '...');
    button.disabled = true;
    button.classList.remove(`${BUTTON_CLASS}--error`);
    return snapshot;
  }

  function showEphemeral(button, text, snapshot, isError) {
    setButtonLabel(button, text);
    button.disabled = false;
    button.classList.toggle(`${BUTTON_CLASS}--error`, Boolean(isError));
    setTimeout(() => restoreButton(button, snapshot), isError ? 2000 : 1000);
  }

  function setUnavailable(button) {
    button.disabled = true;
    button.dataset.xiUnavailable = 'true';
    button.title = UNAVAILABLE_LABEL;
    setButtonLabel(button, UNAVAILABLE_LABEL);
  }

  function restoreButton(button, snapshot) {
    const fallbackLabel = button.dataset.xiLabel || BUTTON_LABEL;
    setButtonLabel(button, snapshot?.label || fallbackLabel);
    button.style.minWidth = snapshot?.minWidth || '';
    button.disabled = false;
    button.classList.remove(`${BUTTON_CLASS}--error`);
  }

  function setButtonLabel(button, text) {
    const nextLabel = text || button.dataset.xiLabel || BUTTON_LABEL;
    button.setAttribute('aria-label', nextLabel);
    const labelEl = button.querySelector(`.${BUTTON_CLASS}__label`);
    if (labelEl) {
      labelEl.textContent = nextLabel;
    } else {
      button.textContent = nextLabel;
    }
  }

  function isPostView() {
    return POST_VIEW_REGEX.test(window.location.pathname || '');
  }

  async function triggerMenuAction(article, action) {
    const overflow = findOverflow(article);
    if (!overflow) {
      throw new Error('Overflow control missing');
    }

    simulateClick(overflow);
    const menuItem = await waitForMenuItem(action);
    if (!menuItem) {
      throw new Error('Menu item not found');
    }

    simulateClick(menuItem);
    setTimeout(closeMenuIfVisible, 40);
  }

  function findOverflow(article) {
    const direct = findFirst(article, ACTION_OVERFLOW_SELECTORS);
    if (direct) return direct;

    const fallbackButtons = article.querySelectorAll('button[aria-haspopup], button[role="button"], div[role="button"]');
    for (const button of fallbackButtons) {
      const label = normalize(getCandidateLabel(button));
      if (label && matchesOverflowLabel(label)) {
        return button;
      }
    }

    return null;
  }

  function matchesOverflowLabel(label) {
    return ['more', 'more actions', 'more options', 'more reply'].some((pattern) =>
      label.includes(pattern)
    );
  }

  function simulateClick(target) {
    if (typeof target.click === 'function') {
      target.click();
      return;
    }
    target.dispatchEvent(
      new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window
      })
    );
  }

  function waitForMenuItem(action = ACTION_MAP[ACTION_TYPES.NOT_INTERESTED]) {
    return new Promise((resolve) => {
      let settled = false;
      const finish = (candidate) => {
        if (settled) return;
        settled = true;
        observer.disconnect();
        clearTimeout(timeout);
        if (candidate) {
          ensureActionIconFromMenu(candidate, action);
        }
        resolve(candidate);
      };

      const check = () => {
        const candidate = findMenuItem(action);
        if (candidate) finish(candidate);
      };

      const observer = new MutationObserver(check);
      observer.observe(document.body, { childList: true, subtree: true });
      check();

      const timeout = setTimeout(() => finish(null), MENU_TIMEOUT_MS);
    });
  }

  function findMenuItem(action = ACTION_MAP[ACTION_TYPES.NOT_INTERESTED]) {
    const items = document.querySelectorAll(
      '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]'
    );
    for (const item of items) {
      const label = normalize(getCandidateLabel(item));
      if (!label) continue;
      if (matchesMenuLabel(label, action) || matchesMenuTestId(item, action)) {
        ensureActionIconFromMenu(item, action);
        return item;
      }
    }
    return null;
  }

  function getCandidateLabel(item) {
    return (
      item.getAttribute('aria-label') ||
      item.getAttribute('data-testid') ||
      item.title ||
      item.textContent ||
      ''
    );
  }

  function matchesMenuLabel(label, action = ACTION_MAP[ACTION_TYPES.NOT_INTERESTED]) {
    if (!label) return false;
    if (action.exclusions?.some((pattern) => label.includes(pattern))) {
      return false;
    }
    return (action.patterns || []).some((pattern) => label.includes(pattern));
  }

  function matchesMenuTestId(item, action = ACTION_MAP[ACTION_TYPES.NOT_INTERESTED]) {
    const testId = normalize(item.getAttribute('data-testid'));
    if (!testId) return false;
    if (action.exclusions?.some((pattern) => testId.includes(pattern))) {
      return false;
    }
    return (action.testIdPatterns || []).some((pattern) => testId.includes(pattern));
  }

  function ensureActionIconFromMenu(menuItem, action) {
    if (action.iconNode) return;
    const icon = menuItem.querySelector('svg');
    if (!icon) return;
    action.iconNode = icon.cloneNode(true);
    refreshActionButtons(action);
  }

  function refreshActionButtons(action) {
    const buttons = state.buttonsByAction.get(action.key);
    if (!buttons) return;
    for (const button of buttons) {
      renderActionIcon(button, action);
    }
  }

  function isNotInterestedContext(article) {
    if (!isHomeTimeline()) return false;
    if (isFollowingQuery()) return false;

    const selectedTab = getSelectedTabLabel();
    if (selectedTab) {
      if (matchesAny(selectedTab, TAB_FOLLOWING_PATTERNS)) return false;
      if (matchesAny(selectedTab, TAB_FOR_YOU_PATTERNS)) return true;
    }

    const timelineLabel = getTimelineLabel(article);
    if (timelineLabel) {
      if (matchesAny(timelineLabel, TAB_FOLLOWING_PATTERNS)) return false;
      if (matchesAny(timelineLabel, TAB_FOR_YOU_PATTERNS)) return true;
    }

    return false;
  }

  function isHomeTimeline() {
    const path = window.location?.pathname || '';
    return HOME_PATHS.has(path);
  }

  function isFollowingQuery() {
    const search = (window.location?.search || '').toLowerCase();
    return search.includes('following');
  }

  function getSelectedTabLabel() {
    const tab = document.querySelector('[role="tab"][aria-selected="true"]');
    return normalize(tab?.getAttribute('aria-label') || tab?.textContent || '');
  }

  function getTimelineLabel(article) {
    const region = article?.closest?.('[role="region"][aria-label]');
    if (region) {
      return normalize(region.getAttribute('aria-label'));
    }
    const main = document.querySelector('main[aria-label]');
    return normalize(main?.getAttribute('aria-label') || '');
  }

  function matchesAny(label, patterns) {
    if (!label) return false;
    return patterns.some((pattern) => label.includes(pattern));
  }

  function buildTabPatterns(list) {
    const normalized = new Set();
    list.forEach((text) => {
      const clean = normalize(text);
      if (clean) normalized.add(clean);
    });
    return Array.from(normalized);
  }

  function buildMenuPatterns(translations = NOT_INTERESTED_TRANSLATIONS) {
    const normalized = new Set();
    Object.values(translations).forEach((phrases) => {
      phrases.forEach((phrase) => {
        const clean = normalize(phrase);
        if (clean) normalized.add(clean);
      });
    });

    return Array.from(normalized);
  }

  function normalize(value) {
    return value
      ?.toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function closeMenuIfVisible() {
    const menu = document.querySelector('[role="menu"]');
    if (!menu || menu.offsetParent === null) {
      return;
    }
    const options = { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true };
    document.body?.dispatchEvent(new KeyboardEvent('keydown', options));
    document.body?.dispatchEvent(new KeyboardEvent('keyup', options));
  }
})();
