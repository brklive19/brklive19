/* BRKLIVE19 multi-user path layer — staging only.
 * Does not write data. Keep legacy root paths untouched during migration.
 */
(function (global) {
  'use strict';
  function safeId(value) {
    const id = String(value == null ? '' : value).trim();
    if (!id || /[.#$\[\]/]/.test(id)) throw new Error('Invalid Firebase path segment');
    return id;
  }
  function userRoot(uid) { return 'users/' + safeId(uid); }
  const api = Object.freeze({
    root: userRoot,
    tournaments: uid => userRoot(uid) + '/tournaments',
    matches: uid => userRoot(uid) + '/matches',
    players: uid => userRoot(uid) + '/players',
    cricketMatchScore: (uid, matchId) => userRoot(uid) + '/cricket/liveScoreByMatch/' + safeId(matchId),
    cricketLive: uid => userRoot(uid) + '/cricket/liveScore',
    footballLive: (uid, matchId) => userRoot(uid) + '/football/live/' + safeId(matchId),
    footballPenalty: (uid, matchId) => userRoot(uid) + '/football/penaltyShootout/' + safeId(matchId),
    themes: uid => userRoot(uid) + '/settings/themes',
    publishedOverlays: uid => userRoot(uid) + '/publishedOverlays',
    migration: uid => userRoot(uid) + '/migration'
  });
  global.BRKLIVE19MultiUserPaths = api;
})(window);
