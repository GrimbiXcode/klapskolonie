// ═════════ Der Klapsträger: Lage und Boden der fliegenden Basis (reine Daten) ═════════
// Lokale Koordinaten: Ursprung [VX,VZ], Deck auf VY, Bug nach +z. Unterdeck 8 m tiefer
const VX=-60,VY=120,VZ=80,VU=VY-8;
const inV=(x,y,z)=>y>VY-13&&y<VY+48&&abs(x-VX)<45&&abs(z-VZ)<64;
const vFl=(x,z,y)=>max(H(x,z),aFloor(x,z,y));
