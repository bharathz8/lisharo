import * as T from "three";
import type { ModelTools } from "./popups";

const images = ["stone", "papermaking", "woodblock", "movable-type", "colour-litho",
  "digital-press", "wedding-invitations", "foil"];

// A single two-sided print stays with the reader from cover to cover.
// Exchange the impression while the embossed back faces the camera.
export function travellingSheet(world:T.Object3D, {mesh,photo,mat,ink}:ModelTools) {
  const columns = 32, rows = 18;
  const surface = new T.PlaneGeometry(1,1,columns,rows);
  const count = surface.index!.count;
  surface.clearGroups();
  surface.addGroup(0,count,0);
  surface.addGroup(0,count,1);
  const front = mat("#ffffff");
  front.side = T.FrontSide;
  front.roughness = 1;
  const reverse = mat("#fffaf3");
  const stock = photo("cotton");
  reverse.side = T.BackSide;
  const sheet = mesh(world,surface,[front,reverse]);
  sheet.frustumCulled = false;
  const sources = images.map(photo);
  const prints = new Map<number,T.Texture>();
  function mountedPrint(index:number) {
    const source = sources[index].image as HTMLImageElement | undefined;
    if (!source?.naturalWidth) return null;
    if (!prints.has(index)) {
      prints.set(index,ink(768,768,c=>{
        c.fillStyle="#fff4da";
        c.fillRect(0,0,768,768);
        const h = 704*source.naturalHeight/source.naturalWidth;
        c.drawImage(source,32,384-h/2,704,h);
        c.strokeStyle="#b48c4d";
        c.lineWidth=2;
        c.strokeRect(23,375-h/2,722,h+18);
      }));
    }
    return prints.get(index)!;
  }
  return (progress:number, span:number, stacked:boolean, seconds:number, clearance:number) => {
    const chapter = Math.round(progress);
    const phase = progress%1;
    const arc = Math.sin(phase*Math.PI)**2;
    const cover = 1-T.MathUtils.smoothstep(Math.min(progress,9-progress),0,1);
    const index = T.MathUtils.clamp(chapter-1,0,7);
    if (!reverse.map && stock.image) {
      reverse.map = ink(512,512,c=>{
        c.translate(512,0);
        c.scale(-1,1);
        c.drawImage(stock.image as HTMLImageElement,-192,0,896,512);
        c.strokeStyle="#a87537";
        c.lineWidth=2;
        c.strokeRect(15,15,482,482);
      });
      reverse.needsUpdate=true;
    }
    const image = mountedPrint(index);
    if (image && front.map!==image) {
      front.map=image;
      front.needsUpdate=true;
    }

    // Lift off the spine, sweep across the gap between the paragraphs,
    // then return to the stand at the back of the open spread.
    const space = T.MathUtils.smoothstep(clearance,.135,.28);
    const sweep = (stacked ? .21 : .29+.39*space)*span;
    const tuck = cover*(1-arc);
    const drift = Math.sin(seconds*.65)*.018;
    sheet.position.set(
      -sweep*arc - (stacked ? .7 : 1.25)*tuck,
      .99*(1-arc) + .26*Math.sin(phase*2*Math.PI)*arc - 1.94*tuck + drift,
      .18 + 2.95*arc + .97*cover
    );
    const spin = T.MathUtils.smoothstep(phase,.09,.91);
    const angle = progress<1 ? Math.PI*(1+spin*spin*spin)
      : progress>8 ? Math.PI*(1-(1-spin)**3) : 2*Math.PI*spin;
    sheet.rotation.set(-.13+.47*arc,angle+.08*(1-arc),-.04+.39*cover-.52*Math.sin(phase*2*Math.PI)*arc,"ZXY");
    sheet.scale.setScalar(2.35-1.1*arc-1.38*tuck);
    const pos=surface.attributes.position;
    for(let y=0;y<=rows;y++) {
      const v=y/rows-.5;
      let px=0,pz=0;
      for(let x=0;x<=columns;x++) {
        const u=x/columns-.5;
        const bend=.16*u+arc*(1.19*Math.sin(u*4.6+phase*6.28+v*.85)+v*.43);
        if (x) {
          px+=Math.cos(bend)/columns;
          pz+=Math.sin(bend)/columns;
        }
        pos.setXYZ(y*(columns+1)+x,px-.5,-v,pz-.18*arc*Math.cos(phase*6.28));
      }
    }
    pos.needsUpdate=true;
    surface.computeVertexNormals();
  };
}
