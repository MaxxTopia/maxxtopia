/**
 * The one site-facing source of release truth.
 *
 * Product release CI writes the six imported JSON records. The products that
 * publish outside that workflow are verified against their public manifests
 * and live download endpoints here. Product cards and receipts must read this
 * registry rather than carrying their own version or installer literals.
 */
import dmRelease from './discordmaxxer-release.json';
import omRelease from './optimizationmaxxing-release.json';
import cmRelease from './clipmaxxer-release.json';
import dpRelease from './dropmaxxer-release.json';
import amRelease from './aimmaxxer-release.json';
import vmRelease from './viewmaxxing-release.json';

export type ReleaseRecord = {
  version: string | null;
  installerUrl: string | null;
  releasePageUrl: string | null;
  publishedAt: string | null;
  source: 'release-ci' | 'public-manifest' | 'public-site' | 'web';
  desktopBeta?: DesktopBetaRelease;
  androidBox?: AndroidBoxRelease;
};

export type DesktopBetaRelease = {
  version: string;
  installerUrl: string;
  releasePageUrl: string;
  manifestUrl: string;
};

export type AndroidBoxRelease = {
  /** Stable Maxxtopia route that forwards to the current public APK artifact. */
  downloadUrl: string;
  /** Short address that is practical to type into Downloader on a TV box. */
  shortUrl: string;
  releasePageUrl: string;
};

type SyncedRelease = Pick<ReleaseRecord, 'version' | 'installerUrl' | 'releasePageUrl' | 'publishedAt'>;

const fromReleaseCi = (release: SyncedRelease): ReleaseRecord => ({
  ...release,
  source: 'release-ci',
});

export const releaseRegistry = {
  optimizationmaxxing: fromReleaseCi(omRelease),
  discordmaxxer: fromReleaseCi(dmRelease),
  clipmaxxer: fromReleaseCi(cmRelease),
  dropmaxxer: fromReleaseCi(dpRelease),
  aimmaxxer: fromReleaseCi(amRelease),

  // The Android source is currently ahead of the public build. Keep the
  // version that the public Maxxtopia site actually distributes until a
  // matching 0.4.107 artifact is published and live-verified.
  viewmaxxing: {
    version: vmRelease.version ?? '0.4.102',
    installerUrl: null,
    releasePageUrl: null,
    publishedAt: null,
    source: 'public-site',
    desktopBeta: {
      version: '0.1.1',
      installerUrl: 'https://github.com/dtman-gif/viewmaxxing/releases/download/v0.1.1/Viewmaxxing_0.1.1_x64-setup.exe',
      releasePageUrl: 'https://github.com/dtman-gif/viewmaxxing/releases/tag/v0.1.1',
      manifestUrl: 'https://github.com/dtman-gif/viewmaxxing/releases/latest/download/latest.json',
    },
    androidBox: {
      downloadUrl: '/viewmaxxing-apk',
      shortUrl: 'maxxtopia.com/viewmaxxing-apk',
      releasePageUrl: 'https://github.com/MaxxTopia/dt-streamz/releases/latest',
    },
  },

  adblockmaxxer: {
    version: '1.6.50',
    installerUrl: 'https://dl.maxxtopia.com/adblockmaxxer-chrome-v1.6.50.zip?v=1.6.50',
    releasePageUrl: null,
    publishedAt: '2026-12-20T03:45:14Z',
    source: 'public-manifest',
  },

  streammaxxing: {
    version: '0.1.81',
    installerUrl:
        'https://dl.maxxtopia.com/streammaxxing/streammaxxing_0.1.81_x64-setup.exe?sha256=f6abeaff268e0054574bf2c7d225a52467e9bdeff08530966a04cb04f6bcf6c2',
    releasePageUrl: null,
    publishedAt: '2026-11-18T08:13:32Z',
    source: 'public-manifest',
  },

  snipemaxxer: {
    version: '0.3.10',
    installerUrl: 'https://dl.maxxtopia.com/snipemaxxer/Snipemaxxer-Setup-0.3.10.exe',
    releasePageUrl: null,
    publishedAt: null,
    source: 'public-manifest',
  },

  playlistmaxxing: {
    version: null,
    installerUrl: null,
    releasePageUrl: null,
    publishedAt: null,
    source: 'web',
  },

  // Public Windows portable preview. The ZIP and manifest are published on the
  // Maxxtopia release rail; the app still presents itself as a preview build.
  crosshairmaxxing: {
    version: '0.1.14',
    installerUrl: 'https://dl.maxxtopia.com/crosshairmaxxing/CrosshairMaxxing-v0.1.14-windows-x64.zip',
    releasePageUrl: null,
    publishedAt: '2026-12-26T03:50:41Z',
    source: 'public-manifest',
  },
} satisfies Record<string, ReleaseRecord>;

export type ReleaseSlug = keyof typeof releaseRegistry;

export function releaseFor(slug: string): ReleaseRecord | null {
  return releaseRegistry[slug as ReleaseSlug] ?? null;
}

export function releaseVersion(release: ReleaseRecord | null): string {
  if (!release?.version) return '';
  return `v${release.version.replace(/^v/i, '')}`;
}

export function installerUrlFor(slug: ReleaseSlug): string {
  const url = releaseRegistry[slug].installerUrl;
  if (!url) throw new Error(`Release registry is missing an installer URL for ${slug}`);
  return url;
}
