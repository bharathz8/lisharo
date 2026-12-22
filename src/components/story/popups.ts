import * as T from "three";

type Surface = T.Material | T.Material[];
export interface ModelTools {
  mesh(parent:T.Object3D,g:T.BufferGeometry,m:Surface,x?:number,y?:number,z?:number):T.Mesh;
  block(parent:T.Object3D,m:Surface,w:number,h:number,d:number,x?:number,y?:number,z?:number):T.Mesh;
  mat(color:string,map?:T.Texture,sheen?:number):T.MeshStandardMaterial;
  ink(w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void):T.Texture;
  photo(name:string):T.Texture;
}

const PI=Math.PI;
function group(parent:T.Object3D,x=0,y=0,z=0) {
  const node=new T.Group();
  node.position.set(x,y,z);
  parent.add(node);
  return node;
}

export function buildScenes(book:T.Group,{mesh,block,mat,ink,photo}:ModelTools) {
  const gold=mat("#f5be64",undefined,.52);
  const ebony=mat("#351d1d",undefined,.25);
  const brass=mat("#a16433",undefined,.42);
  const ivory=mat("#fff0cf");
  const steel=mat("#cec6ac",undefined,.55);
  const walnut=mat("#85452b");
  const paper=mat("#fff6ec",photo("cotton"));
  const panel=(name:string)=>mat("#ffffff",photo(name));
  function cylinder(parent:T.Object3D,m:Surface,r:number,h:number,x:number,y:number,z:number) {
    return mesh(parent,new T.CylinderGeometry(r,r,h,48),m,x,y,z);
  }
  function print(parent:T.Object3D,name:string,w:number,h:number,x:number,y:number) {
    const tile=block(parent,panel(name),w,h,.022,x,y,.13);
    return tile;
  }
  function stamp(text:string,fg:string,bg:string) {
    return mat("#ffffff",ink(256,256,c=>{
      c.fillStyle=bg;c.fillRect(0,0,256,256);
      c.fillStyle=fg;c.font="bold 192px Georgia";c.textAlign="center";
      c.fillText(text,128,195);
    }));
  }

  // I. A cylinder seal on a bed of clay.
  const seal=group(book);
  const clay=print(seal,"stone",2.55,1.74,0,-.09);
  clay.scale.z=.21;clay.position.z=.16;
  const roller=group(seal,0,0,.73);
  roller.rotation.order="ZXY";
  roller.rotation.z=1.19;
  const carving=panel("stone");
  cylinder(roller,[carving,brass,brass],.49,1.55,0,0,0);
  for(const sign of [-1,1]) {
    for(const d of [.64,.72]) cylinder(roller,gold,.505,.031,0,d*sign,0);
    cylinder(roller,ebony,.275,.055,0,.79*sign,0);
    cylinder(roller,brass,.18,.07,0,.81*sign,0);
  }

  // II. A bamboo mould and a suspended fan of deckled stock.
  const fibre=group(book);
  print(fibre,"papermaking",2.6,1.54,0,0);
  for (let i=-8;i<=8;i++) block(fibre,walnut,.033,1.5,.038,i*.143,0,.163);
  for (const side of [-1,1]) {
    block(fibre,brass,.1,1.65,.1,1.27*side,0,.18);
    block(fibre,brass,2.62,.1,.1,0,.8*side,.18);
  }
  const stock=Array.from({length:3},(_,i)=>{
    const sheet=group(fibre,0,-.35,.23+i*.045);
    block(sheet,i===2?paper:i%2?ivory:mat("#ead1a3"),1.01,1.14,.022,0,.57);
    return sheet;
  });
  const fibres=Array.from({length:42},(_,i)=>block(fibre,i%3?ivory:gold,.012,.16,.018));

  // III. Reverse relief lifted from a printed impression.
  const relief=group(book);
  print(relief,"woodblock",2.5,1.62,0,-.19);
  const die=group(relief,0,.57,.3);
  block(die,walnut,2.28,1.45,.23,0,.73);
  block(die,panel("woodblock"),2.15,1.32,.035,0,.73,.133);
  const inkRoll=cylinder(relief,ebony,.15,1.88,0,0,.31);
  inkRoll.rotation.z=PI/2;
  for (const side of [-1,1]) cylinder(inkRoll,brass,.054,.4,0,side*1.1,0);

  // IV. Individually cast letter sorts.
  const type=group(book);
  print(type,"movable-type",3.08,1.32,0,0);
  const letters=Array.from("LISHARO",(char,i)=>{
    const tile=group(type,(i-3)*.46,-.53,.64);
    const glyph=stamp(char,"#ffe2a3","#391d18");
    block(tile,brass,.44,.6,.55);
    block(tile,[gold,gold,gold,gold,glyph,ebony],.412,.57,.03,0,0,.29);
    tile.rotation.x=.79;
    return tile;
  });

  // V. Process inks spread out from a botanical plate.
  const colour=group(book);
  const inks=["#049fc6","#cf1466","#f9c32c","#251d22"];
  const petals=inks.map((hex,i)=>{
    const holder=group(colour,(i-1.5)*.66,-.6,.08);
    const disc=cylinder(holder,mat(hex),.43,.06,0,0,0);
    disc.rotation.x=PI/2;
    const rim=mesh(holder,new T.TorusGeometry(.43,.012,6,48),gold);
    rim.position.z=.034;
    const cap=stamp("CMYK"[i],"#fff6d9",hex);
    mesh(holder,new T.PlaneGeometry(.32,.32),cap,0,0,.033);
    return holder;
  });
  const drops=Array.from({length:48},(_,i)=>mesh(colour,new T.SphereGeometry(.026+i%4*.009,10,8),mat(inks[i%4])));

  // VI. Two steel cylinders and a moving proof.
  const press=group(book);
  const proof=print(press,"colour-litho",1.95,1.8,0,-.48);
  const drums=[.47,1.04].map((z,i)=>{
    const drum=cylinder(press,i?steel:ebony,.28,2.32,0,.22,z);
    drum.rotation.order="ZXY";
    drum.rotation.z=PI/2;
    for (const sign of [-1,1]) {
      cylinder(drum,gold,.293,.074,0,sign*1.09,0);
      cylinder(drum,brass,.13,.27,0,sign*1.22,0);
    }
    block(drum,brass,.018,2.08,.02,0,0,.277);
    return drum;
  });
  for (const sign of [-1,1]) {
    block(press,ebony,.24,.86,1.55,1.31*sign,.22,.78);
    block(press,gold,.27,.91,.09,1.31*sign,.22,1.57);
    block(press,brass,.42,1.3,.16,sign*1.31,.22,.08);
  }

  // VII. The studio's stationery and a lacquered pen stand in for a portrait.
  const desk=group(book);
  print(desk,"corporate-stationery",2.34,1.51,-.08,-.18).rotation.z=-.12;
  const pen=group(desk,-.91,-.21,.24);
  pen.rotation.z=-.64;
  cylinder(pen,ebony,.083,1.52,0,0,0);
  for (const y of [-.75,.25,.32,.74]) cylinder(pen,gold,.089,.048,0,y,0);
  mesh(pen,new T.ConeGeometry(.072,.32,20),gold,0,-.91,0).rotation.z=PI;

  // VIII. Flecks of gilt paper gather into the folded L mark.
  const signature=group(book);
  const outline = new Path2D("M2 9 10 5v29l26-11v7L10 41l-8-4z M13 5 20 2v24l-7 4z M23 8l7-3v16l-7 3z M13 43l23-10v3l-16 7z");
  const mask=document.createElement("canvas").getContext("2d")!;
  const chips:{x:number;y:number}[]=[];
  for (let y=1;y<=43;y+=.75) for (let x=1;x<=37;x+=.75) {
    if(mask.isPointInPath(outline,x,y)) chips.push({x:(x-19)*.038,y:(22-y)*.038});
  }
  const flakes = new T.InstancedMesh(new T.BoxGeometry(.029,.029,.027),gold,chips.length);
  flakes.frustumCulled=false;
  flakes.castShadow=true;
  signature.add(flakes);
  const transform = new T.Object3D();
  const crest = group(signature,0,-.81,.91);
  crest.rotation.x=1.11;
  const paths = [
    [[2,9],[10,5],[10,34],[36,23],[36,30],[10,41],[2,37]],
    [[13,5],[20,2],[20,26],[13,30]],
    [[23,8],[30,5],[30,21],[23,24]],
    [[13,43],[36,33],[36,36],[20,43]]
  ];
  paths.forEach(points=>{
    const shape = new T.Shape(points.map(([x,y])=>new T.Vector2((x-19)*.038,(22-y)*.038)));
    mesh(crest,new T.ExtrudeGeometry(shape,{depth:.045,bevelSegments:2,bevelSize:.012,bevelThickness:.012}),gold);
  });
  return [
    {group:seal,update:(p:number,t:number,d:number)=>{
      roller.position.y=-.2+Math.sin(t*.6)*.17;
      roller.rotation.y=roller.position.y*2+d*5;
    }},
    {group:fibre,update:(p:number,t:number)=>{
      stock.forEach((s,i)=>{s.rotation.x=.2+i*.04;s.rotation.z=(i-1)*(.27+.04*Math.sin(t*.65))*p});
      fibres.forEach((f,i)=>{
        const a=i*2.4+t*.31;
        f.position.set(Math.cos(a)*(1.96-p*.55),Math.sin(a)*.76,.25+Math.sin(i+t*.9)*.33+.59);
        f.rotation.set(a,i*.42,a*3);
      });
    }},
    {group:relief,update:(p:number,t:number)=>{
      die.rotation.x=p*(.53+Math.sin(t*.7)*.13);
      die.position.z=.22+.18*Math.cos(t*.7);
      inkRoll.position.y=-.5+Math.sin(t*.7)*.31;
    }},
    {group:type,update:(p:number,t:number)=>{
      letters.forEach((l,i)=>{
        const spread=(1-p)*(1+i%3);
        l.position.z=.66+spread+.09*Math.sin(t*1.5+i*.72);
        l.position.x=(i-3)*(.46+spread*.17);
        l.rotation.y=spread*1.24;
      });
    }},
    {group:colour,update:(p:number,t:number)=>{
      petals.forEach((h,i)=>{h.position.z=.38+.16*Math.cos(t+i);h.rotation.x=.65;h.position.x=(i-1.5)*.91*p});
      drops.forEach((drop,i)=>{
        const a=(t*.34+i*.173)%1;
        drop.position.set((i%4-1.5)*(.98+.5*a),-.48+a*1.12, .34+1.35*Math.sin(PI*a));
        drop.scale.setScalar(Math.sin(PI*a));
      });
    }},
    {group:press,update:(p:number,t:number)=>{
      drums.forEach((drum,i)=>{drum.rotation.y=t*(i?1:-1)*1.35});
      proof.position.y=-.32-.36*Math.sin(t*.83);
      proof.rotation.x=-.22;proof.position.z=.27;
    }},
    {group:desk,update:(p:number,t:number)=>{
      pen.rotation.x=.29+.11*Math.sin(t);
      pen.position.z=.53+.04*Math.sin(t);
    }},
    {group:signature,update:(p:number,t:number,d:number)=>{
      const spread=(1-p)*2.65+Math.max(0,-d)*3;
      crest.visible=spread<.045;
      flakes.visible=!crest.visible;
      if (crest.visible) {
        crest.rotation.y=.11*Math.sin(t);
        return;
      }
      chips.forEach(({x,y},i)=>{
        const a=i*2.4+spread*2;
        transform.position.set(x+spread*Math.sin(a),-.81+y*.44+spread*Math.cos(a),.91+y*.89+spread*(i%7)/7);
        transform.rotation.set(1.11+spread,spread*Math.sin(a),spread);
        transform.scale.z=1+.24*Math.sin(t*2+i*.034);
        transform.updateMatrix();
        flakes.setMatrixAt(i,transform.matrix);
      });
      flakes.instanceMatrix.needsUpdate=true;
    }}
  ];
}
