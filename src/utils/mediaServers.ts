export type VideoServerKind = 'direct' | 'archive' | 'external';

export interface VideoServerSource {
  id: string;
  label: string;
  host: string;
  kind: VideoServerKind;
  moviePathTemplate?: string;
  tvPathTemplate?: string;
  animePathTemplate?: string;
  note: string;
}

export const DEFAULT_EXTERNAL_SERVER_ID = 'stellar-rip';

export const VIDEO_EMBED_SERVERS: VideoServerSource[] = [
  {
    id: 'direct',
    label: 'Direct MP4 Stream',
    host: 'lux.stream',
    kind: 'direct',
    note: 'Fast Range-seeking native MP4/HLS English player',
  },
  {
    id: 'archive',
    label: 'Archive Player',
    host: 'archive.org',
    kind: 'archive',
    note: 'Internet Archive built-in player via Lux gateway',
  },
  {
    id: 'stellar-rip',
    label: 'Stellar · stellar.rip',
    host: 'stellar.rip',
    kind: 'external',
    moviePathTemplate:
      'https://stellar.rip/en/watch/embed/movie/{id}?theme=ff3333&title=true&poster=true&autoPlay=false&startAt=0',
    tvPathTemplate:
      'https://stellar.rip/en/watch/embed/tv/{id}-{s}-{e}?theme=ff3333&title=true&poster=true&autoPlay=false&startAt=0&nextButton=true&autoNext=true',
    note: 'Proxied via Lux Gateway · Movies & TV with auto-next',
  },
  {
    id: 'zxcstream-cc',
    label: 'ZXCStream · zxcstream.cc',
    host: 'zxcstream.cc',
    kind: 'external',
    moviePathTemplate: 'https://zxcstream.cc/player/movie/{id}?autoplay=true',
    tvPathTemplate: 'https://zxcstream.cc/player/tv/{id}/{s}/{e}?autoplay=true',
    note: 'Proxied via Lux Gateway · Fast adaptive player',
  },
  {
    id: 'peachify-top',
    label: 'Peachify · peachify.top',
    host: 'peachify.top',
    kind: 'external',
    moviePathTemplate: 'https://peachify.top/embed/movie/{id}?accent=ff3333',
    tvPathTemplate: 'https://peachify.top/embed/tv/{id}/{s}/{e}?accent=ff3333',
    note: 'Proxied via Lux Gateway · Movies & TV',
  },
  {
    id: 'embedmaster',
    label: 'EmbedMaster · embedmaster.link',
    host: 'embedmaster.link',
    kind: 'external',
    moviePathTemplate: 'https://embedmaster.link/wy7d738p3o9st75k/movie/{id}',
    tvPathTemplate: 'https://embedmaster.link/wy7d738p3o9st75k/tv/{id}/{s}/{e}',
    note: 'Proxied via Lux Gateway · Multi-source Movies & TV',
  },
  {
    id: 'vixsrc-to',
    label: 'VixSrc · vixsrc.to',
    host: 'vixsrc.to',
    kind: 'external',
    moviePathTemplate: 'https://vixsrc.to/movie/{id}?primaryColor=ff3333',
    tvPathTemplate: 'https://vixsrc.to/tv/{id}/{s}/{e}?primaryColor=ff3333',
    note: 'Proxied via Lux Gateway · High-bitrate HD',
  },
  {
    id: 'vidcore-net',
    label: 'vidcore.net',
    host: 'vidcore.net',
    kind: 'external',
    moviePathTemplate:
      'https://vidcore.net/movie/{id}?autoPlay=true&hideServer=true&sub=en&theme=ff3333',
    tvPathTemplate:
      'https://vidcore.net/tv/{id}/{s}/{e}?autoPlay=true&nextButton=true&autoNext=true&hideServer=true&sub=en&theme=ff3333',
    note: 'Proxied via Lux Gateway · English subtitles default',
  },
  {
    id: 'vsembed-ru',
    label: 'VSEmbed · vsembed.ru',
    host: 'vsembed.ru',
    kind: 'external',
    moviePathTemplate: 'https://vsembed.ru/embed/movie/{id}',
    tvPathTemplate: 'https://vsembed.ru/embed/tv/{id}/{s}-{e}',
    note: 'Proxied via Lux Gateway · Classic Movies & TV mirror',
  },
  {
    id: 'vaplayer-ru',
    label: 'VAPlayer · vaplayer.ru',
    host: 'vaplayer.ru',
    kind: 'external',
    moviePathTemplate: 'https://vaplayer.ru/embed/movie/{id}?skin=netflix',
    tvPathTemplate: 'https://vaplayer.ru/embed/tv/{id}/{s}/{e}?skin=netflix',
    note: 'Proxied via Lux Gateway · Clean player UI',
  },
  {
    id: 'vidy-st',
    label: 'Vidy · vidy.st',
    host: 'www.vidy.st',
    kind: 'external',
    moviePathTemplate: 'https://www.vidy.st/movie/{id}?color=FFFFFF',
    tvPathTemplate:
      'https://www.vidy.st/tv/{id}/{s}/{e}?nextEpisode=true&episodeSelector=true&autoplayNextEpisode=true&color=FFFFFF',
    note: 'Proxied via Lux Gateway · Episode selector & auto-next',
  },
  {
    id: 'cinesrc-st',
    label: 'CineSrc · cinesrc.st',
    host: 'cinesrc.st',
    kind: 'external',
    moviePathTemplate: 'https://cinesrc.st/embed/movie/{id}',
    tvPathTemplate: 'https://cinesrc.st/embed/tv/{id}?s={s}&e={e}',
    note: 'Proxied via Lux Gateway · Movies & TV',
  },
  {
    id: 'cinezo-live',
    label: 'Cinezo · player.cinezo.live',
    host: 'player.cinezo.live',
    kind: 'external',
    moviePathTemplate: 'https://player.cinezo.live/embed/movie/{id}',
    tvPathTemplate: 'https://player.cinezo.live/embed/tv/{id}/{s}/{e}',
    note: 'Proxied via Lux Gateway · Movies & TV',
  },
  {
    id: 'vidzee-peak',
    label: 'Peak · vidzee.wtf (English)',
    host: 'player.vidzee.wtf',
    kind: 'external',
    moviePathTemplate: 'https://player.vidzee.wtf/embed/movie/{id}?server=peak&lang=en',
    tvPathTemplate: 'https://player.vidzee.wtf/embed/tv/{id}/{s}/{e}?server=peak&lang=en',
    note: 'Peak auto-selected in English (TMDB/IMDb ID)',
  },
  {
    id: 'vidzee',
    label: 'vidzee.wtf (English)',
    host: 'player.vidzee.wtf',
    kind: 'external',
    moviePathTemplate: 'https://player.vidzee.wtf/embed/movie/{id}?lang=en',
    tvPathTemplate: 'https://player.vidzee.wtf/embed/tv/{id}/{s}/{e}?lang=en',
    note: 'Multi-source VidZee mirror forced to English (TMDB/IMDb ID)',
  },
  {
    id: 'vidlink',
    label: 'vidlink.pro (English)',
    host: 'vidlink.pro',
    kind: 'external',
    moviePathTemplate: 'https://vidlink.pro/movie/{id}?autoplay=true&sub_file=&ds_lang=en',
    tvPathTemplate: 'https://vidlink.pro/tv/{id}/{s}/{e}?autoplay=true&ds_lang=en',
    animePathTemplate: 'https://vidlink.pro/anime/{id}/{e}/{lang}?autoplay=true',
    note: 'Clean 4K player · English default · Movies & TV',
  },
  {
    id: 'vidfast',
    label: 'vidfast.pro (English)',
    host: 'vidfast.pro',
    kind: 'external',
    moviePathTemplate: 'https://vidfast.pro/movie/{id}?autoPlay=true&lang=en',
    tvPathTemplate: 'https://vidfast.pro/tv/{id}/{s}/{e}?autoPlay=true&lang=en',
    note: 'Fast adaptive mirror · Movies & TV',
  },
  {
    id: 'cinemaos',
    label: 'cinemaos.in',
    host: 'cinemaos.in',
    kind: 'external',
    moviePathTemplate: 'https://cinemaos.in/player/{id}',
    tvPathTemplate: 'https://cinemaos.in/player/{id}/{s}/{e}',
    animePathTemplate: 'https://cinemaos.in/player/{id}',
    note: 'Multi-source mirror (TMDB/IMDb)',
  },
  {
    id: 'vidnest',
    label: 'vidnest.fun',
    host: 'vidnest.fun',
    kind: 'external',
    moviePathTemplate: 'https://vidnest.fun/movie/{id}',
    tvPathTemplate: 'https://vidnest.fun/tv/{id}/{s}/{e}',
    animePathTemplate: 'https://vidnest.fun/anime/{id}/{e}/{lang}',
    note: 'Multi-mirror Movies & TV',
  },
  {
    id: 'vidsrc-to',
    label: 'vidsrc.to (English)',
    host: 'vidsrc.to',
    kind: 'external',
    moviePathTemplate: 'https://vidsrc.to/embed/movie/{id}?ds_lang=en',
    tvPathTemplate: 'https://vidsrc.to/embed/tv/{id}/{s}/{e}?ds_lang=en',
    note: 'External embed server (TMDB/IMDb ID)',
  },
  {
    id: '2embed-cc',
    label: '2embed.cc',
    host: 'www.2embed.cc',
    kind: 'external',
    moviePathTemplate: 'https://www.2embed.cc/embed/{id}',
    tvPathTemplate: 'https://www.2embed.cc/embedtv/{id}&s={s}&e={e}',
    note: 'External embed server (TMDB/IMDb ID)',
  },
  {
    id: 'mappletv-uk',
    label: 'mappletv.uk',
    host: 'mappletv.uk',
    kind: 'external',
    moviePathTemplate: 'https://mappletv.uk/watch/movie/{id}',
    tvPathTemplate: 'https://mappletv.uk/watch/tv/{id}-{s}-{e}',
    note: 'External embed server (TMDB ID)',
  },
  {
    id: 'mapple-uk',
    label: 'mapple.uk',
    host: 'mapple.uk',
    kind: 'external',
    moviePathTemplate: 'https://mapple.uk/watch/movie/{id}',
    tvPathTemplate: 'https://mapple.uk/watch/tv/{id}-{s}-{e}',
    note: 'External embed server (TMDB ID)',
  },
  {
    id: 'mapplee-com',
    label: 'mapplee.com',
    host: 'mapplee.com',
    kind: 'external',
    moviePathTemplate: 'https://mapplee.com/watch/movie/{id}',
    tvPathTemplate: 'https://mapplee.com/watch/tv/{id}-{s}-{e}',
    note: 'External embed server (TMDB ID)',
  },
  {
    id: 'mapple-rip',
    label: 'mapple.rip',
    host: 'mapple.rip',
    kind: 'external',
    moviePathTemplate: 'https://mapple.rip/watch/movie/{id}',
    tvPathTemplate: 'https://mapple.rip/watch/tv/{id}-{s}-{e}',
    note: 'External embed server (TMDB ID)',
  },
  {
    id: 'vidrock-ru',
    label: 'vidrock.ru',
    host: 'vidrock.ru',
    kind: 'external',
    moviePathTemplate: 'https://vidrock.ru/movie/{id}',
    tvPathTemplate: 'https://vidrock.ru/tv/{id}/{s}/{e}',
    note: 'External embed server (TMDB ID)',
  },
  {
    id: 'nxsha-space',
    label: 'nxsha.space',
    host: 'nxsha.space',
    kind: 'external',
    moviePathTemplate: 'https://nxsha.space/movie/{id}',
    tvPathTemplate: 'https://nxsha.space/tv/{id}/{s}/{e}',
    note: 'External embed server (TMDB ID)',
  },
  {
    id: 'vidfast-vc',
    label: 'vidfast.vc (English)',
    host: 'vidfast.vc',
    kind: 'external',
    moviePathTemplate: 'https://vidfast.vc/movie/{id}?autoPlay=true&lang=en',
    tvPathTemplate: 'https://vidfast.vc/tv/{id}/{s}/{e}?autoPlay=true&lang=en',
    note: 'External embed server (TMDB/IMDb ID)',
  },
  {
    id: 'nontongo',
    label: 'nontongo.win',
    host: 'www.nontongo.win',
    kind: 'external',
    moviePathTemplate: 'https://www.nontongo.win/embed/movie/{id}',
    tvPathTemplate: 'https://www.nontongo.win/embed/tv/{id}/{s}/{e}',
    note: 'External embed server (TMDB/IMDb ID)',
  },
];

export function sanitizeExternalMediaId(raw: string): string {
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, '');
}

export function buildServerTargetUrl(options: {
  serverId: string;
  externalId: string;
  mediaType?: 'movie' | 'tv' | 'anime';
  season?: number;
  episode?: number;
  animeAudio?: 'sub' | 'dub';
  proxyThroughLuxGateway?: boolean;
}): { rawUrl: string | null; frameUrl: string | null; server: VideoServerSource } {
  const server =
    VIDEO_EMBED_SERVERS.find((s) => s.id === options.serverId) || VIDEO_EMBED_SERVERS[0];

  if (server.kind !== 'external') {
    return { rawUrl: null, frameUrl: null, server };
  }

  const useGateway = options.proxyThroughLuxGateway !== false;
  const cleanId = sanitizeExternalMediaId(options.externalId);
  if (!cleanId) {
    const baseHome = `https://${server.host.replace(/\/+$/, '')}`;
    const frameUrl = useGateway
      ? `/gw/https/${server.host.replace(/\/+$/, '')}`
      : baseHome;
    return { rawUrl: baseHome, frameUrl, server };
  }

  const mediaType = options.mediaType || 'movie';
  const template =
    mediaType === 'anime'
      ? server.animePathTemplate || server.tvPathTemplate || server.moviePathTemplate
      : mediaType === 'tv'
        ? server.tvPathTemplate || server.moviePathTemplate
        : server.moviePathTemplate;

  const sNum = Math.max(1, Math.floor(options.season || 1));
  const eNum = Math.max(1, Math.floor(options.episode || 1));
  const lang = options.animeAudio === 'dub' ? 'dub' : 'sub';

  const rawUrl = (template || `https://${server.host}`)
    .replace('{id}', encodeURIComponent(cleanId))
    .replace('{s}', String(sNum))
    .replace('{e}', String(eNum))
    .replace('{lang}', lang);

  let frameUrl = rawUrl;
  if (useGateway) {
    try {
      const parsed = new URL(rawUrl);
      const scheme = parsed.protocol.replace(':', '');
      frameUrl = `/gw/${scheme}/${parsed.host}${parsed.pathname}${parsed.search}`;
    } catch {
      frameUrl = rawUrl;
    }
  }

  return { rawUrl, frameUrl, server };
}
