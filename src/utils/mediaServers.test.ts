import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_EXTERNAL_SERVER_ID,
  VIDEO_EMBED_SERVERS,
  buildServerTargetUrl,
  sanitizeExternalMediaId,
} from './mediaServers.ts';

test('DEFAULT_EXTERNAL_SERVER_ID defaults to stellar-rip and always tunnels through /gw/ by default', () => {
  assert.equal(DEFAULT_EXTERNAL_SERVER_ID, 'stellar-rip');
  const resolved = buildServerTargetUrl({
    serverId: DEFAULT_EXTERNAL_SERVER_ID,
    externalId: '550',
    mediaType: 'movie',
  });
  assert.equal(
    resolved.rawUrl,
    'https://stellar.rip/en/watch/embed/movie/550?theme=ff3333&title=true&poster=true&autoPlay=false&startAt=0',
  );
  assert.equal(
    resolved.frameUrl,
    '/gw/https/stellar.rip/en/watch/embed/movie/550?theme=ff3333&title=true&poster=true&autoPlay=false&startAt=0',
  );

  const tv = buildServerTargetUrl({
    serverId: DEFAULT_EXTERNAL_SERVER_ID,
    externalId: '1399',
    mediaType: 'tv',
    season: 2,
    episode: 5,
  });
  assert.equal(
    tv.rawUrl,
    'https://stellar.rip/en/watch/embed/tv/1399-2-5?theme=ff3333&title=true&poster=true&autoPlay=false&startAt=0&nextButton=true&autoNext=true',
  );
  assert.ok(tv.frameUrl?.startsWith('/gw/https/stellar.rip/'));
});

test('VIDEO_EMBED_SERVERS includes all 11 newly added user movie/TV sources plus Direct and Archive', () => {
  const ids = new Set(VIDEO_EMBED_SERVERS.map((s) => s.id));
  for (const expectedId of [
    'direct',
    'archive',
    'stellar-rip',
    'zxcstream-cc',
    'peachify-top',
    'embedmaster',
    'vixsrc-to',
    'vidcore-net',
    'vsembed-ru',
    'vaplayer-ru',
    'vidy-st',
    'cinesrc-st',
    'cinezo-live',
    'vidzee-peak',
    'vidlink',
    'vidfast',
  ]) {
    assert.ok(ids.has(expectedId), `Expected server id ${expectedId} to be registered`);
  }
});

test('buildServerTargetUrl generates exact Movie & TV URLs for all 11 new servers proxied via /gw/https/', () => {
  const cases: Array<{
    id: string;
    expectedMovie: string;
    expectedTv: string;
  }> = [
    {
      id: 'stellar-rip',
      expectedMovie:
        'https://stellar.rip/en/watch/embed/movie/550?theme=ff3333&title=true&poster=true&autoPlay=false&startAt=0',
      expectedTv:
        'https://stellar.rip/en/watch/embed/tv/1399-2-5?theme=ff3333&title=true&poster=true&autoPlay=false&startAt=0&nextButton=true&autoNext=true',
    },
    {
      id: 'zxcstream-cc',
      expectedMovie: 'https://zxcstream.cc/player/movie/550?autoplay=true',
      expectedTv: 'https://zxcstream.cc/player/tv/1399/2/5?autoplay=true',
    },
    {
      id: 'peachify-top',
      expectedMovie: 'https://peachify.top/embed/movie/550?accent=ff3333',
      expectedTv: 'https://peachify.top/embed/tv/1399/2/5?accent=ff3333',
    },
    {
      id: 'embedmaster',
      expectedMovie: 'https://embedmaster.link/wy7d738p3o9st75k/movie/550',
      expectedTv: 'https://embedmaster.link/wy7d738p3o9st75k/tv/1399/2/5',
    },
    {
      id: 'vixsrc-to',
      expectedMovie: 'https://vixsrc.to/movie/550?primaryColor=ff3333',
      expectedTv: 'https://vixsrc.to/tv/1399/2/5?primaryColor=ff3333',
    },
    {
      id: 'vidcore-net',
      expectedMovie:
        'https://vidcore.net/movie/550?autoPlay=true&hideServer=true&sub=en&theme=ff3333',
      expectedTv:
        'https://vidcore.net/tv/1399/2/5?autoPlay=true&nextButton=true&autoNext=true&hideServer=true&sub=en&theme=ff3333',
    },
    {
      id: 'vsembed-ru',
      expectedMovie: 'https://vsembed.ru/embed/movie/550',
      expectedTv: 'https://vsembed.ru/embed/tv/1399/2-5',
    },
    {
      id: 'vaplayer-ru',
      expectedMovie: 'https://vaplayer.ru/embed/movie/550?skin=netflix',
      expectedTv: 'https://vaplayer.ru/embed/tv/1399/2/5?skin=netflix',
    },
    {
      id: 'vidy-st',
      expectedMovie: 'https://www.vidy.st/movie/550?color=FFFFFF',
      expectedTv:
        'https://www.vidy.st/tv/1399/2/5?nextEpisode=true&episodeSelector=true&autoplayNextEpisode=true&color=FFFFFF',
    },
    {
      id: 'cinesrc-st',
      expectedMovie: 'https://cinesrc.st/embed/movie/550',
      expectedTv: 'https://cinesrc.st/embed/tv/1399?s=2&e=5',
    },
    {
      id: 'cinezo-live',
      expectedMovie: 'https://player.cinezo.live/embed/movie/550',
      expectedTv: 'https://player.cinezo.live/embed/tv/1399/2/5',
    },
  ];

  for (const c of cases) {
    const m = buildServerTargetUrl({
      serverId: c.id,
      externalId: '550',
      mediaType: 'movie',
    });
    assert.equal(m.rawUrl, c.expectedMovie, `${c.id} movie URL mismatch`);
    assert.ok(m.frameUrl?.startsWith('/gw/https/'), `${c.id} movie must proxy via /gw/`);

    const tv = buildServerTargetUrl({
      serverId: c.id,
      externalId: '1399',
      mediaType: 'tv',
      season: 2,
      episode: 5,
    });
    assert.equal(tv.rawUrl, c.expectedTv, `${c.id} TV URL mismatch`);
    assert.ok(tv.frameUrl?.startsWith('/gw/https/'), `${c.id} TV must proxy via /gw/`);
  }
});

test('sanitizeExternalMediaId strips unsafe characters', () => {
  assert.equal(sanitizeExternalMediaId('  tt12345/?<script> '), 'tt12345script');
  assert.equal(sanitizeExternalMediaId('550'), '550');
});
