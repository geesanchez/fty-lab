import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'FTY LAB - Elite Soccer Training in Watsonville, CA';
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
          flexDirection: 'row',
          background: '#000000',
          color: 'white',
          fontFamily: 'Inter, system-ui, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Animated gradient background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(ellipse 80% 60% at 10% 40%, rgba(184,134,11,0.3), transparent 50%), radial-gradient(ellipse 60% 80% at 90% 60%, rgba(184,134,11,0.2), transparent 50%)',
          }}
        />

        {/* Geometric accent */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            border: '2px solid rgba(184,134,11,0.2)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -50,
            left: -50,
            width: 200,
            height: 200,
            background: 'rgba(184,134,11,0.1)',
            borderRadius: '50%',
          }}
        />

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '60px 80px',
            flex: 1,
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 16px',
              borderRadius: '9999px',
              background: 'rgba(184,134,11,0.15)',
              border: '1px solid rgba(184,134,11,0.3)',
              color: '#B8860B',
              fontSize: 18,
              fontWeight: 600,
              marginBottom: 24,
              alignSelf: 'flex-start',
            }}
          >
            <span style={{ fontSize: 20 }}>⚽</span>
            Elite Soccer Training
          </div>

          {/* Main headline */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              marginBottom: 16,
            }}
          >
            FTY LAB
          </div>

          {/* Tagline with gold accent */}
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              marginBottom: 8,
              display: 'flex',
              gap: 8,
            }}
          >
            <span style={{ color: '#ffffff' }}>Train like a pro.</span>
            <span style={{ color: '#B8860B' }}>With a pro.</span>
          </div>

          {/* Location */}
          <div
            style={{
              fontSize: 20,
              color: '#9ca3af',
              marginTop: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span>📍</span>
            Watsonville, CA
          </div>

          {/* Stats row */}
          <div
            style={{
              display: 'flex',
              gap: 32,
              marginTop: 32,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: '#B8860B' }}>Ages 5-18</span>
              <span style={{ fontSize: 14, color: '#6b7280' }}>All Skill Levels</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: '#B8860B' }}>Year-Round</span>
              <span style={{ fontSize: 14, color: '#6b7280' }}>Indoor Training</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: '#B8860B' }}>Pro Coaches</span>
              <span style={{ fontSize: 14, color: '#6b7280' }}>International Experience</span>
            </div>
          </div>
        </div>

        {/* Right side accent bar */}
        <div
          style={{
            width: 8,
            height: '100%',
            background: 'linear-gradient(180deg, #B8860B 0%, rgba(184,134,11,0.3) 100%)',
            position: 'absolute',
            right: 0,
          }}
        />
      </div>
    ),
    { ...size }
  );
}


