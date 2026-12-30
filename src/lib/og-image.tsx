import {ImageResponse} from 'next/og';
import sharp from 'sharp';

export const OG_SIZE = {width: 1200, height: 630};

const PHOTO_MAX = {width: 400, height: 360};

type OgImageOptions = {
  title: string;
  subtitle?: string;
  label?: string;
  imageUrl?: string | null;
};

/**
 * Downscales a photo to a small PNG data URL, keeping its aspect ratio so
 * banner text is not cropped. Returns null if it cannot be loaded.
 * The OG renderer cannot decode AVIF, and large files overflow its 10 MB
 * SVG parser limit.
 */
async function loadOgPhoto(url: string) {
  try {
    const res = await fetch(url, {signal: AbortSignal.timeout(8000)});
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    // Twice the display size, so the photo stays sharp.
    const {data, info} = await sharp(Buffer.from(await res.arrayBuffer()))
        .rotate()
        .resize(PHOTO_MAX.width * 2, PHOTO_MAX.height * 2, {fit: 'inside'})
        .png()
        .toBuffer({resolveWithObject: true});
    return {
      src: `data:image/png;base64,${data.toString('base64')}`,
      width: Math.round(info.width / 2),
      height: Math.round(info.height / 2),
    };
  } catch (error) {
    console.warn(`OG photo skipped: ${url}`, error);
    return null;
  }
}

export async function renderOgImage({
  title,
  subtitle,
  label = 'CITC · NCIT',
  imageUrl,
}: OgImageOptions) {
  const displayTitle =
    title.length > 72 ? `${title.slice(0, 69)}…` : title;
  const photo = imageUrl ? await loadOgPhoto(imageUrl) : null;

  return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            background: 'linear-gradient(145deg, #050A18 0%, #003d99 55%, #0052CC 100%)',
            padding: 56,
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
              paddingRight: photo ? 40 : 0,
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: '#E8F0FC',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {label}
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1.15,
                  maxWidth: photo ? 720 : 1000,
                }}
              >
                {displayTitle}
              </div>
              {subtitle ? (
              <div
                style={{
                  fontSize: 28,
                  color: 'rgba(232, 240, 252, 0.92)',
                  maxWidth: 800,
                  lineHeight: 1.35,
                }}
              >
                {subtitle.length > 120 ?
                  `${subtitle.slice(0, 117)}…` :
                  subtitle}
              </div>
            ) : null}
            </div>
            <div style={{fontSize: 22, color: 'rgba(255,255,255,0.55)'}}>
            citc.ncit.edu.np
            </div>
          </div>
          {photo ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              style={{
                borderRadius: 24,
                border: '4px solid rgba(255,255,255,0.2)',
              }}
            />
          </div>
        ) : null}
        </div>
      ),
      {...OG_SIZE},
  );
}
