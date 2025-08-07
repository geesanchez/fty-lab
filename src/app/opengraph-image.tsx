import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'FTY LAB - Elite Soccer Training';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const { width, height } = size;
  return new ImageResponse(
    (
      <div
        style={{
          width,
          height,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          background: '#0a0a0a',
          color: 'white',
          padding: '80px',
          fontFamily: 'Inter, sans-serif',
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(184,134,11,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(184,134,11,0.15), transparent 40%)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '10px 16px',
            borderRadius: '9999px',
            background: 'rgba(184,134,11,0.15)',
            color: '#B8860B',
            fontSize: 24,
            marginBottom: 24,
          }}
        >
          Elite Soccer Training
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>FTY LAB</div>
        <div style={{ fontSize: 30, color: '#d1d5db', marginTop: 12 }}>
          Train like a pro, with a pro.
        </div>
        <div style={{ fontSize: 24, color: '#9ca3af', marginTop: 8 }}>Watsonville, CA</div>
      </div>
    ),
    { ...size }
  );
}


