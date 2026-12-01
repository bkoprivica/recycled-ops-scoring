import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { draws, DIAGRAM_WIDTH, DIAGRAM_HEIGHT, type DiagramKind } from "./tesla-cinematic/drawings";
import { palette } from "./tesla-cinematic/palette";
import { chapters, CINEMATIC_FPS, type Chapter } from "./tesla-cinematic/timeline";

const C = { bg: "#110f0e", gold: "#d7b46c", cyan: "#78dce4", white: "#f2e8d4", muted: "#c4bbaa" };
const serif = "Georgia, 'Times New Roman', serif";
const sans = "Arial, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Render at a fixed backing resolution, independently of Studio's preview zoom.
// A layout effect runs synchronously after each frame's React commit. No
// requestAnimationFrame, timers, observers, external assets or video loops.
const ScientificCanvas: React.FC<{kind: DiagramKind; timeMs: number; width: number}> = ({kind, timeMs, width}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(canvas.width / DIAGRAM_WIDTH, canvas.height / DIAGRAM_HEIGHT);
    draws[kind](ctx, timeMs, palette);
    ctx.restore();
  }, [kind, timeMs]);
  return <canvas ref={ref} width={1920} height={1080} role="img"
    aria-label={kind + " scientific schematic"} style={{display: "block", width, height: width * DIAGRAM_HEIGHT / DIAGRAM_WIDTH}} />;
};

const stars = Array.from({length: 92}, (_, i) => ({
  x: (i * 137.731 + 37) % 1920,
  y: (i * 89.473 + 51) % 1080,
  size: i % 11 === 0 ? 2.5 : 1.1,
  phase: i * 2.17,
}));

const Atmosphere: React.FC<{seconds: number}> = ({seconds}) => (
  <AbsoluteFill style={{background: "radial-gradient(ellipse at 65% 48%, #19242a 0%, #151718 40%, #100e0d 85%)", overflow:"hidden"}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position:"absolute", inset:0}}>
      {stars.map((s,i)=><circle key={i} cx={(s.x + seconds * (i % 3 + 1) * 0.75) % 1920} cy={s.y}
        r={s.size} fill={i % 3 ? C.gold : C.cyan} opacity={0.11 + 0.10 * (1 + Math.sin(seconds * 0.7 + s.phase))}/>)}
      <g stroke={C.gold} fill="none" opacity={0.10}>
        <ellipse cx="1320" cy="520" rx="500" ry="250" transform={`rotate(${-14 + 2 * Math.sin(seconds / 9)} 1320 520)`} />
        <ellipse cx="1320" cy="520" rx="570" ry="310" />
      </g>
    </svg>
    <div style={{position:"absolute", inset:32, border:"1px solid rgba(215,180,108,.18)", pointerEvents:"none"}} />
    <div style={{position:"absolute", inset:43, border:"1px solid rgba(215,180,108,.08)", pointerEvents:"none"}} />
  </AbsoluteFill>
);

const CinematicChapter: React.FC<{chapter: Chapter; index: number}> = ({chapter,index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;
  let start = 0;
  let shotIndex = 0;
  for (let i=0; i<chapter.shots.length-1; i++) {
    if (frame < (start + chapter.shots[i]![0]) * fps) break;
    start += chapter.shots[i]![0];
    shotIndex++;
  }
  const shot = chapter.shots[shotIndex]!;
  const [duration, kind, layout, title, description, equation] = shot;
  const localFrame = frame - start * fps;
  const intro = interpolate(localFrame,[0,18],[0,1],clamp);
  const outro = interpolate(localFrame,[duration*fps-12,duration*fps-1],[1,0.35],clamp);
  const move = interpolate(localFrame,[0,duration*fps],[12,0],clamp);
  const split = layout === "split";
  const math = layout === "equation";
  const canvasWidth = split ? 1200 : math ? 1160 : 1310;
  const diagramOpacity = 0.70 + 0.30 * intro;
  const pulse = 0.9 + 0.1 * Math.sin(seconds * 0.24);
  return <AbsoluteFill style={{color:C.white, fontFamily:sans, overflow:"hidden"}}>
    <Atmosphere seconds={seconds}/>
    <div style={{position:"absolute", left:88, right:88, top:63, display:"flex", alignItems:"center", justifyContent:"space-between",
      color:C.gold, fontSize:20, letterSpacing:5, textTransform:"uppercase"}}>
      <span>Tesla Dynamic Gravitation</span>
      <span>{index===0 ? "Prologue" : index===chapters.length-1 ? "Epilogue" : `Chapter ${String(index).padStart(2,"0")}`}</span>
    </div>
    <div style={{position:"absolute", left:88,right:88,top:106,height:1,background:"linear-gradient(90deg, #d7b46c88, #d7b46c11)"}}/>
    {split ? (
      <>
        <div style={{position:"absolute",left:92,top:205,width:520,height:650,display:"flex",flexDirection:"column",justifyContent:"center",
          opacity:intro*outro,transform:`translateY(${move}px)`}}>
          <div style={{fontSize:19,letterSpacing:4,color:C.cyan,textTransform:"uppercase",marginBottom:27}}>Concept / {String(shotIndex+1).padStart(2,"0")}</div>
          <div style={{fontFamily:serif,fontSize:60,lineHeight:1.08,fontWeight:600,marginBottom:30}}>{title}</div>
          <div style={{width:85,height:2,background:C.gold,marginBottom:30}}/>
          <div style={{fontSize:33,lineHeight:1.45,color:C.muted}}>{description}</div>
          {equation ? <div style={{fontFamily:serif,fontSize:33,color:C.gold,marginTop:30}}>{equation}</div> : null}
        </div>
        <div style={{position:"absolute",left:630,top:190,width:1204,height:700,display:"flex",alignItems:"center",justifyContent:"center",
          background:"radial-gradient(ellipse, rgba(26,38,43,.7), rgba(16,14,13,.85))",
          border:"1px solid rgba(215,180,108,.28)",opacity:diagramOpacity*outro}}>
          <ScientificCanvas kind={kind} timeMs={seconds*1000} width={canvasWidth}/>
        </div>
      </>
    ) : (
      <>
        <div style={{position:"absolute",left:92,right:92,top:132,textAlign:"center",opacity:intro*outro,transform:`translateY(${move}px)`}}>
          <div style={{fontFamily:serif,fontSize: index===0 && shotIndex===0 ? 65 : 56,lineHeight:1.12,fontWeight:600}}>{title}</div>
        </div>
        <div style={{position:"absolute",left:(1920-canvasWidth)/2,top:math?220:191,width:canvasWidth,
          opacity:diagramOpacity*outro, filter:`drop-shadow(0 0 ${9*pulse}px rgba(215,180,108,.16))`}}>
          <ScientificCanvas kind={kind} timeMs={seconds*1000} width={canvasWidth}/>
        </div>
        {math ? <div style={{position:"absolute",bottom:109,left:100,right:100,textAlign:"center",opacity:intro*outro}}>
          <div style={{fontSize:38,fontFamily:serif,color:C.gold,marginBottom:10}}>{equation}</div>
          <div style={{fontSize:25,color:C.muted}}>{description}</div>
        </div> : <div style={{position:"absolute",bottom:95,left:110,right:110,textAlign:"center",
          fontSize:28,color:C.muted,opacity:intro*outro}}>{description}</div>}
      </>
    )}
    <div style={{position:"absolute",left:90,right:90,bottom:52,display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:16,letterSpacing:2,color:C.gold}}>
      <span>TESLA DG · CONCEPTUAL SCHEMATICS</span>
      <span>{String(shotIndex+1).padStart(2,"0")} / {String(chapter.shots.length).padStart(2,"0")}</span>
    </div>
    <div style={{position:"absolute",left:90,right:90,bottom:39,height:3,background:"rgba(215,180,108,.16)"}}>
      <div style={{width:`${Math.min(100,100*(frame+1)/(chapter.duration*fps))}%`,height:3,background:C.gold}}/>
    </div>
  </AbsoluteFill>;
};

export const TeslaEtherCinematic: React.FC = () => {
  let from = 0;
  return <AbsoluteFill style={{backgroundColor:C.bg}}>
    <Audio src={staticFile("tesla-narration.mp3")}/>
    {chapters.map((chapter,index)=>{
      const start = from;
      const frames = chapter.duration*CINEMATIC_FPS;
      from += frames;
      return <Sequence key={chapter.title} name={chapter.title} from={start} durationInFrames={frames}>
        <CinematicChapter chapter={chapter} index={index}/>
      </Sequence>;
    })}
  </AbsoluteFill>;
};
