// ═════════ Der Klapsträger: Lage und Boden der fliegenden Basis (reine Daten) ═════════
// Lokale Koordinaten: Ursprung [VX,VZ], Deck auf VY, Bug nach +z. Unterdeck 8 m tiefer
// Sie hängt hoch über der Klapsalp, hinter Klapswil: Zu sehen schon aus der Stadt, erreichbar erst mit der Bahn
const VX=-40,VY=215,VZ=1010,VU=VY-8;
const inV=(x,y,z)=>y>VY-19&&y<VY+48&&abs(x-VX)<45&&abs(z-VZ)<64;
const vBord=()=>inV(P.x,P.y,P.z),aufAlp=()=>P.z>ALZ&&!vBord();
const vFl=(x,z,y)=>max(H(x,z),aFloor(x,z,y));
