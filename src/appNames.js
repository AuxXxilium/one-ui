import { hueOf } from './components/Shares.jsx';

// Self-hosted apps: the picture, the colour and the proper name of one, by the
// name or the image of its container, or by the address it is reached at. The
// same on every page and in every app.

// A glyph of one-ui by what the name or the image says; the first that fits.
const GLYPHS = [
  [/postgres|mysql|mariadb|mongo|redis|valkey|influx|\bdb\b|database|elastic|memcached/, 'database'],
  [/jellyfin|plex|emby|kodi|tautulli|sonarr|radarr|bazarr|overseerr|jellyseerr|seerr|movie|video/, 'film'],
  [/immich|photo|piwigo|lychee|image-?proxy/, 'image'],
  [/navidrome|music|lidarr|audiobook|spotify/, 'music'],
  [/paperless|docs?\b|bookstack|wiki|note|trilium|joplin|stirling|calibre|kavita|komga|pdf/, 'fileText'],
  [/vaultwarden|bitwarden|keycloak|authelia|authentik|password/, 'key'],
  [/adguard|pi-?hole|unbound|crowdsec|fail2ban/, 'shieldCheck'],
  [/home-?assistant|homeassistant|homebridge|openhab|node-?red|zigbee|mosquitto|mqtt|esphome/, 'main'],
  [/arc-game|minecraft|valheim|terraria|palworld|steam|factorio|satisfactory/, 'gamepad'],
  [/frigate|zoneminder|camera|motioneye/, 'camera'],
  [/wireguard|vpn|tailscale|headscale|gluetun/, 'shield'],
  [/nginx|traefik|caddy|proxy|cloudflared|swag|wordpress|ghost|web\b/, 'globe'],
  [/gitea|forgejo|gitlab|\bgit\b/, 'git'],
  [/nextcloud|seafile|syncthing|filebrowser|samba|minio|owncloud/, 'folderShare'],
  [/torrent|deluge|transmission|nzb|sabnzbd|aria2|metube|prowlarr|jackett|download/, 'download'],
  [/grafana|prometheus|netdata|uptime|influxdb|monitor|glances|scrutiny|speedtest/, 'activity'],
  [/ollama|open-?webui|whisper|stable-?diffusion|comfy|\bai\b/, 'sparkles'],
  [/portainer|watchtower|dockge|code-?server|jenkins/, 'terminal'],
  [/mail|smtp|postfix/, 'mail'],
  [/tvheadend|iptv|threadfin/, 'tv'],
  [/restic|duplicati|borg|kopia|backup/, 'backup'],
  [/calendar|radicale|baikal/, 'calendar'],
  [/homepage|homarr|heimdall|dashy|organizr/, 'apps'],
];

export const glyphOf = (...words) => {
  const hits = words.filter(Boolean).map((w) => String(w).toLowerCase());
  for (const w of hits) { const g = GLYPHS.find(([re]) => re.test(w)); if (g) return g[1]; }
  return 'package';
};

// An image by its own name; "vaultwarden/server" is Vaultwarden, not a server.
export const imageName = (repo) => { const p = String(repo || '').split('/'); const n = p.pop(); return /^(server|app|web|core|docker|image|main|backend|frontend|engine)$/i.test(n) && p.length ? p.pop() : n; };

// The same name has the same colour on every page.
export const hueFor = (name) => hueOf([...String(properName(name) || name || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) % 7);

// Known apps by their proper name, whatever the case and the dashes. Only where
// the whole name is that of the app: a project "photos" stays "photos".
const KNOWN = Object.fromEntries(['Actual Budget', 'AdGuard Home', 'Audiobookshelf', 'Authelia', 'authentik', 'Bazarr', 'BookStack', 'Calibre-Web', 'changedetection.io', 'Deluge', 'Dockge', 'DokuWiki', 'Duplicati', 'Emby', 'ESPHome', 'FreshRSS', 'Frigate', 'Gitea', 'GitLab', 'Glances', 'Grafana', 'Heimdall', 'Home Assistant', 'Homarr', 'Homebridge', 'Homepage', 'Immich', 'InfluxDB', 'IT-Tools', 'Jackett', 'Jellyfin', 'Jellyseerr', 'Joplin', 'Kavita', 'Keycloak', 'Komga', 'Lidarr', 'MariaDB', 'Mealie', 'Memcached', 'MinIO', 'MongoDB', 'Mosquitto', 'MySQL', 'Navidrome', 'Netdata', 'Nextcloud', 'nginx', 'Nginx Proxy Manager', 'Node-RED', 'Ollama', 'Open WebUI', 'Overseerr', 'Paperless-ngx', 'Pi-hole', 'Piwigo', 'Portainer', 'PostgreSQL', 'Prometheus', 'Prowlarr', 'qBittorrent', 'Radarr', 'Redis', 'SABnzbd', 'Scrutiny', 'Seafile', 'Sonarr', 'Stirling-PDF', 'Syncthing', 'Tailscale', 'Tautulli', 'Traefik', 'Transmission', 'Trilium', 'Uptime Kuma', 'Valkey', 'Vaultwarden', 'Watchtower', 'wg-easy', 'WordPress', 'Zigbee2MQTT']
  .map((n) => [n.toLowerCase().replace(/[^a-z0-9]/g, ''), n]).concat([['adguard', 'AdGuard Home'], ['paperless', 'Paperless-ngx'], ['plex', 'Plex'], ['plexmediaserver', 'Plex'], ['pms', 'Plex'], ['pmsdocker', 'Plex'], ['postgres', 'PostgreSQL'], ['mongo', 'MongoDB'], ['npm', 'Nginx Proxy Manager'], ['stirling', 'Stirling-PDF'], ['stirlingpdf', 'Stirling-PDF'], ['bitwarden', 'Bitwarden'], ['uptimekuma', 'Uptime Kuma']]));
export const properName = (s) => { const k = String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); return Object.prototype.hasOwnProperty.call(KNOWN, k) ? KNOWN[k] : ''; };
