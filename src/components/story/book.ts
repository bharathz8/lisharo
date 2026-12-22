import * as T from "three";
import { travellingSheet } from "./travellingSheet";
import { buildScenes, type ModelTools } from "./popups";

const PI = Math.PI;
const smooth = (x: number, start: number, end: number) => T.MathUtils.smoothstep(x,start,end);
const width = 2.48, height = 3.36;

export function createBook(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2",{alpha:true,antialias:true});
  if (!context) return;
  const renderer = new T.WebGLRenderer({canvas,context,antialias:true,alpha:true});
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const world = new T.Scene();
  const camera = new T.OrthographicCamera(-3,3,3,-3,.1,32);
  camera.position.z = 12;
  world.add(new T.HemisphereLight(0xfff5e5,0xffd6bf,1.5));
  const light = new T.DirectionalLight(0xfff2df,2.15);
  light.position.set(-3,5,7);
  light.castShadow = true;
  light.shadow.mapSize.set(1024,1024);
  Object.assign(light.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:18});
  light.shadow.normalBias=.008;
  light.shadow.bias=-.0003;
  world.add(light);
  const rim = new T.DirectionalLight(0xffd099,1.2);
  rim.position.set(4,-1,2);
  world.add(rim);

  let disposed = false, loaded = false;
  const maps = new Set<T.Texture>();
  const materials = new Set<T.Material>();
  const geometry = new Set<T.BufferGeometry>();
  const loader = new T.TextureLoader();
  function texture(map:T.Texture) {
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    maps.add(map);
    return map;
  }
  const pictures = new Map<string,T.Texture>();
  function photo(name:string) {
    const existing=pictures.get(name);
    if (existing) return existing;
    const map=texture(loader.load("/print/"+name+".webp",()=>{
      if (disposed) return;
      if (name==="cover") loaded=true;
      wake();
    }));
    pictures.set(name,map);
    return map;
  }
  function ink(w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void) {
    const sheet=document.createElement("canvas");
    sheet.width=w; sheet.height=h;
    draw(sheet.getContext("2d")!);
    return texture(new T.CanvasTexture(sheet));
  }
  function mat(color:string, map?:T.Texture, sheen=0) {
    const m=new T.MeshStandardMaterial({color,map:map??null,metalness:sheen,roughness:.82-sheen*.65,side:T.DoubleSide});
    materials.add(m);
    return m;
  }
  function mesh(parent:T.Object3D,g:T.BufferGeometry,m:T.Material|T.Material[],x=0,y=0,z=0) {
    geometry.add(g);
    const obj=new T.Mesh(g,m);
    obj.position.set(x,y,z);
    obj.castShadow=true;obj.receiveShadow=true;
    parent.add(obj);
    return obj;
  }
  const cube=new T.BoxGeometry(1,1,1);
  function block(parent:T.Object3D,m:T.Material|T.Material[],w:number,h:number,d:number,x=0,y=0,z=0) {
    const b=mesh(parent,cube,m,x,y,z);
    b.scale.set(w,h,d);
    return b;
  }
  const tools:ModelTools={mesh,block,mat,ink,photo};
  const volume=new T.Group();
  world.add(volume);
  const left=new T.Group(),right=new T.Group();
  volume.add(left,right);
  const wine=mat("#66101f"), gilt=mat("#f4bc60",undefined,.42);
  const face=mat("#fff9f8",photo("cover"));
  face.roughness=1;
  const pageEdge=mat("#fff7e2",ink(256,128,c=>{
    for(let j=0;j<128;j++) {
      c.fillStyle="hsl(38,55%,"+(63+22*Math.sin(j*31.3))+"%)";
      c.fillRect(0,j,256,1);
    }
  }));
  const sideEdge=mat("#fff2d8",ink(128,256,c=>{
    for(let j=0;j<128;j++) {
      c.fillStyle="hsl(38,50%,"+(65+24*Math.sin(j*27.3))+"%)";
      c.fillRect(j,0,1,256);
    }
  }));
  function page(side:number) {
    return mat("#fffaf4",ink(600,800,c=>{
      const g=c.createLinearGradient(side===1?0:600,0,side===1?600:0,0);
      g.addColorStop(0,"#805737");g.addColorStop(.04,"#d8b88a");g.addColorStop(.17,"#fff0cf");g.addColorStop(1,"#ebd1a9");
      c.fillStyle=g;c.fillRect(0,0,600,800);
      c.fillStyle="rgba(92,38,8,.057)";
      for(let j=0;j<39000;j++) c.fillRect((j*431.345)%600,(j*j*.879)%800,1.35,1.35);
      c.strokeStyle="#98662f";c.lineWidth=1.6;
      for(const d of [26,33]) c.strokeRect(d,d,600-2*d,800-2*d);
      c.fillStyle="#803f28";c.textAlign="center";c.font="20px Georgia";
      c.fillText(side===1?"L I S H A R O":"T H E   A R T   O F   P R I N T",300,75);
      c.font="30px Georgia";c.fillText("❦",300,747);
      for(const x of [53,547]) for(const y of [53,747]) {
        c.beginPath();c.arc(x,y,8,0,PI*2);c.stroke();
      }
    }));
  }
  const paper=page(1),verso=page(-1);
  for (const side of [-1,1]) {
    const parent=side===1?right:left;
    const x=side*width/2;
    block(parent,wine,width+.065,height+.12,.09,x,-.005,-.24);
    block(parent,[sideEdge,sideEdge,pageEdge,pageEdge,side===1?paper:verso,wine],width,height,.195,x,0,-.099);
    for(const y of [-1.68,1.68]) block(parent,gilt,width,.012,.012,x,y,-.195);
  }
  // The front board folds onto the spread at the spine.
  const board=new T.Group();
  volume.add(board);
  block(board,[wine,wine,wine,wine,face,verso],width+.08,height+.12,.084,width/2,0,.055);
  for (const y of [-1.47,-1.37,1.37,1.47]) block(board,gilt,.09,.024,.11,.01,y,.055);
  block(board,wine,.095,height+.122,.095,.01,0,.049);
  block(right,wine,.16,.56,.018,1.93,-1.68,-.149);
  block(right,gilt,.16,.017,.019,1.93,-1.91,-.148);
  const scenes=buildScenes(volume,tools);
  const moveSheet=travellingSheet(world,tools);
  const flecks=new T.BufferGeometry();
  const coords=[];
  for(let i=0;i<150;i++) coords.push(Math.sin(i*71)*3.6,Math.cos(i*35.04)*2.9,Math.sin(i*37)*2);
  flecks.setAttribute("position",new T.Float32BufferAttribute(coords,3));
  const dust=new T.Points(flecks,new T.PointsMaterial({size:.014,transparent:true,opacity:.62,color:0xffcf86}));
  world.add(dust);
  let u=0, clearance=0, reduced=false, frame=0, last=0, seconds=0, visible=true;
  let cssWidth=0,cssHeight=0;
  function paint() {
    if (disposed || !visible || document.hidden || !loaded) return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if (!w||!h) return;
    if(w!==cssWidth||h!==cssHeight) {
      cssWidth=w;cssHeight=h;
      const ratio=Math.min(devicePixelRatio,1.8,1830/Math.max(w,h));
      renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
    }
    const closed=1-smooth(Math.min(u,9-u),0,.62);
    const angle=(1-closed)*PI;
    board.rotation.y=-angle;
    left.scale.x=Math.max(.001,-Math.cos(angle));
    left.visible=angle>PI/2;
    board.visible=closed>.001;
    const stageWidth=canvas.parentElement!.clientWidth;
    const stacked=stageWidth>=w-1;
    const extent=T.MathUtils.lerp(Math.max(5.95,4.94*stageWidth/h),Math.max(4.7,4.92*stageWidth/h),closed);
    const half=extent/2;
    camera.left=-half-(w-stageWidth)*extent/stageWidth;
    camera.right=half;
    camera.top=half*h/stageWidth;
    camera.bottom=-camera.top;
    camera.updateProjectionMatrix();
    const drift=reduced?0:Math.sin(seconds*.7);
    volume.rotation.set(-1.04+.72*closed+drift*.026,-.05-.24*closed+.04*Math.sin(u*PI),-.085-.105*closed+drift*.022,"XYZ");
    const centre=new T.Vector3(width/2*closed,0,0).applyQuaternion(volume.quaternion);
    volume.position.set(-centre.x,-centre.y-.36*(1-closed)+.04*drift,0);
    dust.rotation.z=seconds*.017+u*.22;
    const index=Math.round(u);
    moveSheet(u,extent,stacked,seconds,clearance);
    for (let i=0;i<scenes.length;i++) {
      const distance=Math.abs(u-i-1);
      const pop=1-smooth(distance,.015,.29);
      const scene=scenes[i];
      scene.group.visible=index===i+1 && pop>.001;
      if (scene.group.visible) {
        scene.group.scale.setScalar(.83*pop);
        scene.group.position.y=-.49;
        scene.group.rotation.x=(1-pop)*-.9;
        scene.update(pop,seconds,u-i-1);
      }
    }
    renderer.render(world,camera);
    if (!canvas.dataset.ready) canvas.dataset.ready="true";
  }

  function loop(now:number) {
    frame=0;
    if (disposed||reduced||!visible||document.hidden||!loaded) return;
    if(now-last>=32) {
      seconds+=Math.min(now-last,65)/1000;
      last=now;
      paint();
    }
    frame=requestAnimationFrame(loop);
  }
  function wake() {
    paint();
    if(!frame&&!reduced&&visible&&!document.hidden) frame=requestAnimationFrame(loop);
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()});
  observer.observe(canvas);
  document.addEventListener("visibilitychange",wake);
  function lost(e:Event) {e.preventDefault();visible=false;delete canvas.dataset.ready}
  function restore() {visible=true;wake()}
  canvas.addEventListener("webglcontextlost",lost);
  canvas.addEventListener("webglcontextrestored",restore);
  return {
    set(value:number,staticMode:boolean,gap:number) {
      clearance=gap;
      u=value;
      reduced=staticMode;
      if(reduced) seconds=0;
      if (!frame || reduced) wake();
    },
    dispose() {
      disposed=true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange",wake);
      canvas.removeEventListener("webglcontextlost",lost);
      canvas.removeEventListener("webglcontextrestored",restore);
      volume.traverse(obj=>{
        if (obj instanceof T.InstancedMesh) {obj.dispose();obj.geometry.dispose()}
      });
      maps.forEach(m=>m.dispose());
      materials.forEach(m=>m.dispose());
      geometry.forEach(g=>g.dispose());
      flecks.dispose();dust.material.dispose();light.shadow.dispose();
      renderer.dispose();
    }
  };
}
