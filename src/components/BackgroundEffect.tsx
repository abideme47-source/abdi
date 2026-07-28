export default function BackgroundEffect() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#F7F4EF]">
      {/* Warm Gold Soft Ambient Glow Top Left */}
      <div 
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full filter blur-[100px] opacity-[0.14] animate-blob-1"
        style={{ background: 'radial-gradient(circle, #C5A46D 0%, rgba(197,164,109,0) 70%)' }}
      />

      {/* Soft Sandstone Ambient Accent Top Right */}
      <div 
        className="absolute top-1/6 -right-32 w-[650px] h-[650px] rounded-full filter blur-[120px] opacity-[0.25] animate-blob-2"
        style={{ background: 'radial-gradient(circle, #EEE7DC 0%, rgba(238,231,220,0) 75%)' }}
      />

      {/* Deep Walnut Brown Subtle Glow Center Left */}
      <div 
        className="absolute top-1/2 -left-32 w-[600px] h-[600px] rounded-full filter blur-[120px] opacity-[0.06] animate-blob-1"
        style={{ background: 'radial-gradient(circle, #3D312A 0%, rgba(61,49,42,0) 70%)', animationDelay: '5s' }}
      />

      {/* Warm Champagne Gold Blend Bottom Right */}
      <div 
        className="absolute -bottom-40 right-1/4 w-[700px] h-[700px] rounded-full filter blur-[130px] opacity-[0.12] animate-blob-2"
        style={{ background: 'radial-gradient(circle, #C5A46D 0%, rgba(197,164,109,0) 80%)', animationDelay: '10s' }}
      />

      {/* Ultra subtle organic noise overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
}
