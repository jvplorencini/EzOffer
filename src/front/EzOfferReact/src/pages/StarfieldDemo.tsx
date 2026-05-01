import StarfieldSection from '../layouts/StarfieldSection';

export default function StarfieldDemo() {
  return (
    <div style={{ margin: 16 }}>
      <StarfieldSection
        minHeight={420}
        style={{
          border: '1px solid #223',
          borderRadius: 8,
          background: 'radial-gradient(closest-side, #0b1220, #060a14)'
        }}
        bgProps={{ baseStars: 220, connectionChance: 0.2 }}
      >
        <div style={{ padding: 8, display: 'flex', gap: 8 }}>
          <input type="text" placeholder="Search..." />
          <button type="button">Search</button>
        </div>
      </StarfieldSection>
    </div>
  );
}
