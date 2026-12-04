import{ao as Q,ap as le,aq as ce,M as he,ar as de,as as ue,at as ge,au as me}from"./index-DjWnKQdB.js";import"./vendor-Cvs9Taqs.js";function fe(n){return n.split(/^#### /m).map(u=>u.trim()).filter(Boolean).map(u=>{const o=u.indexOf(`
`),[i="",f=""]=u.slice(0,o).split("|").map(m=>m.trim());return{slug:i,book:f,text:u.slice(o+1).trim()}})}const ne={tiny:"tiny",small:"sm",medium:"med",large:"lg",huge:"huge",gargantuan:"grg"},pe=new Set(["uncommon","rare","unique"]),ke={"one-action":{type:"action",n:1},"two-actions":{type:"action",n:2},"three-actions":{type:"action",n:3},reaction:{type:"reaction"},"free-action":{type:"free"}},ie={"one-action":"1","two-actions":"2","three-actions":"3",reaction:"reaction","free-action":"free"},be=/^(Critical Success|Success|Failure|Critical Failure)$/,ye=/^(Arcane|Divine|Occult|Primal) (Innate|Prepared|Spontaneous) Spells$/,X=new Set(["AquaticAmbush","Buck","CatchRock","Constrict","Engulf","Ferocity","FrightfulPresence","Grab","GreaterConstrict","ImprovedGrab","ImprovedKnockdown","ImprovedPush","Knockdown","PowerAttack","Pull","Push","ReactiveStrike","Rend","RetributiveStrike","ShieldBlock","SwallowWhole","ThrowRock","Trample","TroopDefenses","TroopMovement"]),we={Bard:"occult",Champion:"divine",Cleric:"divine",Druid:"primal",Oracle:"divine",Wizard:"arcane"},ve=new Set(["acid","bludgeoning","cold","electricity","fire","force","mental","piercing","poison","slashing","sonic","spirit","vitality","void","bleed","precision","untyped","modular"]),Ce=new Set(["acrobatics","arcana","athletics","crafting","deception","diplomacy","intimidation","medicine","nature","occultism","performance","religion","society","stealth","survival","thievery"]),w=n=>n.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),ee=n=>n.split(/[^A-Za-z0-9]+/).filter(Boolean).map(u=>u[0].toUpperCase()+u.slice(1).toLowerCase()).join(""),j=n=>Number(n.replace(/[–−]/g,"-").replace(/\s+/g,"")),te=n=>n.replace(/(^|[^\w’'])([a-z])/g,(u,o,i)=>o+i.toUpperCase());function W(n,u=","){const o=[];let i=0,f="";for(const m of n)m==="("&&i++,m===")"&&(i=Math.max(0,i-1)),m===u&&i===0?(o.push(f.trim()),f=""):f+=m;return f.trim()&&o.push(f.trim()),o}function Se(n){const u=n.trim().toLowerCase(),o=/^(.*?) (\d+) (?:feet|foot|ft\.?)$/.exec(u);if(o)return`${w(o[1])}-${o[2]}`;const i=/^(deadly|fatal|two-hand|jousting|fatal aim) (?:1)?(\d*d\d+)$/.exec(u);return i?`${w(i[1])}-${i[2]}`:/^modular\b/.test(u)?"modular":w(u)}function Y(n){const u=/^(\d+(?:d\d+)?(?:\s*[+–−-]\s*\d+)?)\s*(.*)$/.exec(n.trim());if(!u)return;const o=u[2].replace(/\bdamage\b/,"").trim().toLowerCase().split(/\s+/).filter(Boolean),i=o.find(m=>m==="persistent"||m==="splash"||m==="precision"),f=o.find(m=>ve.has(m)&&m!=="precision");if(!o.some(m=>m!==i&&m!==f))return{damage:u[1].replace(/[–−]/g,"-").replace(/\s+/g,""),damageType:f??(i==="precision"?"precision":"untyped"),...i?{category:i}:{}}}const De=n=>`<p>${n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")}</p>`;function Te(n,u=[]){var K,L,I,N,R,J,P,E,U,ae;const o=n.text.split(`
`).map(h=>h.trim()).filter(Boolean),i=h=>u.push(`${n.slug}: ${h}`),f=o[0]??n.slug,m=Number(((K=/^Creature\s*(-?\d+)/i.exec(o[1]??""))==null?void 0:K[1])??0),H=(o[2]??"").split(/\s+/).filter(Boolean);let k="common",l="med";const v=[];for(const h of H){const C=h.toLowerCase();pe.has(C)?k=C:ne[C]?l=ne[C]:v.push(w(h))}const e={abilities:{},attributes:{immunities:[],weaknesses:[],resistances:[],speed:{value:0,otherSpeeds:[]}},details:{level:{value:m},languages:{value:[]},publication:{license:"ORC",remaster:!0,title:`Pathfinder ${n.book}`}},perception:{mod:0,senses:[]},saves:{},skills:{},traits:{rarity:k,size:{value:l},value:v}},s=[];let z=0;const M=h=>`${h}${String(++z).padStart(4,"0")}`,q=[],G=new Set,O=new Map;let A="interaction",D;for(const h of o.slice(3)){const C=/^\*\*(.+?)\*\*\s*(.*)$/.exec(h),T=((L=C==null?void 0:C[1])==null?void 0:L.trim())??"",S=((I=C==null?void 0:C[2])==null?void 0:I.trim())??h;if(!C){D?D.lines.push(h):i(`строка без подписи: ${h}`);continue}if(be.test(T)&&D){D.lines.push(h);continue}switch(T){case"Perception":{const t=/^([+–−-]\s*\d+)\s*(?:\(([^)]*)\))?\s*;?\s*(.*)$/.exec(S);e.perception.mod=t?j(t[1]):0;const a=t!=null&&t[2]?[`(${t[2]})`]:[];for(const c of t!=null&&t[3]?W(t[3]):[]){const r=/^(.*?)(?:\s*\((precise|imprecise|vague)\))?(?:\s+(\d+)\s*feet)?$/.exec(c.trim()),g=w(r[1]);["darkvision","greater-darkvision","low-light-vision","scent","lifesense","tremorsense","thoughtsense","wavesense","echolocation","see-invisibility","truesight","motion-sense","heatsight"].includes(g)?e.perception.senses.push({type:g,...r[2]?{acuity:r[2]}:{},...r[3]?{range:Number(r[3])}:{}}):a.push(c.trim())}a.length&&(e.perception.details=a.join(", "));break}case"Languages":{const[t="",...a]=S.split(";"),c=[],r=[];for(const d of W(t)){const p=/^(.*?)\s*\(([^)]*)\)$/.exec(d);p?(c.push(p[1]),r.push(p[2])):/\blanguages?\b/i.test(d)?r.push(d):c.push(d)}e.details.languages.value=c.map(w).filter(Boolean);const g=[r.join(", "),a.join(";").trim()].filter(Boolean).join("; ");g&&(e.details.languages.details=g);break}case"Skills":for(const t of W(S)){const a=/^(.*?)\s+([+–−-]\s*\d+)(?:\s*\(([+–−-]\s*\d+)\s+([^)]*)\))?$/.exec(t);if(!a){i(`навык: ${t}`);continue}const c=a[1].trim(),r=j(a[2]);/\bLore\b/.test(c)?s.push({_id:M("l"),name:c,type:"lore",system:{mod:{value:r}}}):Ce.has(c.toLowerCase())?e.skills[c.toLowerCase()]={base:r,...a[3]?{special:[{base:j(a[3]),label:a[4].trim(),predicate:[]}]}:{}}:i(`навык: ${t}`)}break;case"Str":for(const t of h.matchAll(/\*\*(Str|Dex|Con|Int|Wis|Cha)\*\*\s*([+–−-]\s*\d+)/g))e.abilities[t[1].toLowerCase()]={mod:j(t[2])};break;case"Items":for(const t of W(S)){const a=/^(.*?)\s*\((\d+)\)$/.exec(t);s.push({_id:M("i"),name:a?a[1]:t,type:"equipment",system:{quantity:a?Number(a[2]):1}})}break;case"AC":{A="defensive";const t=h.split(";").map(g=>g.trim()),a=/\*\*AC\*\*\s*(\d+)(?:\s*\(([^)]*)\))?/.exec(t[0]??""),c=Math.max(1,t.findIndex(g=>/\*\*Fort\*\*/.test(g))),r=t.slice(1,c).join("; ");e.attributes.ac={value:Number((a==null?void 0:a[1])??0),details:[a!=null&&a[2]?`(${a[2]})`:"",r].filter(Boolean).join("; ")};for(const g of(t[c]??"").matchAll(/\*\*(Fort|Ref|Will)\*\*\s*([+–−-]\s*\d+)(?:\s*\(([^)]*)\))?/g)){const d={Fort:"fortitude",Ref:"reflex",Will:"will"}[g[1]];e.saves[d]={value:j(g[2]),saveDetail:g[3]?`(${g[3]})`:""}}t.length>c+1&&(e.attributes.allSaves={value:t.slice(c+1).join("; ")});break}case"HP":{const t=h.split(/;\s*(?=\*\*|Hardness\b)/).map(r=>r.trim()),a=/\*\*HP\*\*\s*(\d+)\s*,?\s*(.*)$/.exec(t[0]??""),c=(N=a==null?void 0:a[2])!=null&&N.trim()?[a[2].trim()]:[];e.attributes.hp={max:Number((a==null?void 0:a[1])??0),value:Number((a==null?void 0:a[1])??0),details:""};for(const r of t.slice(1)){const g=/^(?:\*\*)?Hardness(?:\*\*)?\s*(\d+)$/.exec(r);if(g){e.attributes.hardness={value:Number(g[1])};continue}if(/^\*\*Thresholds\*\*/.test(r)){c.push(r.replace(/\*\*/g,"").replace(/^Thresholds/,"thresholds"));continue}const d=/^\*\*(Immunities|Weaknesses|Weakness|Resistances)\*\*\s*(.*)$/.exec(r);if(!d){i(`ОЗ: ${r}`);continue}d[1]==="Weakness"&&(d[1]="Weaknesses");for(const p of W(d[2])){if(d[1]==="Immunities"){e.attributes.immunities.push({type:w(p),exceptions:[]});continue}const b=/^(.*?)\s+(\d+)(?:\s*\(([^)]*)\))?$/.exec(p);if(!b&&o.some(x=>x.toLowerCase().startsWith(`**${p.toLowerCase()}**`)))continue;if(!b){i(`${d[1]}: ${p}`);continue}const y=b[3]??"",B=((J=(R=/except ([^;]*)/.exec(y))==null?void 0:R[1])==null?void 0:J.replace(/\bor\b/g,",").split(",").map(x=>w(x)).filter(Boolean))??[],_=((E=(P=/double resistance vs\.? ([^;)]*)/.exec(y))==null?void 0:P[1])==null?void 0:E.split(",").map(x=>w(x)).filter(Boolean))??[],$={type:w(b[1]),value:Number(b[2]),exceptions:B,...d[1]==="Resistances"?{doubleVs:_}:{}};(d[1]==="Weaknesses"?e.attributes.weaknesses:e.attributes.resistances).push($)}}e.attributes.hp.details=c.join("; ");break}case"Speed":{A="offensive";const[t="",...a]=S.split(";"),c=[];for(const g of W(t)){const d=/^(.*?)\s*\(([^)]*)\)$/.exec(g.trim()),p=d?d[1]:g;d&&c.push(`${((U=/^(\w+)\s+\d/.exec(p))==null?void 0:U[1])??""} ${d[2]}`.trim());const b=/^(?:(\w+)\s+)?(\d+)\s*feet$/.exec(p.trim());if(!b&&o.some(y=>y.toLowerCase().startsWith(`**${p.trim().replace(/\s+\d+\s*feet$/,"").toLowerCase()}**`))){c.push(p.trim());continue}if(!b){i(`скорость: ${p}`);continue}!b[1]||b[1]==="land"?e.attributes.speed.value=Number(b[2]):e.attributes.speed.otherSpeeds.push({type:b[1],value:Number(b[2])})}const r=[...c,a.join(";").trim()].filter(Boolean);r.length&&(e.attributes.speed.details=r.join("; "));break}case"Melee":case"Ranged":{const t=/^\[[\w-]+\]\s*(.+?)\s+([+–−-]\s*\d+)\s*(?:\((.*)\))?,\s*(?:\*\*Damage\*\*|\*\*Effect\*\*|Effect)\s*(.*)$/.exec(S);if(!t){i(`удар: ${h}`);break}const a=!/\*\*Damage\*\*/.test(S),c=t[3]??"",r=c?W(c,c.includes(";")?";":",").map(Se):[],g={},d=[],p=[];(a?`0 plus ${t[4]}`:t[4].replace(/^(\d+(?:d\d+)?(?:\s*[+–−-]\s*\d+)?)\s+[a-z]+(?:,\s*[a-z]+)*,?\s+or\s+[a-z]+(?=\s|$)/,"$1")).split(/\s+plus\s+|\s+and\s+(?=\d)/).forEach((y,B)=>{if(a&&B===0)return;const _=Y(y);if(_){g[`d${B}`]=_;return}if(B===0){const F=/^(\d+(?:d\d+)?(?:\s*[+–−-]\s*\d+)?)\s+and\s+(.+)$/.exec(y);if(F){g.d0=Y(F[1]),p.push(F[2].trim());return}if(/^varies\b/.test(y)){p.push(y.trim());return}i(`урон: ${y}`);return}const $=/^(.+?)\s+and\s+(.+)$/.exec(y),x=$?Y($[1]):void 0;x&&(g[`d${B}`]=x,y=$[2]);for(const F of y.split(/\s+(?:or|and)\s+/)){const V=/^([A-Za-z][A-Za-z ]*?)\s+(\d+ feet)$/.exec(F.trim());if(V&&X.has(ee(V[1]))){d.push(w(V[1])),O.set(w(V[1]),V[2]);continue}/^[A-Za-z][A-Za-z’' -]*$/.test(F.trim())?d.push(w(F)):p.push(F.trim())}}),d.forEach(y=>G.add(y)),s.push({_id:M("m"),name:te(t[1]),type:"melee",system:{bonus:{value:j(t[2])},traits:{value:r},weaponType:{value:T==="Ranged"?"ranged":"melee"},damageRolls:g,attackEffects:{value:d,custom:p.join(", ")}}});break}default:{const t=ye.exec(T);if(t){re(h,t[1].toLowerCase(),t[2].toLowerCase(),T,s,M,i);break}const a=/^(\w+) \w+ Spells$/.exec(T),c=/^(\d+) Focus Points?/.exec(S);if(a&&c){const d=s.find(b=>b.type==="spellcastingEntry"),p=(d==null?void 0:d.system.tradition.value)??we[a[1]]??"";p||i(`традиция фокуса: ${T}`),re(h,p,"focus",T,s,M,i),e.resources={focus:{max:Number(c[1]),value:Number(c[1])}};break}const r=/^(?:\[([\w-]+)\](?:\s*to\s*\[([\w-]+)\];?)?)?\s*(?:\(([a-z][a-z ,’'-]*)\))?;?\s*(.*)$/.exec(S),g=[r[2]?`to [${r[2]}]`:"",r[4]??""].filter(Boolean).join((ae=r[4])!=null&&ae.startsWith("**")?`
`:" ");D={name:T,...r[1]?{action:r[1]}:{},traits:r[3]?W(r[3]).map(w):[],lines:g?[g]:[],category:A},q.push(D)}}}for(const h of G){if(q.some(t=>w(t.name.replace(/\s+\d+ feet$/i,""))===h))continue;const C=ee(h),T=h.startsWith("improved-")?"free-action":"one-action",S=O.get(h);X.has(C)?q.push({name:te(h.replace(/-/g," "))+(S?` ${S}`:""),action:T,traits:[],lines:[],category:"offensive"}):i(`добавка удара без способности: ${h}`)}for(const h of q)s.push(Ae(h,M));return{_id:n.slug,name:f,type:"npc",system:e,items:s}}function Ae(n,u){const o=n.action?ke[n.action]:void 0,i=ee(n.name.replace(/\s+\d+ feet$/i,"")),f=n.lines.join(`
`).replace(/\[([\w-]+)\]/g,(l,v)=>ie[v]?`{action:${ie[v]}}`:l),m=X.has(i)&&f.length<60,k=(f?f.split(`
`).flatMap(l=>l.split(/;\s*(?=\*\*(?:Trigger|Requirements|Effect|Frequency)\*\*)/)):[]).map(De).join("")+(m?`<p>@Localize[PF2E.NPC.Abilities.Glossary.${i}]</p>`:"");return{_id:u("a"),name:n.name,type:"action",system:{actionType:{value:(o==null?void 0:o.type)??"passive"},actions:{value:(o==null?void 0:o.n)??null},category:n.category,traits:{value:n.traits},description:{value:k}}}}function re(n,u,o,i,f,m,H){var q,G;const k=n.replace(/^\*\*[^*]+\*\*\s*/,"").split(/;\s*(?=\*\*)/),l=Number(((q=/DC\s*(\d+)/.exec(k[0]??""))==null?void 0:q[1])??0),v=Number(((G=/attack\s*\+(\d+)/.exec(k[0]??""))==null?void 0:G[1])??0),e=m("e");let s=null;const z=[],M={};for(const O of k.slice(1)){const A=/^\*\*(Cantrips|Constant)?\s*\(?(\d+)?(?:st|nd|rd|th)?\)?\*\*\s*(.*)$/.exec(O.trim());if(!A){H(`заклинания: ${O}`);continue}const D=A[1]==="Cantrips",K=A[1]==="Constant",L=Number(A[2]??0);D&&(s=L);const I=/^\((\d+) slots?\)\s*/.exec(A[3]);I&&(M[`slot${L}`]={max:Number(I[1]),value:Number(I[1])});for(const N of W(A[3].slice((I==null?void 0:I[0].length)??0))){const R=/^(.*?)\s*\(([^)]*)\)$/.exec(N),J=R?R[1]:N,P=(R==null?void 0:R[2])??"",E=/^[x×](\d+)$/i.exec(P),U=[K?"Constant":"",/at will/i.test(P)?"At Will":"",!E&&P&&!/at will/i.test(P)?P:""].filter(Boolean);z.push({_id:m("s"),name:te(J)+(U.length?` (${U.join(", ")})`:""),type:"spell",system:{level:{value:D?1:L},traits:{value:D?["cantrip"]:[]},location:{value:e,...D?{}:{heightenedLevel:L},...E?{uses:{max:Number(E[1]),value:Number(E[1])}}:{}}}})}}f.push({_id:e,name:i,type:"spellcastingEntry",system:{prepared:{value:o},tradition:{value:u},spelldc:{dc:l,value:v},autoHeightenLevel:{value:s},slots:M}}),f.push(...z)}const Me=`
#### zombie-shambler | Monster Core
Zombie Shambler
Creature -1
Medium Mindless Undead Unholy Zombie
**Perception** +0; darkvision
**Skills** Athletics +7
**Str** +3, **Dex** –2, **Con** +2, **Int** –5, **Wis** +0, **Cha** –2
**Slow** A zombie is permanently slowed 1 and can’t use reactions.
**AC** 12; **Fort** +6, **Ref** +0, **Will** +2
**HP** 20, void healing; **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Weaknesses** slashing 5, vitality 5
**Speed** 25 feet
**Melee** [one-action] fist +7, **Damage** 1d6+3 bludgeoning plus Grab
**Zombie Bite** [one-action] **Requirements** The zombie has a creature grabbed or restrained; **Effect** The zombie makes a jaws unarmed melee Strike against that creature with an attack modifier of +7 that deals 1d8+3 piercing damage.
#### animated-broom | Monster Core
Animated Broom
Creature -1
Small Construct Mindless
**Perception** +3; darkvision
**Skills** Athletics +5
**Str** +0, **Dex** +1, **Con** +0, **Int** –5, **Wis** +0, **Cha** –5
**AC** 15 (13 when broken); construct armor; **Fort** +3, **Ref** +6, **Will** +3
**HP** 6; Hardness 2; **Immunities** bleed, death effects, disease, doomed, drained, fatigued, healing, mental, nonlethal attacks, paralyzed, poison, sickened, spirit, unconscious, vitality, void
**Construct Armor** Like normal objects, an animated broom has Hardness. This Hardness reduces any damage it takes by an amount equal to the Hardness. Once an animated broom is reduced to less than half its Hit Points, or immediately upon being damaged by a critical hit, its construct armor breaks, removing the Hardness and reducing its Armor Class to 14.
**Speed** 15 feet
**Melee** [one-action] bristles +6 (agile, magical, finesse), **Damage** 1d4 bludgeoning plus dust
**Dust** A creature hit by an animated broom’s bristles must succeed at a DC 15 Fortitude save or spend its next action coughing. Even if hit by multiple dust attacks, the creature has to spend only 1 action coughing to clear the dust out. A creature who doesn’t breathe is immune to this effect.
#### commoner | NPC Core
Commoner
Creature -1
Medium Human Humanoid
**Perception** +3
**Languages** Common
**Skills** Athletics +5, Lore (any one related to their trade) +6, Society +2
**Str** +3, **Dex** +1, **Con** +2, **Int** +0, **Wis** +1, **Cha** +0
**Items** sickle
**AC** 13; **Fort** +6, **Ref** +3, **Will** +3
**HP** 10
**Speed** 25 feet
**Melee** [one-action] sickle +5 (agile, trip), **Damage** 1d4+2 slashing
**Melee** [one-action] fist +5 (agile, nonlethal, unarmed), **Damage** 1d4+2 bludgeoning
**Ranged** [one-action] rock +3 (thrown 10 feet), **Damage** 1d4+2 bludgeoning
**Power of the Mob** When three or more commoners are adjacent to each other, each commoner gets a +1 circumstance bonus to Athletic checks to Shove, attack rolls, and damage rolls.
#### crawling-hand | Monster Core
Crawling Hand
Creature -1
Tiny Undead Unholy
**Perception** +5; lifesense 30 feet, tremorsense (imprecise) 30 feet
**Skills** Athletics +5, Stealth +6, Survival +2
**Languages** Common (can’t speak any language)
**Str** +1, **Dex** +3, **Con** +0, **Int** –4, **Wis** +0, **Cha** +0
**AC** 12; **Fort** +2, **Ref** +5, **Will** +2
**HP** 8, void healing; **Immunities** bleed, death effects, disease, paralyzed, poison, unconscious, visual
**Speed** 30 feet, climb 30 feet
**Melee** [one-action] claw +7 (agile, finesse), **Damage** 1d4+1 slashing plus Throat Grab
**Mark Quarry** A crawling hand can be assigned a quarry by anointing the hand with a drop of the intended quarry’s blood. If the hand ever has no quarry, it automatically gains the next creature it damages as its quarry. The hand gains a +1 circumstance bonus to Perception checks when it Seeks its quarry, to Survival checks when it Tracks its quarry, and to damage rolls when it Strikes its quarry.
**Throat Grab** [one-action] This ability functions as Grab, but the crawling hand grips the throat of a Medium or smaller creature. A creature grabbed or restrained this way has difficulty speaking and must spend an extra action to perform any action that requires speaking, including casting spells.
#### centipede-giant | Monster Core
Giant Centipede
Creature -1
Medium Animal
**Perception** +6; darkvision
**Skills** Acrobatics +6, Athletics +2, Stealth +6
**Str** –1, **Dex** +3, **Con** +1, **Int** –5, **Wis** +1, **Cha** –4
**AC** 15; **Fort** +7, **Ref** +6, **Will** +2
**HP** 8
**Speed** 30 feet, climb 30 feet
**Melee** [one-action] mandibles +6 (finesse), **Damage** 1d4–1 piercing plus giant centipede venom
**Giant Centipede Venom** (poison) **Saving Throw** DC 14 Fortitude; **Maximum Duration** 6 rounds; **Stage 1** 1d4 poison damage (1 round); **Stage 2** 1d4 poison damage and off-guard (1 round) **Stage 3** 1d4 poison damage, clumsy 1, and fatigued (1 round)
#### gutter-ooze | Monster Core 2
Gutter Ooze
Creature -1
Tiny Mindless Ooze
**Perception** +2; motion sense 30 feet, no vision
**Skills** Athletics +5, Stealth +2 (+4 in urban environments)
**Str** +0, **Dex** +3, **Con** +4, **Int** –5, **Wis** +0, **Cha** –5
**Motion Sense** A gutter ooze can sense nearby creatures through vibration and air or water movement.
**AC** 7; **Fort** +8, **Ref** +3, **Will** +5
**HP** 20; **Immunities** acid, bleed, critical hits, mental, precision, unconscious, visual
**Slip Up** [reaction] **Trigger** An adjacent creature damages the gutter ooze with a melee Strike; **Effect** Some of the gutter ooze’s watery protoplasm gushes out beneath the triggering creature’s feet. They must succeed at a DC 15 Reflex save or fall prone.
**Speed** 10 feet, swim 10 feet
**Melee** [one-action] pseudopod +8 (agile, finesse, reach 5 feet), **Damage** 1d4 bludgeoning, slashing, or piercing plus 1 acid
**Detritus** Due to all the random trash that collects in a city’s gutters, whenever a gutter ooze makes a pseudopod Strike, the type of damage is chosen randomly between bludgeoning, slashing, and piercing.
**Weak Acid** A gutter ooze’s acid damages only organic material—not metal, stone, or other inorganic substances.
#### badger | Monster Core 2
Badger
Creature 0
Small Animal
**Perception** +6; low-light vision, scent (imprecise) 30 feet
**Skills** Athletics +4, Stealth +6
**Str** +0, **Dex** +1, **Con** +2, **Int** –5, **Wis** +2, **Cha** –2
**AC** 15; **Fort** +8, **Ref** +5, **Will** +6
**HP** 15
**Ferocity** [reaction]
**Speed** 25 feet, burrow 10 feet
**Melee** [one-action] jaws +8, **Damage** 1d8 piercing
**Melee** [one-action] claw +8 (agile), **Damage** 1d6 slashing
#### fire-wisp | Monster Core 2
Fire Wisp
Creature 0
Tiny Elemental Fire
**Perception** +6; darkvision, smoke vision
**Languages** Pyric
**Skills** Acrobatics +5, Plane of Fire Lore +4, Stealth +7
**Str** +1, **Dex** +3, **Con** +2, **Int** +0, **Wis** +2, **Cha** +0
**Smoke Vision** The fire wisp ignores the concealed condition from smoke.
**AC** 15; **Fort** +6, **Ref** +7, **Will** +4
**HP** 15; **Immunities** bleed, fire, paralyzed, poison, sleep; **Weaknesses** cold 2, water 2
**Resonance** (aura, fire) 30 feet. All wisps vibrate at a frequency attuned to their element, resonating with and empowering all creatures and effects sharing that trait. Creatures in the area gain a +1 status bonus to attack and damage rolls for effects that have the fire trait; a creature with the elemental and fire traits gains this bonus to all attack and damage rolls.
**Accord Essence** [reaction] (fire) **Trigger** An ally within 30 feet that benefited from the wisp’s resonance in the last hour is targeted by an attack; **Effect** The wisp detonates themself in an elemental explosion. This grants temporary Hit Points equal to half the wisp’s current Hit Points to allies within 30 feet who have benefited from the wisp’s resonance in the last hour. These temporary Hit Points last 1 hour.
**Speed** 40 feet, fly 15 feet
**Melee** [one-action] tendril +6 (reach 10 feet), **Damage** 1d4+1 fire plus 1 persistent fire
**In Concert** When a fire wisp rolls a critical failure on a check to Aid, they get a failure instead, and when they roll a success, they get a critical success instead.
#### torchbearer | NPC Core
Torchbearer
Creature 0
Medium Human Humanoid
**Perception** +5
**Languages** Common
**Skills** Acrobatics +5, Architecture Lore +2, Athletics +4, Stealth +5, Survival +3
**Str** +2, **Dex** +3, **Con** +1, **Int** +0, **Wis** +1, **Cha** +1
**Items** climbing kit, dagger, hand crossbow (20 bolts), matchstick (5), torch (4)
**AC** 15; **Fort** +5, **Ref** +9, **Will** +4
**HP** 15
**Speed** 25 feet
**Melee** [one-action] torch +5, **Damage** 1d6+2 bludgeoning plus 1 fire
**Melee** [one-action] dagger +6 (agile, finesse, versatile S), **Damage** 1d4+2 piercing
**Melee** [one-action] fist +6 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+2 bludgeoning
**Ranged** [one-action] dagger +6 (agile, thrown 10 feet, versatile S), **Damage** 1d4+2 piercing
**Ranged** [one-action] hand crossbow +6 (range increment 60 feet, reload 1), **Damage** 1d6 piercing
**Torch Combatant** A torchbearer is adept at attacking with torches and deals 1 persistent fire damage when they critically hit a creature with a torch.
#### wolf-skeleton | Monster Core 2
Wolf Skeleton
Creature 0
Medium Mindless Skeleton Undead Unholy
**Perception** +8; darkvision
**Skills** Acrobatics +6, Athletics +5, Stealth +6
**Str** +2, **Dex** +4, **Con** +1, **Int** –5, **Wis** +2, **Cha** +0
**AC** 16; **Fort** +3, **Ref** +8, **Will** +6
**HP** 12, void healing; **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Resistances** cold 5, electricity 5, fire 5, piercing 5, slashing 5
**Speed** 35 feet
**Melee** [one-action] jaws +8, **Damage** 1d4+2 piercing plus Knockdown
**Surge of Speed** [two-actions] The wolf skeleton Strides three times, but it’s off-guard until the start of its next turn.
#### bodyguard | NPC Core
Bodyguard
Creature 1
Medium Human Humanoid
**Perception** +8
**Languages** Common
**Skills** Athletics +7, Intimidation +6, Society +2
**Str** +4, **Dex** +2, **Con** +3, **Int** –1, **Wis** +1, **Cha** +0
**Items** greatclub, sap, sling, studded leather
**AC** 16; **Fort** +8, **Ref** +7, **Will** +4
**HP** 25
**Bodyguard’s Reprisal** [reaction] **Trigger** A creature attacks the subject of bodyguard’s defense; **Effect** The bodyguard makes a Strike against the triggering creature.
**Speed** 25 feet
**Melee** [one-action] greatclub +7 (backswing, shove), **Damage** 1d10+4 bludgeoning
**Melee** [one-action] sap +7 (agile, nonlethal), **Damage** 1d6+4 bludgeoning
**Melee** [one-action] fist +7 (agile, nonlethal, unarmed), **Damage** 1d4+4 bludgeoning
**Melee** [one-action] sling +5 (propulsive, range increment 50 feet, reload 1), **Damage** 1d6+2 bludgeoning
**Bodyguard’s Defense** [one-action] The bodyguard grants an adjacent ally a +2 circumstance bonus to AC. This lasts until the start of the bodyguard’s next turn or until the ally is no longer adjacent, whichever comes first.
#### boggard-scout | Monster Core
Boggard Scout
Creature 1
Medium Amphibious Boggard Humanoid
**Perception** +7; darkvision
**Languages** Boggard, Common
**Skills** Acrobatics +5, Athletics +8, Stealth +7 (+9 in water)
**Str** +3, **Dex** +2, **Con** +4, **Int** –1, **Wis** +2, **Cha** +0
**Items** leather armor, morningstar, sling (10 bullets)
**AC** 16; **Fort** +9, **Ref** +5, **Will** +7
**HP** 24
**Speed** 20 feet, swim 25 feet; swamp passage
**Melee** [one-action] morningstar +8 (versatile P), **Damage** 1d6+3 bludgeoning
**Melee** [one-action] tongue +8 (reach 10 feet), Effect tongue grab
**Ranged** [one-action] sling +7 (propulsive, range increment 50 feet, reload 1), **Damage** 1d6+1 bludgeoning
**Swamp Passage** A boggard scout ignores difficult terrain caused by swamp terrain features.
**Terrifying Croak** [one-action] (auditory, emotion, fear, mental) The boggard scout unleashes a terrifying croak. Any non-boggard within 30 feet becomes frightened 1 unless they succeed at a DC 17 Will save; those who critically succeed are temporarily immune for 1 minute.
**Tongue Grab** If the boggard scout hits a creature with their tongue, that creature becomes grabbed by the boggard. Unlike with a normal Grab, the creature isn’t immobilized, but it can’t move beyond the reach of the boggard’s tongue. A creature can sever the tongue by hitting AC 13 and dealing at least 2 slashing damage. Though this doesn’t deal any damage to the boggard, it prevents them from using their tongue Strike until they regrow their tongue, which takes a week.
#### brownie | Monster Core 2
Brownie
Creature 1
Tiny Fey
**Perception** +7; low-light vision
**Languages** Common, Elven, Fey, Gnomish
**Skills** Acrobatics +7, Crafting +5, Deception +6, Stealth +9
**Str** –2, **Dex** +4, **Con** +1, **Int** +2, **Wis** +4, **Cha** +3
**Items** shortsword
**AC** 16; **Fort** +4, **Ref** +9, **Will** +9
**HP** 21; **Weaknesses** cold iron 3
**Speed** 20 feet
**Melee** [one-action] shortsword +7 (agile, finesse, versatile S), **Damage** 1d6 piercing
**Primal Innate Spells** DC 17; **4th** translocate; **3rd** mending; **1st** ventriloquism; **Cantrips (4th)** light, prestidigitation
**Baffling Bluff** [two-actions] (emotion, mental, primal) The brownie’s antics can confuse and disorient a creature. The brownie targets a single creature within 30 feet; that creature must attempt a DC 17 Will save. The target is temporarily immune to Baffling Bluff for 1 minute.
**Critical Success** The target is unaffected.
**Success** The target is fooled momentarily and is off-guard against the next melee Strike the brownie makes against it before the end of the brownie’s next turn.
**Failure** The target is confused for 1 round.
**Critical Failure** The target is confused for 1 minute. It can attempt a new save at the end of each of its turns to end the confused condition.
#### cultist | NPC Core
Cultist
Creature 1
Medium Human Humanoid
**Perception** +4
**Languages** Common
**Skills** Cult Lore (for the cultist’s own cult) +8, Deception +3, Intimidation +3, Occultism +4, Society +4, Stealth +6
**Str** +4, **Dex** +3, **Con** +2, **Int** +1, **Wis** –1, **Cha** +0
**Items** cultist garb (functions as leather armor), dagger, occult text
**AC** 17; **Fort** +7, **Ref** +8, **Will** +4 (or +2 vs. higher-ranking members of the cult)
**HP** 20
**Speed** 25 feet
**Melee** [one-action] dagger +7 (agile, versatile S), **Damage** 1d4+4 piercing
**Melee** [one-action] fist +7 (agile, nonlethal, unarmed), **Damage** 1d4+4 bludgeoning
**Ranged** [one-action] dagger +6 (agile, thrown 10 feet, versatile S), **Damage** 1d4+4 piercing
**Fanatical Frenzy** [one-action] **Requirements** The cultist has taken damage and is neither fatigued nor already in a frenzy; **Effect** The cultist flies into a frenzy that lasts 1 minute. While frenzied, the cultist gains a +1 status bonus to attack rolls and a +2 status bonus to damage rolls, and they take a –2 penalty to AC. The cultist can’t voluntarily stop their frenzy. After their frenzy, the cultist is fatigued.
#### guard | NPC Core
Guard
Creature 1
Medium Human Humanoid
**Perception** +7 (+8 to find concealed objects)
**Languages** Common
**Skills** Athletics +7, Intimidation +5, Legal Lore +3
**Str** +3, **Dex** +2, **Con** +2, **Int** +0, **Wis** +2, **Cha** –1
**Items** crossbow (10 bolts), dagger, sap, scale mail, signal whistle
**AC** 16; **Fort** +7, **Ref** +5, **Will** +5
**HP** 20
**Reactive Strike** [reaction]
**Speed** 25 feet
**Melee** [one-action] sap +7 (agile, nonlethal), **Damage** 1d6+3 bludgeoning
**Melee** [one-action] fist +7 (agile, nonlethal, unarmed), **Damage** 1d4+3 bludgeoning
**Ranged** [one-action] crossbow +6 (range increment 120 feet, reload 1), **Damage** 1d8 piercing
#### house-drake | Monster Core 2
House Drake
Creature 1
Tiny Dragon
**Perception** +8; darkvision, scent (imprecise) 30 feet
**Languages** Chthonian, Common, Daemonic, Diabolic, Draconic
**Skills** Acrobatics +7, Society +4, Stealth +7, Survival +6
**Str** +1, **Dex** +4, **Con** +2, **Int** +1, **Wis** +3, **Cha** +2
**AC** 17; **Fort** +6, **Ref** +8, **Will** +10
**HP** 15; **Immunities** paralyzed, sleep
**Ferocious Will** [reaction] (arcane, mental) **Trigger** The house drake succeeds at a saving throw against a magical mental effect; **Effect** The house drake sends a blast of magical feedback at the effect’s source, dealing 2d6 mental damage (DC 16 basic Will save) to that creature. On a failed save, the creature is also slowed 1 for 1 round.
**Speed** 15 feet, fly 40 feet
**Melee** [one-action] jaws +9 (agile, finesse), **Damage** 1d8+1 piercing plus silver strike
**Arcane Innate Spells** DC 17; **2nd** mist, see the unseen; **1st** alarm, soothe
**Silver Breath** [two-actions] (arcane, mental) The house drake breathes a 10-foot cone of silver mist. Each creature within the mist must succeed at a DC 16 Will save or become stupefied 2 for 1 round. The house drake can’t use Silver Breath again for 1d4 rounds.
**Silver Strike** House drakes sharpen their jaws on silver ornamentation until they incorporate bits of silver in their teeth. Their jaws Strike counts as silver.
#### zombie-plague | Monster Core
Plague Zombie
Creature 1
Medium Mindless Undead Unholy Zombie
**Perception** +3; darkvision
**Skills** Athletics +9
**Str** +4, **Dex** –2, **Con** +3, **Int** –5, **Wis** +0, **Cha** –2
**Slow** As zombie shambler.
**AC** 13; **Fort** +6, **Ref** +3, **Will** +4
**HP** 50, void healing; **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Weaknesses** slashing 10, vitality 10
**Speed** 25 feet
**Melee** [one-action] fist +9, **Damage** 1d8+4 bludgeoning plus Grab and zombie rot
**Zombie Bite** [one-action] **Requirements** The zombie has a creature grabbed or restrained; **Effect** The zombie makes a jaws unarmed melee Strike against that creature with an attack modifier of +9 that deals 1d12+4 piercing damage and exposes the creature to zombie rot.
**Zombie Rot** (disease, divine, void) An infected creature can’t heal damage it takes from zombie rot until it has been cured of the disease; **Saving Throw** DC 18 Fortitude; **Stage 1** carrier with no ill effect (1 day); **Stage 2** 1d6 void damage (1 day); **Stage 3** 1d6 void damage (1 day); **Stage 4** 1d6 void damage (1 day); **Stage 5** dead, rising as a plague zombie immediately
#### bat-swarm-vampire | Monster Core
Vampire Bat Swarm
Creature 1
Large Animal Swarm
**Perception** +10; echolocation (precise) 20 feet, low-light vision
**Skills** Acrobatics +7, Athletics +4 (+7 to Climb), Stealth +7
**Str** +1, **Dex** +4, **Con** +1, **Int** –4, **Wis** +3, **Cha** –3
**Echolocation** A bat swarm can use its hearing as a precise sense at the listed range.
**AC** 15; **Fort** +6, **Ref** +9, **Will** +6
**HP** 11; **Immunities** grabbed, precision, prone, restrained, swarm mind; **Weaknesses** area damage 3, splash damage 3; **Resistances** bludgeoning 6, piercing 6, slashing 3
**Speed** 5 feet, fly 30 feet
**Blood Feast** [one-action] Each enemy in the bat swarm’s space takes 1d4 piercing damage (DC 16 basic Reflex save). Creatures that fail this save also take 1 persistent bleed damage.
#### wolf | Monster Core
Wolf
Creature 1
Medium Animal
**Perception** +7; low-light vision, scent (imprecise) 30 feet
**Skills** Acrobatics +7, Athletics +6, Stealth +7, Survival +7
**Str** +2, **Dex** +4, **Con** +1, **Int** –4, **Wis** +2, **Cha** –2
**AC** 15; **Fort** +6, **Ref** +9, **Will** +5
**HP** 24
**Speed** 35 feet
**Melee** [one-action] jaws +9, **Damage** 1d6+2 piercing plus Knockdown
**Pack Attack** The wolf’s Strikes deal 1d4 extra damage to creatures within reach of at least two of the wolf’s allies.
#### animated-armor | Monster Core
Animated Armor
Creature 2
Medium Construct Mindless
**Perception** +6; darkvision
**Skills** Athletics +9
**Str** +3, **Dex** –3, **Con** +4, **Int** –5, **Wis** +0, **Cha** –5
**AC** 17 (13 when broken); construct armor; **Fort** +10, **Ref** +3, **Will** +4
**HP** 20; Hardness 9; **Immunities** bleed, death effects, disease, doomed, drained, fatigued, healing, mental, nonlethal attacks, paralyzed, poison, sickened, spirit, unconscious, vitality, void
**Construct Armor** As animated broom, but reduced to AC 13 when broken.
**Speed** 20 feet
**Melee** [one-action] glaive +10 (deadly d8, forceful, magical, reach 10 feet), **Damage** 1d8+4 slashing
**Melee** [one-action] gauntlet +9 (agile, free-hand, magical), **Damage** 1d6+4 bludgeoning
#### bandit | NPC Core
Bandit
Creature 2
Medium Human Humanoid
**Perception** +6
**Languages** Common
**Skills** Athletics +6, Deception +5, Forest Lore +4, Intimidation +6, Stealth +8, Survival +6, Thievery +8
**Str** +3, **Dex** +3, **Con** +1, **Int** +0, **Wis** +2, **Cha** +1
**Items** dagger, machete (see sidebar), sling (10 bullets), studded leather
**Bandit’s Ambush** When the bandit rolls initiative using Deception or Stealth, they can attempt to Demoralize one creature as a free action.
**AC** 19; **Fort** +7, **Ref** +9, **Will** +6
**HP** 30
**Speed** 25 feet; forest passage
**Melee** [one-action] machete +9 (deadly d8, sweep), **Damage** 1d6+5 slashing
**Melee** [one-action] dagger +9 (agile, versatile S), **Damage** 1d4+5 piercing
**Melee** [one-action] fist +9 (agile, nonlethal, unarmed), **Damage** 1d4+5 bludgeoning
**Ranged** [one-action] sling +9 (propulsive, range increment 50 feet, reload 1), **Damage** 1d6+3 bludgeoning
**Ranged** [one-action] dagger +9 (agile, thrown 10 feet, versatile S), **Damage** 1d4+5 piercing
**Dread Striker** Frightened creatures are off-guard to the bandit.
**Forest Passage** The bandit ignores any difficult terrain caused by plants, such as bushes, vines, and undergrowth.
#### boar | Monster Core
Boar
Creature 2
Medium Animal
**Perception** +8; low-light vision, scent (imprecise) 30 feet
**Skills** Acrobatics +5, Athletics +8, Survival +8
**Str** +4, **Dex** +1, **Con** +4, **Int** –4, **Wis** +2, **Cha** –3
**AC** 15; **Fort** +10, **Ref** +5, **Will** +8
**HP** 40
**Ferocity** [reaction]
**Speed** 40 feet
**Melee** [one-action] tusk +10, **Damage** 2d6+4 piercing
**Boar Charge** [two-actions] The boar Strides twice and then makes a tusk Strike. As long as it moved at least 20 feet, it gains a +2 circumstance bonus to its attack roll.
#### bugbear-prowler | Monster Core
Bugbear Prowler
Creature 2
Medium Bugbear Humanoid
**Perception** +7; darkvision, scent (imprecise) 30 feet
**Languages** Common, Goblin
**Skills** Acrobatics +6, Athletics +7, Intimidation +4, Stealth +6
**Str** +4, **Dex** +2, **Con** +3, **Int** –1, **Wis** +1, **Cha** +0
**Items** bastard sword, javelin (3), leather armor
**AC** 17; **Fort** +9, **Ref** +8, **Will** +5
**HP** 34
**Speed** 25 feet
**Melee** [one-action] bastard sword +10 (two-hand d12), **Damage** 1d8+4 piercing
**Melee** [one-action] fist +10 (agile, nonlethal), **Damage** 1d4+4 bludgeoning
**Ranged** [one-action] javelin +8 (thrown 30 feet), **Damage** 1d6+4 piercing
**Bushwhack** [one-action] The bugbear prowler Strides up to 10 feet and attempts to Grapple a creature they’re undetected by. If they succeed, they also deal fist damage to that creature.
**Mauler** The bugbear prowler gains a +3 circumstance bonus to damage rolls against creatures they have grabbed.
#### crocodile | Monster Core
Crocodile
Creature 2
Large Animal
**Perception** +7; low-light vision
**Skills** Athletics +8, Stealth +7 (+11 in water)
**Str** +4, **Dex** +1, **Con** +3, **Int** –5, **Wis** +1, **Cha** –4
**Deep Breath** The crocodile can hold its breath for about 2 hours.
**AC** 17; **Fort** +9, **Ref** +7, **Will** +5
**HP** 30
**Speed** 20 feet, swim 25 feet
**Melee** [one-action] jaws +10, **Damage** 1d10+4 piercing plus Grab
**Melee** [one-action] tail +10 (agile), **Damage** 1d6+4 bludgeoning
**Aquatic Ambush** [one-action] 35 feet
**Death Roll** [one-action] (attack) **Requirements** The crocodile must have a creature grabbed; **Effect** The crocodile tucks its legs and rolls rapidly, twisting its victim. It makes a jaws Strike with a +2 circumstance bonus to the attack roll against the grabbed creature. If it hits, it also knocks the creature prone. If it fails, it releases the creature.
#### draugr | Monster Core 2
Draugr
Creature 2
Medium Undead Water
**Perception** +7; darkvision
**Languages** Common (can’t speak any language)
**Skills** Athletics +10, Stealth +8
**Str** +4, **Dex** +2, **Con** +3, **Int** –1, **Wis** +1, **Cha** +1
**Items** greataxe, leather armor
**AC** 17; **Fort** +11, **Ref** +6, **Will** +7
**HP** 35, void healing; **Immunities** bleed, death effects, disease, paralyzed, poison, unconscious; **Weaknesses** vitality 5; **Resistances** fire 3
**The Sea’s Revenge** (curse, divine) A creature that slays a draugr is subjected to a mariner’s curse spell with a DC of 17. The curse ends if the draugr is buried in a calm sea or after 1 week passes.
**Speed** 25 feet, swim 25 feet
**Melee** [one-action] greataxe +10 (sweep), **Damage** 1d12+4 slashing plus grotesque gift
**Melee** [one-action] fist +10 (agile), **Damage** 1d4+4 bludgeoning plus grotesque gift
**Grotesque Gift** (olfactory) A draugr’s attacks spatter their targets with rancid flesh and rotting seaweed. A creature damaged by a draugr’s Strike must succeed at a DC 15 Fortitude save or become sickened 1 (sickened 2 on a critical failure).
**Swipe** [two-actions] The draugr powers their hate into attacking as many foes as possible. The draugr makes a melee Strike and compares the attack roll result to the AC of up to two foes, each of whom must be within its melee reach and adjacent to each other. Roll damage only once and apply it to each creature hit. A Swipe counts as two attacks for the draugr’s multiple attack penalty.
#### flaming-skull | Monster Core 2
Flaming Skull
Creature 2
Tiny Mindless Undead Unholy
**Perception** +9; darkvision
**Skills** Acrobatics +8 (+10 to Maneuver in Flight), Athletics +7
**Str** +1, **Dex** +4, **Con** +1, **Int** –5, **Wis** +3, **Cha** +0
**AC** 18; **Fort** +5, **Ref** +10, **Will** +7
**HP** 30, void healing; **Immunities** bleed, death effects, disease, fire, mental, paralyzed, poison, unconscious; **Weaknesses** vitality 3
**Fiery Explosion** When destroyed, a flaming skull explodes in a blast of fire and bone that deals 1d6 piercing damage plus 1d6 fire damage to each adjacent creature (DC 18 basic Reflex save).
**Speed** 15 feet, fly 30 feet
**Melee** [one-action] forehead +10 (finesse), **Damage** 1d6+3 bludgeoning plus 1d6 fire
**Ranged** [one-action] spitfire +10 (agile, fire, range increment 20 feet), **Damage** 1d12+2 fire
**Flaming Shroud** A flaming skull is shrouded in hideous flames. It deals 1d6 fire damage to any unattended item it touches and on a forehead Strike. When a flaming skull gets a critical hit with a Strike that deals fire damage, the target catches fire, taking 1d4 persistent fire damage.
#### kobold-trapper | NPC Core
Kobold Trapper
Creature 2
Small Humanoid Kobold
**Perception** +7 (+9 to Seek for traps); darkvision
**Languages** Common, Sakvroth
**Skills** Acrobatics +5, Crafting +8, Stealth +7, Survival +7
**Str** +1, **Dex** +3, **Con** +1, **Int** +3, **Wis** +2, **Cha** +0
**Items** backpack, crossbow (20 bolts), formula book (containing formulas for three 1st- or 2nd-level snares), leather armor, light hammer
**Booby-Trapped** A kobold trapper protects items in their backpack with a booby trap. This booby trap requires a successful DC 18 Perception check to notice, and two successful DC 15 Thievery checks to disable. Accessing the backpack without disabling the trap destroys its contents, and splinters explode in a 10-foot burst centered on the backpack, dealing 3d6 piercing damage (DC 15 basic Reflex save).
**AC** 18; **Fort** +5, **Ref** +11, **Will** +8; +1 circumstance to all defenses vs. traps
**HP** 32
**Speed** 25 feet
**Melee** [one-action] light hammer +7 (agile), **Damage** 1d6+1 bludgeoning
**Melee** [one-action] claw +7 (agile, unarmed), **Damage** 1d4+1 slashing
**Ranged** [one-action] crossbow +9 (range increment 120 feet, reload 1), **Damage** 1d8 piercing
**Ranged** [one-action] light hammer +9 (agile, thrown 20 feet), **Damage** 1d6+1 bludgeoning
**Construct Trap** [three-actions] (manipulate) The kobold trapper creates a rudimentary trap on a surface in an adjacent square. The trap activates the next time a creature moves adjacent to it. The creature takes 2d6 bludgeoning, piercing, or slashing damage (determined by the trapper when the trap is constructed) with a DC 18 basic Reflex save. On a failure, the creature also takes a –5 status penalty to all Speeds for 1 minute. The trap is destroyed when activated or after 8 hours, whichever comes first. A trapper typically carries enough raw materials to make six traps each day.
#### lycanthrope-wererat | Monster Core
Wererat
Creature 2
Medium Beast Human Humanoid Werecreature
**Perception** +8; low-light vision, scent (imprecise) 30 feet
**Languages** Common; rat empathy
**Skills** Acrobatics +8, Athletics +6 (+8 to Climb or Swim), Deception +5, Society +4, Stealth +8
**Str** +2, **Dex** +4, **Con** +2, **Int** +0, **Wis** +2, **Cha** +1
**Items** hand crossbow (20 bolts), leather armor, shortsword
**Rat Empathy** The wererat can communicate with rodents.
**AC** 19; **Fort** +6, **Ref** +10, **Will** +8
**HP** 45; **Weaknesses** silver 5
**Nimble Dodge** [reaction] **Trigger** A creature targets the wererat with an attack and the wererat can see the attacker; **Effect** The wererat gains a +2 circumstance bonus to AC against the triggering attack.
**Speed** 25 feet
**Melee** [one-action] shortsword +10 (agile, finesse, versatile S), **Damage** 1d6+4 piercing
**Melee** [one-action] claw +10 (agile, finesse), **Damage** 1d6+2 slashing
**Melee** [one-action] jaws +10 (finesse), **Damage** 1d8+2 piercing plus curse of the wererat
**Ranged** [one-action] hand crossbow +10 (range increment 60 feet, reload 1), **Damage** 1d6 piercing
**Change Shape** [one-action] (concentrate, polymorph, primal) Human with fist +10 for 1d4+2 bludgeoning, or Small rat with Speed 30 feet, climb 10 feet.
**Curse of the Wererat** (curse, primal) This curse affects only humanoids. **Saving Throw** DC 15 Fortitude. On each full moon, the cursed creature must succeed at another Fortitude save or turn into the same kind of werecreature until dawn. The creature is under the GM’s control and goes on a rampage for half the night before falling unconscious until dawn.
**Moon Frenzy** (polymorph, primal) When a full moon appears in the night sky, the werecreature must enter hybrid form, can’t Change Shape thereafter, becomes one size larger, increases its reach by 5 feet, and increases the damage of its jaws by 2. When the moon sets or the sun rises, the werecreature returns to humanoid form and is fatigued for 2d4 hours.
**Sneak Attack** The wererat deals 1d6 extra precision damage to off-guard creatures.
#### zombie-brute | Monster Core
Zombie Brute
Creature 2
Large Mindless Undead Unholy Zombie
**Perception** +4; darkvision
**Skills** Athletics +11
**Str** +5, **Dex** –3, **Con** +4, **Int** –5, **Wis** +0, **Cha** –2
**Slow** As zombie shambler.
**AC** 15; **Fort** +10, **Ref** +3, **Will** +6
**HP** 70, void healing; **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Weaknesses** slashing 10, vitality 10
**Speed** 25 feet
**Melee** [one-action] fist +11 (reach 10 feet), **Damage** 1d12+5 bludgeoning plus Improved Push 5 feet
#### animated-statue | Monster Core
Animated Statue
Creature 3
Medium Construct Mindless
**Perception** +9; darkvision
**Skills** Athletics +11
**Str** +4, **Dex** –2, **Con** +5, **Int** –5, **Wis** +0, **Cha** –5
**AC** 19 (15 when broken); construct armor; **Fort** +12, **Ref** +5, **Will** +5
**HP** 35; Hardness 6; **Immunities** bleed, death effects, disease, doomed, drained, fatigued, healing, mental, nonlethal attacks, paralyzed, poison, sickened, spirit, unconscious, vitality, void
**Construct Armor** As animated broom, but reduced to AC 15 when broken.
**Speed** 20 feet
**Melee** [one-action] fist +11 (magical), **Damage** 1d8+6 bludgeoning plus Grab
#### chupacabra | Monster Core
Chupacabra
Creature 3
Small Beast
**Perception** +9; darkvision
**Languages** Aklo (can’t speak any language)
**Skills** Acrobatics +9 (+11 to Leap), Athletics +9, Stealth +9 (+11 in undergrowth or rocky areas)
**Str** +3, **Dex** +4, **Con** +2, **Int** –3, **Wis** +2, **Cha** –2
**AC** 18; **Fort** +9, **Ref** +11, **Will** +7
**HP** 45
**Speed** 25 feet
**Melee** [one-action] jaws +11 (finesse), **Damage** 1d10+5 piercing plus Grab
**Melee** [one-action] claw +11 (agile, finesse), **Damage** 1d6+5 slashing
**Pounce** [one-action] The chupacabra Strides and makes a Strike at the end of that movement. If the chupacabra began this action hidden, it remains hidden until after this ability’s Strike.
**Suck Blood** [one-action] **Requirements** The chupacabra has a creature grabbed; **Effect** The chupacabra sucks blood from the grabbed creature. The chupacabra gains the quickened condition for 1 minute and can use the extra action only for Strike and Stride actions. A chupacabra can’t Suck Blood again while it is quickened in this way. A creature that has its blood drained by a chupacabra is drained 1 until it receives healing (of any kind or amount).
#### cockatrice | Monster Core
Cockatrice
Creature 3
Small Beast
**Perception** +8; darkvision
**Skills** Acrobatics +11
**Str** –2, **Dex** +4, **Con** +1, **Int** –3, **Wis** +1, **Cha** –1
**AC** 17; **Fort** +8, **Ref** +11, **Will** +6
**HP** 45; **Immunities** petrified
**Speed** 20 feet, fly 40 feet
**Melee** [one-action] beak +13 (finesse, magical), **Damage** 1d8–2 piercing plus calcification
**Calcification** (incapacitation, primal) A peck from a cockatrice hardens the flesh of the creature struck. The target must succeed at a DC 20 Fortitude save or become slowed 1 (or slowed 2 on a critical failure). Further failed saves against calcification increase the slowed condition. Once a creature’s actions are reduced to 0 by calcification, that creature becomes petrified. If the creature isn’t petrified, the slowed conditions end once 1 minute passes without the creature failing a save against calcification. Every 24 hours after it was petrified, the victim can attempt a DC 20 Fortitude save to recover. On a success, it becomes flesh again, but is slowed 1 for the next 24 hours. On a critical success, the creature recovers and isn’t slowed. On a failure, the creature remains petrified but can try again in 24 hours. On a critical failure, the petrification is permanent, and the creature can’t attempt any more saves.
#### wolf-dire | Monster Core
Dire Wolf
Creature 3
Large Animal
**Perception** +10; low-light vision, scent (imprecise) 30 feet
**Skills** Acrobatics +8, Athletics +10, Stealth +8, Survival +10
**Str** +5, **Dex** +3, **Con** +4, **Int** –4, **Wis** +3, **Cha** –2
**AC** 18; **Fort** +11, **Ref** +8, **Will** +8
**HP** 50
**Buck** [reaction] DC 20
**Speed** 35 feet
**Melee** [one-action] jaws +12 (reach 10 feet), **Damage** 1d10+5 piercing plus Grab or Knockdown
**Pack Attack** The dire wolf’s Strikes deal 1d6 extra damage to creatures within reach of at least two of the wolf’s allies.
**Worry** [one-action] (attack) **Requirements** The dire wolf has a creature grabbed or restrained in its jaws; **Effect** The dire wolf fiercely shakes the creature with its teeth, dealing 1d10+2 damage with a DC 20 basic Fortitude save.
#### bear-grizzly | Monster Core
Grizzly Bear
Creature 3
Large Animal
**Perception** +10; low-light vision, scent (imprecise) 30 feet
**Skills** Athletics +11, Survival +8
**Str** +4, **Dex** +1, **Con** +5, **Int** –4, **Wis** +1, **Cha** –2
**AC** 17; **Fort** +12, **Ref** +6, **Will** +8
**HP** 59
**Speed** 35 feet
**Melee** [one-action] jaws +11, **Damage** 2d8+4 piercing
**Melee** [one-action] claw +11 (agile), **Damage** 1d10+4 slashing plus Grab
**Mauler** The grizzly bear gains a +2 circumstance bonus to damage rolls against creatures it has grabbed.
**Rush** [two-actions] The grizzly bear Strides and makes a Strike at the end of that movement. During the Stride, the grizzly bear gains a +10-foot circumstance bonus to its Speed.
#### mage-for-hire | NPC Core
Mage For Hire
Creature 3
Medium Human Humanoid
**Perception** +7
**Languages** Common
**Skills** Arcana +11, Society +9, Stealth +7, Thievery +9
**Str** +0, **Dex** +2, **Con** +1, **Int** +4, **Wis** +1, **Cha** +1
**Items** invisibility potion, spellbook, staff, thieves’ toolkit
**AC** 17; **Fort** +8, **Ref** +9, **Will** +10
**HP** 30
**Speed** 25 feet
**Melee** [one-action] staff +7 (two-hand d8), **Damage** 1d4 bludgeoning
**Arcane Prepared Spells** DC 20, attack +12; **2nd** floating flame, knock, see the unseen; **1st** force barrage, grease, mystic armor, sure strike; **Cantrips (2nd)** daze, detect magic, electric arc, light, message, shield, telekinetic hand
#### watch-officer | NPC Core
Watch Officer
Creature 3
Medium Human Humanoid
**Perception** +8 (+9 to Sense Motive)
**Languages** Common
**Skills** Athletics +11, Diplomacy +6, Intimidation +9, Legal Lore +7, Society +5
**Str** +4, **Dex** +1, **Con** +3, **Int** +0, **Wis** +1, **Cha** +1
**Items** breastplate, crossbow (20 bolts), dagger, signal whistle, steel shield (Hardness 5, HP 20, BT 10), warhammer
**AC** 19 (21 with shield raised); **Fort** +10, **Ref** +6, **Will** +8
**HP** 45
**Air of Authority** (aura, emotion, mental) 10 feet. Creatures in the aura who are the same or lower level than the watch officer take a –2 status penalty to their Will DC against the watch officer’s attempts to Coerce or Demoralize them.
**Bravery** When the watch officer rolls a success on a Will save against a fear effect, they get a critical success instead. In addition, any time they gain the frightened condition, reduce its value by 1.
**Reactive Strike** [reaction]
**Shield Block** [reaction]
**Speed** 25 feet
**Melee** [one-action] warhammer +13 (shove), **Damage** 1d8+7 bludgeoning
**Melee** [one-action] fist +13 (agile, nonlethal, unarmed), **Damage** 1d4+7 bludgeoning
**Ranged** [one-action] crossbow +10 (range increment 120 feet, reload 1), **Damage** 1d8+3 piercing
**Sudden Charge** [two-actions] **Frequency** once per round; **Effect** The watch officer Strides twice. If they end their movement within melee reach of at least one enemy, they can make a melee Strike against that enemy.
#### lycanthrope-werewolf | Monster Core
Werewolf
Creature 3
Medium Beast Human Humanoid Werecreature
**Perception** +9; low-light vision, scent (imprecise) 30 feet
**Languages** Common; wolf empathy
**Skills** Acrobatics +7, Athletics +9, Survival +10
**Str** +4, **Dex** +2, **Con** +2, **Int** –1, **Wis** +2, **Cha** +1
**Items** battle axe, composite shortbow (20 arrows), studded leather armor
**Wolf Empathy** The werewolf can communicate with canine creatures.
**AC** 17; **Fort** +11, **Ref** +9, **Will** +7
**HP** 63; **Weaknesses** silver 5
**Reactive Strike** [reaction]
**Speed** 25 feet
**Melee** [one-action] battle axe +11 (sweep), **Damage** 1d8+8 slashing
**Melee** [one-action] claw +11 (agile), **Damage** 1d6+8 slashing
**Melee** [one-action] jaws +11, **Damage** 1d8+8 piercing plus curse of the werewolf
**Ranged** [one-action] composite shortbow +9 (deadly d10, range increment 60 feet, reload 0), **Damage** 1d6+4 piercing
**Change Shape** [one-action] (concentrate, polymorph, primal) Human with fist +11 for 1d4+8 bludgeoning, or wolf with Speed 40 feet and jaws with Knockdown.
**Curse of the Werewolf** (curse, primal) This curse affects only humanoids. **Saving Throw** DC 17 Fortitude. On each full moon, the cursed creature must succeed at another Fortitude save or turn into the same kind of werecreature until dawn. The creature is under the GM’s control and goes on a rampage for half the night before falling unconscious until dawn.
**Moon Frenzy** (polymorph, primal) When a full moon appears in the night sky, the werecreature must enter hybrid form, can’t Change Shape thereafter, becomes one size larger, increases its reach by 5 feet, and increases the damage of its jaws by 2. When the moon sets or the sun rises, the werecreature returns to humanoid form and is fatigued for 2d4 hours.
**Pack Attack** The werewolf’s Strikes deal 1d6 extra damage to creatures within reach of at least two of the werewolf’s allies.
#### wight | Monster Core
Wight
Creature 3
Medium Undead Unholy Wight
**Perception** +10; darkvision
**Languages** Common, Necril
**Skills** Athletics +10, Intimidation +9, Stealth +8
**Str** +4, **Dex** +1, **Con** +4, **Int** +0, **Wis** +3, **Cha** +2
**Items** dagger
**Grave Weapon** (divine) The wight is bound to a dagger it was buried with. Other wights can be bound to different weapons.
**AC** 18; **Fort** +11, **Ref** +6, **Will** +10
**HP** 40, fueled by spite, void healing; **Immunities** bleed, death effects, disease, paralyzed, poison, unconscious
**Final Spite** [reaction] **Trigger** The wight is reduced to 0 Hit Points; **Effect** The wight makes a Strike before being destroyed. This Strike can inflict corrupting spite, but fueled by spite doesn’t apply.
**Fueled by Spite** Each time a creature loses Hit Points due to a corrupting spite curse the wight inflicted, the wight gains 3 temporary Hit Points.
**Speed** 25 feet
**Melee** [one-action] dagger +12 (agile, versatile S), **Damage** 1d4+6 slashing plus corrupting spite
**Melee** [one-action] claw +12 (agile), **Damage** 1d4+6 slashing plus corrupting spite
**Ranged** [one-action] dagger +10 (agile, thrown 10 feet, versatile S), **Damage** 1d4+6 slashing plus corrupting spite
**Corrupting Spite** (curse, divine, void) The wight’s unarmed attacks and bound weapons inflict a curse that makes a creature grow weak and spiteful. If a wight inflicts corrupting spite on a creature already afflicted by it, the victim attempts a new save, ignoring the result if it’s better than a failure. A living humanoid that dies while under the curse rises as a wight after 1d4 rounds, controlled by the wight that killed it. The wight spawn can’t inflict corrupting spite and is clumsy 2. If its creator dies or after roughly a month of existence, the new wight becomes autonomous and turns into a normal wight; **Saving Throw** DC 17 Fortitude; **Stage 1** drained 1 (1 round); **Stage 2** drained 2 and doesn’t treat any creatures as allies (1 round); **Stage 3** As stage 2, except drained 3 (1 round); **Stage 4** As stage 2, except drained 4 (1 round).
#### barghest | Monster Core
Barghest
Creature 4
Medium Beast Unholy
**Perception** +12; darkvision, scent (imprecise) 30 feet
**Languages** Common, Fey, Goblin, Jotun
**Skills** Athletics +13, Deception +11, Diplomacy +9, Intimidation +11, Stealth +10, Survival +12
**Str** +5, **Dex** +2, **Con** +3, **Int** +2, **Wis** +2, **Cha** +3
**AC** 20; **Fort** +11, **Ref** +12, **Will** +8
**HP** 50; **Weaknesses** holy 5; **Resistances** physical 5 (except cold iron)
**Primal Hunt** [reaction] (primal, teleportation) **Trigger** A creature within the barghest’s reach takes a move or teleportation action; **Effect** After the triggering action, the barghest can teleport up to 60 feet to a space adjacent to that creature.
**Speed** 25 feet
**Melee** [one-action] jaws +13 (unholy), **Damage** 2d8+5 piercing plus Knockdown
**Melee** [one-action] claw +13 (agile, unholy), **Damage** 2d6+5 slashing plus unhealing wound
**Primal Innate Spells** DC 21; **2nd** invisibility, mist; **Cantrips (2nd)** figment, light
**Change Shape** [one-action] (concentrate, polymorph, primal) The barghest takes on the shape of a humanoid, a dog, or its true form. Their size changes to match the new form. When the barghest is a humanoid, their claw Strike deals bludgeoning damage and they lose their jaws Strike. When the barghest is a dog, their Speed changes to 35 feet. Each individual barghest has only one humanoid form and one dog form.
**Unhealing Wound** (curse, primal) A creature damaged by the barghest’s claws must succeed at a DC 21 Fortitude save or be cursed. The cursed creature can’t regain Hit Points except via magic until it returns to maximum Hit Points. The creature can attempt a new saving throw against the curse every 24 hours.
#### bounty-hunter | NPC Core
Bounty Hunter
Creature 4
Medium Human Humanoid
**Perception** +13
**Languages** Common
**Skills** Athletics +9, Deception +10, Diplomacy +8, Intimidation +8, Stealth +12, Survival +9
**Str** +3, **Dex** +4, **Con** +1, **Int** +0, **Wis** +3, **Cha** +0
**Items** crossbow (10 bolts), falchion, simple manacles, studded leather
**AC** 21; **Fort** +9, **Ref** +12, **Will** +11
**HP** 60
**Speed** 25 feet
**Melee** [one-action] falchion +13 (forceful, sweep), **Damage** 1d10+6 slashing
**Ranged** [one-action] crossbow +14 (range increment 120 feet, reload 1), **Damage** 1d8+3 piercing
**Hunt Prey** [one-action] (concentrate) The bounty hunter designates a single creature they can see and hear, or one they’re Tracking or Gathering Information about, as their prey. The bounty hunter gains a +2 circumstance bonus to Perception checks to Seek the prey, to Survival checks to Track the prey, and to Diplomacy checks to Gather Information about the prey. This effect lasts until they use Hunt Prey again.
**Running Reload** [one-action] The bounty hunter Stride, Steps, or Sneaks, and then Interacts to reload.
**Precision Edge** The first time the bounty hunter hits their hunted prey in a round, they deal an additional 1d8 precision damage.
**Posse’s Edge** The bounty hunter and their allies gain a +1 circumstance bonus on initiative rolls if the opposing side includes their hunted prey.
#### burglar | NPC Core
Burglar
Creature 4
Medium Human Humanoid
**Perception** +10 (+11 to find traps)
**Languages** Common
**Skills** Acrobatics +10, Athletics +8, Deception +7, Society +7, Stealth +12, Thievery +12, Underworld Lore +7
**Str** +2, **Dex** +4, **Con** +1, **Int** +1, **Wis** +2, **Cha** +1
**Items** climbing kit, composite shortbow (10 arrows), lesser darkvision elixir, leather armor, shortsword, thieves’ toolkit
**AC** 21 (22 vs. traps); **Fort** +7, **Ref** +12, **Will** +10; +1 circumstance to all saves vs. traps
**HP** 60
**Deny Advantage** The burglar isn’t off-guard to creatures of 4th level or lower that are hidden, undetected, flanking, or using surprise attack.
**Nimble Dodge** [reaction] **Trigger** The burglar is targeted with a melee or ranged attack by an attacker it can see; **Effect** The burglar gains a +2 circumstance bonus to AC against the triggering attack.
**Speed** 30 feet
**Melee** [one-action] shortsword +14 (agile, finesse, versatile S), **Damage** 1d6+5 piercing
**Melee** [one-action] fist +14 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+5 bludgeoning
**Ranged** [one-action] composite shortbow +14 (deadly d10, propulsive, range increment 60 feet, reload 0), **Damage** 1d6+4 piercing
**Mobility** When the burglar Strides half their Speed or less, that movement does not trigger reactions.
**Sneak Attack** The burglar deals an extra 1d6 precision damage to off-guard creatures.
**Surprise Attack** On the first round of combat, creatures that haven’t acted yet are off-guard to the Burglar.
#### daeodon-dire-boar | Monster Core
Daeodon
Creature 4
Large Animal
**Perception** +12; low-light vision, scent (imprecise) 30 feet
**Skills** Acrobatics +8, Athletics +12, Survival +10
**Str** +6, **Dex** +0, **Con** +3, **Int** –4, **Wis** +2, **Cha** –1
**AC** 21; **Fort** +13, **Ref** +9, **Will** +10
**HP** 60
**Ferocity** [reaction]
**Speed** 40 feet
**Melee** [one-action] tusk +14, **Damage** 2d8+6 piercing
**Daeodon Charge** [two-actions] The daeodon Strides twice and then makes a tusk Strike. As long as it moved at least 20 feet, it gains a +2 circumstance bonus to its attack roll. A Medium or smaller creature struck by this attack must succeed at a DC 19 Reflex save or be knocked prone by the blow.
#### goblin-scavenger | NPC Core
Goblin Scavenger
Creature 4
Small Goblin Humanoid
**Perception** +14; darkvision
**Languages** Common, Goblin
**Skills** Crafting +12, Society +8, Stealth +11, Survival +10, Thievery +9
**Str** +1, **Dex** +3, **Con** +2, **Int** +2, **Wis** +3, **Cha** +0
**Items** big boom gun (10 rounds), bundle of fireworks (2), dogslicer, leather armor
**Big Boom Gun** The scavenger’s gun is a comically oversized hand cannon that has the fatal d12 trait and a 20-foot range increment. If a Strike with it critically fails, the weapon misfires and explodes, dealing 1d12 fire damage to its wielder. It’s a martial one-handed weapon with 2 Bulk and a Price of 10 gp. It has the uncommon, cobbled, and goblin traits. The cobbled trait means that on a failed attack roll with the gun, the user must succeed at a DC 5 flat check or the weapon misfires.
**AC** 21; **Fort** +9, **Ref** +11, **Will** +13
**HP** 70
**Finders Keepers** [reaction] **Trigger** A creature within 15 feet drops an item; **Requirements** The goblin scavenger has a hand free; **Effect** The goblin scavenger Strides up to their speed to an adjacent square and Interacts to pick up the item. The movement triggers reactions as normal, but the Interact action to pick up the item does not.
**Speed** 25 feet
**Melee** [one-action] dogslicer +12 (agile, backstabber, finesse), **Damage** 2d6+3 slashing
**Melee** [one-action] jaws +12 (unarmed), **Damage** 1d8+3 piercing
**Ranged** [one-action] big boom gun +14 (cobbled; fatal d12; modular B, P, or S; range increment 20 feet; reload 1), **Damage** 2d6+2 modular
**Fireworks Barrage** [two-actions] (manipulate) **Requirements** The goblin scavenger has a free hand; **Effect** The goblin scavenger draws a bundle of fireworks and launches them toward a point within 60 feet, where they explode, dealing 1d10 fire damage and 1d10 sonic damage in a 10-foot burst. Every creature in the area must attempt a DC 21 Reflex save.
**Critical Success** The creature is unaffected. The goblin scavenger realizes that’s because a firework fell at their feet and takes 2 fire damage when it explodes in their face.
**Success** The creature takes half damage.
**Failure** The creature takes full damage and is dazzled and deafened for 1 round.
**Critical Failure** As failure, except the creature is also stunned 1.
**One Person’s Junk** The goblin scavenger intuitively knows how to make use of junk. When they use a weapon with the goblin trait or an improvised weapon, they do an additional die of damage (already included in the Strikes above).
#### ice-troll | Monster Core 2
Ice Troll
Creature 4
Large Cold Giant Humanoid Troll
**Perception** +10; darkvision
**Languages** Jotun
**Skills** Athletics +10, Intimidation +10, Survival +10
**Str** +5, **Dex** +2, **Con** +5, **Int** –2, **Wis** +2, **Cha** –2
**Easily Misled** The ice troll takes a –4 circumstance penalty to their Perception DC against Deception checks.
**Items** hatchet
**AC** 19; **Fort** +13, **Ref** +10, **Will** +8
**HP** 90, regeneration 15 (deactivated by fire or sonic); **Immunities** cold; **Weaknesses** fire 10, sonic 10
**Furious Carve** [reaction] **Trigger** The ice troll takes fire or sonic damage; **Effect** The troll makes a hatchet or claw Strike against a random creature within reach. If the ice troll has persistent fire damage, they attempt a DC 15 flat check to remove it.
**Speed** 30 feet; ice passage
**Melee** [one-action] jaws +13 (reach 10 feet), **Damage** 2d8+5 piercing
**Melee** [one-action] hatchet +13 (agile, reach 10 feet, sweep), **Damage** 2d6+5 slashing
**Melee** [one-action] claw +13 (agile, reach 10 feet), **Damage** 2d4+5 slashing
**Ranged** [one-action] hatchet +10 (agile, sweep, thrown 10 feet), **Damage** 2d6+5 slashing
**Brutal Sweep** [three-actions] **Requirements** The ice troll is wielding a hatchet; **Effect** The troll sweeps their hatchet in a large arc, dealing 3d6 slashing damage to all creatures in a 5-foot emanation (DC 18 basic Reflex save).
**Ice Passage** An ice troll isn’t impeded by difficult terrain caused by snow or ice, nor do they need to attempt Acrobatics checks to keep from falling on slippery ice.
**Rend** [one-action] claw
#### kelpie | Monster Core 2
Kelpie
Creature 4
Large Amphibious Fey
**Perception** +11; low-light vision
**Languages** Common, Fey, Thalassic
**Skills** Athletics +11, Deception +14, Stealth +10
**Str** +5, **Dex** +2, **Con** +3, **Int** –1, **Wis** +3, **Cha** +4
**AC** 21; **Fort** +11, **Ref** +12, **Will** +14
**HP** 60; **Weaknesses** cold iron 5; **Resistances** fire 5
**Speed** 35 feet, swim 35 feet
**Melee** [one-action] jaws +13, **Damage** 2d6+7 bludgeoning plus Grab
**Captivating Lure** [two-actions] (concentrate, emotion, incapacitation, mental, primal) The kelpie instills an overwhelming attraction to itself within the mind of a single creature within 60 feet. The target perceives the kelpie as a desirable person (if the kelpie is in humanoid form) or a magnificent steed (if the kelpie is in equine form) and must attempt a DC 23 Will saving throw.
**Critical Success** The creature is unaffected and is temporarily immune to Captivating Lure for 24 hours.
**Success** The creature is stupefied 1 for 1 round and is then temporarily immune to Captivating Lure for 24 hours.
**Failure** The creature is fascinated, and it must spend each of its actions to move closer to the kelpie as expediently as possible while avoiding obvious dangers. If a captivated creature is adjacent to the kelpie, it either attempts to mount the kelpie (if the kelpie is in equine form) or stays still and doesn’t act. If the creature is attacked by the kelpie, or if it can’t breathe water and enters an area of water, the creature is freed from captivation at the end of the kelpie’s turn.
**Critical Failure** As failure, but the target doesn’t consider water a danger and will enter an area of water even if it can’t swim or breathe water. If it is attacked by the kelpie or starts to drown, it can attempt a new save at the start of its next turn, but it isn’t freed automatically.
**Change Shape** [one-action] (concentrate, polymorph, primal) The kelpie can take on the appearance of any Medium or Large animal of an equine nature (such as a horse, hippocampus, or pony), or any Small or Medium humanoid. This doesn’t change its Speeds or its attack and damage modifiers with its Strikes.
#### orc-gamekeeper | NPC Core
Orc Gamekeeper
Creature 4
Medium Humanoid Orc
**Perception** +13; darkvision
**Languages** Common, Orcish
**Skills** Athletics +13, Diplomacy +9, Nature +13, Stealth +12, Survival +11
**Str** +3, **Dex** +4, **Con** +0, **Int** +0, **Wis** +3, **Cha** +1
**Items** bola (4), hampering snare (2), net, whip
**Insistent Command** When the gamekeeper rolls a success to Command an Animal, they get a critical success instead; if they roll a critical failure, they get a failure instead.
**AC** 20; **Fort** +10, **Ref** +12, **Will** +9
**HP** 65
**Play Chicken** [reaction] **Trigger** An adjacent enemy misses the gamekeeper with a melee attack; **Effect** The gamekeeper tries to catch the overextended attacker and attempts to Grapple them.
**Speed** 25 feet
**Melee** [one-action] whip +14 (disarm, finesse, nonlethal, reach, trip), **Damage** 1d4+9 slashing
**Melee** [one-action] fist +14 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+9 bludgeoning
**Ranged** [one-action] bola +14 (nonlethal, ranged trip, thrown 20 feet), **Damage** 1d6+9 bludgeoning
**Animal Tandem** [two-actions] The orc gamekeeper makes a Strike against a creature adjacent to one of the gamekeeper’s animal allies. If it hits, the animal ally deals one die of damage to the target, using the highest damage die among its unarmed attacks.
#### great-cat-tiger | Monster Core
Tiger
Creature 4
Large Animal
**Perception** +12; low-light vision, scent (imprecise) 30 feet
**Skills** Acrobatics +11, Athletics +13, Stealth +13
**Str** +5, **Dex** +3, **Con** +3, **Int** –4, **Wis** +2, **Cha** –2
**AC** 21; **Fort** +13, **Ref** +11, **Will** +8
**HP** 60
**Speed** 30 feet
**Melee** [one-action] jaws +13, **Damage** 1d10+7 piercing plus Grab
**Melee** [one-action] claw +13 (agile), **Damage** 1d8+7 slashing
**Pounce** [one-action] The tiger Strides and makes a Strike at the end of that movement. If the tiger began this action hidden, it remains hidden until after this ability’s Strike.
**Sneak Attack** The tiger deals 1d6 extra precision damage to off-guard creatures.
**Wrestle** [one-action] The tiger makes a claw Strike against a creature it is grabbing. If the attack hits, that creature is knocked prone.
#### lycanthrope-werebear | Monster Core
Werebear
Creature 4
Uncommon Large Beast Human Humanoid Werecreature
**Perception** +11; low-light vision, scent (imprecise) 30 feet
**Languages** Common; bear empathy
**Skills** Athletics +12, Medicine +9, Nature +11, Stealth +11, Survival +11
**Str** +5, **Dex** +2, **Con** +4, **Int** +1, **Wis** +3, **Cha** –1
**Items** chain shirt, greataxe, hatchet (8)
**Bear Empathy** The werebear can communicate with ursine creatures.
**AC** 23; **Fort** +12, **Ref** +10, **Will** +10
**HP** 75; **Weaknesses** silver 5
**Speed** 25 feet
**Melee** [one-action] claw +13 (agile, reach 10 feet), **Damage** 1d10+7 slashing plus Grab
**Melee** [one-action] greataxe +13 (reach 10 feet, sweep), **Damage** 1d12+7 slashing
**Melee** [one-action] hatchet +13 (agile, sweep), **Damage** 1d6+7 slashing
**Melee** [one-action] jaws +13 (reach 10 feet), **Damage** 1d12+7 piercing plus curse of the werebear
**Ranged** [one-action] hatchet +10 (agile, sweep, thrown 10 feet), **Damage** 1d6+7 slashing
**Change Shape** [one-action] (concentrate, polymorph, primal) Medium human with fist +13 for 1d4+7 bludgeoning, or grizzly bear with Speed 35 feet.
**Curse of the Werebear** (curse, primal) This curse affects only humanoids. **Saving Throw** DC 18 Fortitude. On each full moon, the cursed creature must succeed at another Fortitude save or turn into the same kind of werecreature until dawn. The creature is under the GM’s control and goes on a rampage for half the night before falling unconscious until dawn.
**Hunt Prey** [one-action] (concentrate) The werebear designates a single creature they can see and hear, or one they’re Tracking, as their prey. The werebear gains a +2 circumstance bonus to Perception checks when they Seek their prey and to Survival checks when they Track their prey. The first time the werebear hits the designated prey in a round, they deal an additional 1d8 precision damage. These effects last until the werebear uses Hunt Prey again.
**Mauler** The werebear gains a +2 circumstance bonus to damage rolls against creatures it has grabbed.
**Moon Frenzy** (polymorph, primal) When a full moon appears in the night sky, the werecreature must enter hybrid form, can’t Change Shape thereafter, becomes one size larger, increases its reach by 5 feet, and increases the damage of its jaws by 2. When the moon sets or the sun rises, the werecreature returns to humanoid form and is fatigued for 2d4 hours.
#### army-ant-swarm | Monster Core
Army Ant Swarm
Creature 5
Large Animal Swarm
**Perception** +11; darkvision, scent (imprecise) 30 feet
**Skills** Athletics +7
**Str** –2, **Dex** +4, **Con** +4, **Int** –5, **Wis** +2, **Cha** –4
**AC** 21; **Fort** +13, **Ref** +11, **Will** +9
**HP** 55; **Immunities** precision, swarm mind; **Resistances** bludgeoning 2, piercing 5, slashing 5; **Weaknesses** area damage 5, splash damage 5
**Cling** [reaction] **Trigger** A creature leaves the swarm’s space; **Effect** The swarm takes 1d6 damage as ants cling to the creature and continue biting, dealing 3d6 persistent piercing damage. High winds or immersion in water reduces the DC of the flat check to end this persistent damage to 5. Any area damage dealt to the creature destroys these clinging ants.
**Speed** 30 feet, climb 30 feet
**Swarming Bites** [one-action] Each enemy in the swarm’s space takes 3d6 piercing damage (DC 21 basic Fortitude save). A creature that fails its save against Swarming Bites becomes clumsy 1 for 1 round. If the creature attempts a concentrate or manipulate action while affected, it must succeed at a DC 5 flat check or the action is lost; roll the check after spending the action, but before any effects are applied.
#### basilisk | Monster Core
Basilisk
Creature 5
Medium Beast
**Perception** +11; darkvision
**Skills** Athletics +13, Stealth +8
**Str** +4, **Dex** –1, **Con** +5, **Int** –3, **Wis** +2, **Cha** +1
**AC** 22; **Fort** +14, **Ref** +8, **Will** +11
**HP** 75; **Immunities** petrified
**Petrifying Glance** [reaction] (arcane, aura, visual) **Trigger** A creature within 30 feet that the basilisk can see starts its turn; **Effect** The target must attempt a DC 20 Fortitude save. If it fails, it’s slowed 1 for 1 minute as its body slowly stiffens.
**Speed** 20 feet
**Melee** [one-action] jaws +15, **Damage** 2d8+4 piercing
**Petrifying Gaze** [two-actions] (arcane, concentrate, incapacitation, visual) The basilisk stares at a creature it can see within 30 feet. That creature must attempt a DC 22 Fortitude save. If it fails and has not already been slowed by Petrifying Glance or this ability, it becomes slowed 1. If the creature was already slowed by this ability or Petrifying Glance, a failed save causes the creature to be petrified permanently. A creature petrified in this manner that is coated (not just splashed) with fresh basilisk blood no more than 1 hour old is instantly restored to flesh. A single basilisk contains enough blood to coat 1d4 Medium creatures in this manner.
#### cyclops | Monster Core
Cyclops
Creature 5
Uncommon Large Giant Humanoid
**Perception** +12; low-light vision
**Languages** Common, Cyclops, Jotun
**Skills** Athletics +14, Fortune-Telling Lore +13, Intimidation +10, Survival +12
**Str** +5, **Dex** –1, **Con** +2, **Int** +0, **Wis** +3, **Cha** –1
**Items** greataxe, heavy crossbow (10 bolts), hide armor
**AC** 21; **Fort** +13, **Ref** +8, **Will** +12
**HP** 80
**Ferocity** [reaction]
**Flash of Insight** [free-action] (fortune, occult) **Frequency** once per day; **Trigger** The cyclops is about to roll a d20; **Effect** The cyclops peers into an occluded spectrum of possible futures. They get a success (but not a critical success) on the roll instead of rolling.
**Speed** 30 feet
**Melee** [one-action] greataxe +14 (reach 10 feet, sweep), **Damage** 1d12+9 slashing
**Ranged** [one-action] heavy crossbow +8 (range increment 120 feet, reload 2), **Damage** 1d10+4 piercing
**Swipe** [two-actions] **Frequency** once per round; **Effect** The cyclops makes a melee Strike and compares the attack roll result to the AC of up to two foes, each of whom must be within their melee reach and adjacent to each other. Roll damage only once and apply it to each creature hit. A Swipe counts as two attacks for the cyclops’s multiple attack penalty.
#### necromancer | NPC Core
Necromancer
Creature 5
Medium Human Humanoid
**Perception** +10
**Languages** Common, Necril
**Skills** Arcana +11, Intimidation +8, Occultism +13
**Str** +2, **Dex** +3, **Con** +2, **Int** +4, **Wis** +2, **Cha** –1
**Items** hooded robe, light mace
**Stench of Decay** (aura, occult, olfactory) The necromancer emits a scent of putrid rot in a 5-foot emanation. A living creature that enters or begins its turn in the aura is sickened 1.
**AC** 20; **Fort** +11, **Ref** +12, **Will** +11
**HP** 65
**Speed** 25 feet
**Melee** [one-action] light mace +14 (agile, finesse, shove), **Damage** 1d4+8 bludgeoning
**Melee** [one-action] fist +14 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+8 bludgeoning
**Occult Innate Spells** DC 23; **Cantrips (3rd)** void warp
**Undead, Arise!** [one-action] (concentrate, manipulate, occult) The necromancer summons two Medium undead entities in different empty squares up to 30 feet away. These undead entities can take the form of zombies, skeletons, or ghosts, chosen by the necromancer. The entities block movement as though they were creatures and can be attacked. Each entity has 1 Hit Point and the same AC and saves as the necromancer. They can’t take actions of their own and deteriorate if the necromancer is reduced to 0 Hit Points. The necromancer can have up to four undead entities at any given time. If they call another, the oldest undead entity deteriorates.
**Undead, Attack!** [two-actions] (concentrate, occult) **Requirements** The necromancer has at least one undead entity active; **Effect** The necromancer commands all their undead entities to attack. Each entity can Stride up to 20 feet into an empty square and make a Strike. The Strike has a +15 attack modifier and deals 2d12 bludgeoning damage (or spirit damage if the entity is a spirit). The Strike has the magical trait, and no multiple attack penalty applies to it.
**Wave of Death** [two-actions] (concentrate, manipulate, occult, void) **Requirements** The necromancer isn’t drained and has at least one undead entity active; **Effect** The necromancer overloads their undead entities with void energy, causing all of them to explode. Each entity is destroyed, dealing 4d12 void damage to each creature in a 10-foot emanation with a DC 23 basic Fortitude save. A creature in more than one explosion is damaged only once. The necromancer becomes drained 1.
#### plague-doctor | NPC Core
Plague Doctor
Creature 5
Medium Human Humanoid
**Perception** +13
**Languages** Common
**Skills** Intimidation +9, Medicine +13, Plague Lore +13, Religion +13
**Str** +0, **Dex** +1, **Con** +4, **Int** +2, **Wis** +4, **Cha** +2
**Items** crossbow (10 bolts), healer’s toolkit, minor potion of healing (4), staff, studded leather
**AC** 20; **Fort** +13, **Ref** +8, **Will** +13; +2 circumstance to all saves vs. disease
**HP** 70
**Speed** 25 feet
**Melee** [one-action] staff +9 (two-hand d8), **Damage** 1d4 bludgeoning
**Melee** [one-action] fist +10 (agile, finesse, nonlethal, unarmed), **Damage** 1d4 bludgeoning
**Ranged** [one-action] crossbow +10 (range increment 120 feet, reload 1), **Damage** 1d8 piercing
**Divine Prepared Spells** DC 23; **3rd** cleanse affliction (×2), heal (×3); **2nd** clear mind (×2), peaceful rest; **1st** detect poison, cleanse cuisine (×2); **Cantrips (3rd)** guidance, light, message, sigil, stabilize
**Cleric Domain Spells** 1 Focus Point, DC 23; **3rd** healer’s blessing
**Healing Hands** When the plague doctor casts heal, they roll d10s instead of d8s.
**Improved Communal Healing** When the plague doctor casts heal targeting a single creature, the plague doctor also restores Hit Points equal to the spell’s level to themself or any other creature within range of the spell.
#### sniper | NPC Core
Sniper
Creature 5
Medium Human Humanoid
**Perception** +15
**Languages** Common
**Skills** Acrobatics +11, Athletics +11, Medicine +11, Stealth +15, Survival +11
**Str** +2, **Dex** +4, **Con** +1, **Int** +1, **Wis** +4, **Cha** +0
**Items** arquebus (20 cartridges), dagger, silencer (4)
**Silencer** A silencer is an uncommon item worth 1 sp. It has light Bulk and can be attached to a firearm in 1 minute; the sniper typically already has one attached before going into combat. The first time a shot is fired through it, the silencer is consumed and reduces the report to a quiet noise. A silencer doesn’t work on scatter firearms.
**AC** 21; **Fort** +10, **Ref** +15, **Will** +11
**HP** 65
**Speed** 25 feet
**Melee** [one-action] dagger +15 (agile, finesse, versatile S), **Damage** 1d4+8 piercing
**Melee** [one-action] fist +15 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+8 bludgeoning
**Ranged** [one-action] arquebus +15 (range increment 150 feet, concussive, fatal d12, kickback, reload 1), **Damage** 1d8+6 piercing
**Ranged** [one-action] dagger +15 (agile, thrown 10 feet, versatile S), **Damage** 1d4+8 piercing
**Concussive Shot** [two-actions] The sniper makes an arquebus Strike against a creature within the weapon’s first range increment. On a success, the creature must succeed at a DC 21 Fortitude save or be stunned 1 (stunned 2 on a critical failure).
**Full Bore** [two-actions] The sniper makes an arquebus Strike against two creatures that are adjacent to each other. The attack ignores any lesser cover one target provides the other. Roll damage once, and apply it to each creature the sniper hits. This counts as two attacks when determining the sniper’s multiple attack penalty.
**Sniper’s Edge** The sniper’s ranged Strikes deal 2d6 extra precision damage to off-guard creatures.
**Surprise Attack** All enemy creatures that have not yet acted in combat are off-guard to the sniper.
#### storm-hag | Monster Core 2
Storm Hag
Creature 5
Medium Air Electricity Hag Humanoid
**Perception** +12; darkvision, stormsight
**Languages** Aklo, Common, Jotun, Sussuran; voice of the storm
**Skills** Acrobatics +11, Deception +11, Intimidation +13, Occultism +13, Stealth +11, Weather Lore +13
**Str** +4, **Dex** +2, **Con** +4, **Int** +2, **Wis** +3, **Cha** +4
**Coven** A storm hag adds hydraulic torrent, lightning storm, and mariner’s curse to their coven’s spells.
**Stormsight** Wind, precipitation, and clouds don’t impair a storm hag’s vision; they ignore the concealed condition from storms, mist, precipitation, and the like.
**Voice of the Storm** A storm hag can send spoken messages or sounds on the wind to any spot that they’ve seen and the wind can reach within a 50-mile radius. They decide whether it’s clearly audible or barely heard above the wind. The message is delivered regardless of whether anyone is present to hear it. The hag can use this ability to Demoralize creatures that hear their message with dire threats or unnerving whispers of doom.
**AC** 21; **Fort** +15, **Ref** +9, **Will** +12
**HP** 90; **Immunities** electricity, wind mastery; **Weaknesses** cold iron 5
**Wind Mastery** A storm hag is unaffected by strong winds, natural or magical.
**Speed** 25 feet, fly 40 feet; storm passage
**Melee** [one-action] claw +15 (agile), **Damage** 1d4+4 slashing plus 1d12 electricity
**Ranged** [one-action] cutting gale +13 (air, range 60 feet), **Damage** 4d6 slashing
**Change Shape** [one-action] (concentrate, occult, polymorph) The storm hag can take on the appearance of any Medium humanoid woman. This doesn’t change their Speed or their attack and damage bonuses with their Strikes, but it might change the damage type their Strikes deal (typically to bludgeoning).
**Occult Innate Spells** DC 22; **3rd** gust of wind (at will), lightning bolt, summon elemental (air or water only), wall of wind
**Storm Passage** The storm hag ignores difficult terrain caused by wind, rain, and other stormy weather.
**Stormcalling** (downtime) A storm hag can perform a special control weather ritual, which requires no secondary casters, to change the weather within 5 miles of their location for 4d12 hours. The primary check is a DC 23 Occultism check, and they can’t get an outcome worse than a failure. The storm hag can create only hurricanes, thunderstorms, and tornadoes, but they can do so regardless of the current season. They can also quell natural weather events but almost never willingly do so.
#### watchmage | NPC Core
Watchmage
Creature 5
Medium Human Humanoid
**Perception** +15
**Languages** Common
**Skills** Arcana +13, Athletics +10, Intimidation +9, Legal Lore +13, Society +11
**Str** +1, **Dex** +4, **Con** +2, **Int** +4, **Wis** +1, **Cha** +0
**Items** leather armor, shortbow (20 arrows), spellbook (contains all prepared spells plus earthbind, revealing light, sleep, tailwind)
**Arcane Watch** The watchmage can either Investigate or Search while using the Detect Magic exploration activity.
**AC** 21; **Fort** +9, **Ref** +12, **Will** +14
**HP** 70
**Counter Escape** [reaction] (arcane) **Trigger** A creature Casts a Spell with the teleportation trait or as a reaction; **Effect** The watchmage expends a spell slot of the same rank or higher as the trigger creature’s spell and attempts to counteract the triggering spell (counteract modifier +11).
**Speed** 25 feet
**Melee** [one-action] fist +15 (agile, finesse, nonlethal, unarmed), **Damage** 1d6+5 bludgeoning
**Ranged** [one-action] shortbow +15 (deadly d10, magical, range increment 60 feet), **Damage** 1d6+4 piercing plus 1d6 force
**Arcane Prepared Spells** DC 20, attack +12; **3rd** haste, slow; **2nd** dispel magic, see the unseen; **1st** command, force barrage, sure strike; **Cantrips (3rd)** detect magic, frostbite, ignition, read aura, tangle vine
**Eldritch Arms** (concentrate) In a brief ritual that takes 10 minutes, the watchmage chooses a single weapon or unarmed attack through which they can focus their magic. Strikes the watchmage makes with that weapon are magical and deal 1d6 additional force damage.
**Spellbound Strike** [three-actions] **Requirements** The watchmage is wielding the weapon chosen with Eldritch Arms; **Effect** The watchmage Casts a Spell that takes 1 or 2 actions to cast, imbuing that spell into the weapon. The watchmage Strikes with the required weapon. This counts as two attacks for the watchmage’s multiple attack penalty. On a hit, the target is also affected by the spell, though the target gets any normal defenses allowed by the spell. If the spell is targeted, it targets the creature that was hit and no one else. If the spell is an area, the target must be in the area. A burst is centered on a corner of the target’s square if the target is Medium or smaller, or the corner of a square closest to the creature’s center if it’s Large or larger. A cone or line emits from a square of the watchmage’s choice adjacent to the target.
#### yeti | Monster Core
Yeti
Creature 5
Uncommon Large Humanoid
**Perception** +15; darkvision, scent (imprecise) 30 feet
**Languages** Aklo
**Skills** Athletics +14, Stealth +12 (+15 in snow), Survival +11
**Str** +5, **Dex** +2, **Con** +4, **Int** –1, **Wis** +4, **Cha** –1
**Snowblind** When Hiding, the yeti is concealed by any snowfall, even if it’s not thick enough to make other creatures concealed.
**AC** 21; **Fort** +15, **Ref** +11, **Will** +13; +4 status to all saves vs. fear and dreams
**HP** 115; **Immunities** cold; **Weaknesses** fire 10
**Nightmare Guardian** Yetis gain a +4 status bonus to saves against fear and against spells and abilities that affect dreams. A yeti who falls prey to a supernatural nightmare loses this ability and becomes permanently enraged, gaining a +1 status bonus to attack and damage rolls and a –1 status penalty to AC.
**Vanish** [reaction] **Trigger** The yeti is hidden or undetected while not in combat, and a creature would observe it; **Effect** The yeti Strides or Climbs up to half its Speed to a location where it can Hide, then Hides. If its new Stealth check result meets or exceeds the triggering creature’s Perception DC, the yeti remains hidden.
**Speed** 35 feet, climb 20 feet; arctic passage
**Melee** [one-action] claw +15, **Damage** 2d10+5 slashing
**Arctic Passage** The yeti ignores difficult terrain caused by ice or snow.
**Grisly Arrival** [free-action] (emotion, fear, mental) **Trigger** The yeti hits a creature in the first round of combat and the yeti was hidden from that creature at the start of combat; **Effect** Each enemy within 30 feet that witnesses the attack (including the target of the attack) must attempt a DC 23 Will save. On a failure, the creature is frightened 2; on a critical failure, it’s frightened 4.
**Rend** [one-action] claw
#### big-boss-goblin | NPC Core
Big Boss Goblin
Creature 6
Small Goblin Humanoid
**Perception** +16; darkvision
**Languages** Common, Goblin
**Skills** Athletics +15, Diplomacy +13, Intimidation +15, Stealth +11
**Str** +3, **Dex** +1, **Con** +3, **Int** +1, **Wis** +1, **Cha** +3
**Items** battered crown (or other symbol of authority), hide armor, +1 horsechopper, shortbow (20 arrows)
**AC** 22; **Fort** +17, **Ref** +11, **Will** +14
**HP** 100
**Reactive Strike** [reaction]
**Not Me!** [reaction] (manipulate) **Trigger** The big boss goblin is targeted with an attack, and a goblin is adjacent to them; **Effect** The big boss goblin yanks the goblin in front of the attack to face the consequences in their stead. The big boss goblin gains a +2 circumstance bonus to their AC against the triggering attack. If it hits, the big boss goblin takes half damage, and the other goblin takes the remaining half.
**Speed** 25 feet
**Melee** [one-action] horsechopper +17 (magical, reach 10 feet, trip, versatile P), **Damage** 1d8+5 slashing
**Melee** [one-action] jaws +15 (finesse, unarmed), **Damage** 1d6+5 piercing
**Ranged** [one-action] shortbow +14 (deadly d10, range increment 60 feet, reload 0), **Damage** 1d6+2 piercing
**No Fight Fair** A big boss goblin fights dirty, slashing at a foe’s hamstrings. Whenever the big boss goblin hits an off-guard foe, the creature takes a –5-foot status penalty to its speed (–10-foot on a critical hit) until the creature regains any amount of Hit Points. As with all penalties to Speed, this can’t reduce a creature’s Speed below 5 feet.
**Stab it! Stab it! Stab it!** [one-action] The big boss goblin picks a target they can see within 30 feet and orders any allied goblins to attack. A single goblin with a lower level than the big boss goblin that is adjacent to the target can immediately use their reaction to Strike the target. In addition, until the start of the big boss goblin’s next turn, their attacks against that target deal 1 additional damage dice as the big boss goblin leads them.
#### captain-of-the-guard | NPC Core
Captain of The Guard
Creature 6
Medium Human Humanoid
**Perception** +15
**Languages** Common
**Skills** Athletics +15, Diplomacy +11, Intimidation +13, Legal Lore +12, Society +10, Warfare Lore +8
**Str** +5, **Dex** +0, **Con** +2, **Int** +0, **Wis** +3, **Cha** +3
**Items** crossbow (20 bolts), dagger, full plate, +1 longsword, steel shield (Hardness 5, HP 20, BT 10)
**AC** 24 (26 with shield raised); **Fort** +14, **Ref** +12, **Will** +15
**HP** 95
**Aura of Command** (aura, emotion, mental) 30 feet. The captain of the guard bolsters lower-level guards under their command, granting them a +1 status bonus to their attack rolls and a +2 status bonus to their Will saves.
**Bravery** As watch officer.
**Shield Warden** When the captain has their shield raised, they can Shield Block when an attack is made against an adjacent ally. If they do, the shield prevents that ally from taking damage instead of the captain.
**Reactive Strike** [reaction]
**Shield Block** [reaction]
**Speed** 20 feet
**Melee** [one-action] longsword +18 (magical, versatile P), **Damage** 1d8+11 slashing
**Melee** [one-action] fist +17 (agile, nonlethal, unarmed), **Damage** 1d4+11 bludgeoning
**Ranged** [one-action] crossbow +12 (range increment 120 feet, reload 1), **Damage** 1d8+6 piercing
**Shielded Advance** [one-action] **Requirements** The captain of the guard has their shield raised; **Effect** The captain of the guard presses forward, using their shield to push back foes. The captain Strides and Shoves, in either order. The multiple attack penalty doesn’t apply to this Shove, though the Shove does count toward the captain’s multiple attack penalty.
#### bear-cave | Monster Core
Cave Bear
Creature 6
Large Animal
**Perception** +13; low-light vision, scent (imprecise) 30 feet
**Skills** Athletics +16, Survival +11
**Str** +6, **Dex** +1, **Con** +6, **Int** –4, **Wis** +1, **Cha** –1
**AC** 24; **Fort** +16, **Ref** +11, **Will** +13
**HP** 95
**Speed** 35 feet
**Melee** [one-action] jaws +16, **Damage** 2d10+6 piercing
**Melee** [one-action] claw +16 (agile), **Damage** 2d8+6 slashing plus Grab
**Mauler** The bear gains a +4 circumstance bonus to damage rolls against creatures it has grabbed.
**Rush** [two-actions] The cave bear Strides and makes a Strike at the end of that movement. During the Stride, it gains a +10-foot circumstance bonus to its Speed.
#### cave-giant | Monster Core 2
Cave Giant
Creature 6
Large Giant Humanoid
**Perception** +15; darkvision
**Languages** Common, Jotun
**Skills** Athletics +18, Intimidation +14
**Str** +6, **Dex** +3, **Con** +5, **Int** –2, **Wis** +3, **Cha** +2
**Items** +1 greataxe, hide armor
**AC** 23; **Fort** +17, **Ref** +13, **Will** +11
**HP** 110
**Speed** 35 feet
**Melee** [one-action] greataxe +18 (magical, reach 10 feet, sweep), **Damage** 1d12+9 slashing
**Melee** [one-action] fist +18 (agile, reach 10 feet, unarmed), **Damage** 1d8+9 bludgeoning
**Ranged** [one-action] rock +16 (brutal, range increment 120 feet), **Damage** 2d6+10 bludgeoning
**Forceful Fracture** [two-actions] **Requirements** The cave giant is within reach of any kind of stone; **Effect** The cave giant pounds their fist into the nearby stone, fracturing it into chunks to hurl at other creatures. The giant then makes two ranged rock Strikes, each targeting a separate creature. Both attacks count toward their multiple attack penalty, but the penalty doesn’t increase until after they’ve made both attacks.
**Smear** [two-actions] (attack) **Requirements** The cave giant is within reach of a creature that is adjacent to a wall or other solid vertical surface; **Effect** The cave giant snags the creature and smashes it against the wall. The giant attempts an Athletics check against the target’s Reflex DC. On a success, the cave giant Grabs the creature and smears it along the nearby wall, dealing 2d8+8 bludgeoning damage. On a critical success, the damage is doubled.
#### graveknight-captain | Monster Core 2
Graveknight Captain
Creature 6
Uncommon Medium Undead Unholy
**Perception** +14; darkvision
**Languages** Common, Necril
**Skills** Athletics +16, Intimidation +15, Survival +12, Warfare Lore +13
**Str** +5, **Dex** +3, **Con** +4, **Int** +1, **Wis** +2, **Cha** +3
**Items** +1 full plate, graveknight’s shield (Hardness 8, HP 64, BT 32), warhammer
**AC** 24 (26 with shield raised); **Fort** +16, **Ref** +14, **Will** +13
**HP** 90, rejuvenation, void healing; **Immunities** acid, bleed, death, disease, paralyzed, poison, unconscious
**Graveknight’s Shield** (arcane) The graveknight’s curse extends to their shield, or the graveknight’s armor uses a portion of itself to produce a shield. The graveknight has a shield that uses the statistics of a sturdy shield of a level no higher than the graveknight’s level – 1. The shield is quasi-independent of the graveknight and automatically protects the graveknight from harm. When the shield is raised, it automatically uses Shield Block to reduce the damage of the first attack against the graveknight each round without the graveknight needing to spend their reaction to do so. The shield automatically rejuvenates with the rest of the graveknight and must be destroyed in the same manner as the graveknight’s armor.
**Reactive Strike** [reaction]
**Speed** 25 feet
**Melee** [one-action] warhammer +16 (acid, magical, shove), **Damage** 2d8+7 bludgeoning plus 1d6 acid
**Melee** [one-action] fist +16 (acid, agile, magical), **Damage** 2d4+7 bludgeoning plus 1d6 acid
**Devastating Blast** [two-actions] (acid, arcane) The graveknight unleashes a 30-foot cone of energy. Creatures in the area take 4d12 acid area damage with a basic DC 24 Reflex save. The graveknight can use this ability once every 1d4 rounds.
**Graveknight’s Curse** (arcane, curse) Wearing graveknight armor is very risky, for the graveknight’s essence inevitably kills the host, transforming their flesh into the graveknight’s new body. Removing the curse allows a character to remove the armor, but if they ever wear the armor again, the curse returns. If the wearer dies from another cause while wearing the armor, or if the graveknight’s rejuvenation completes before the wearer dies from the curse, the wearer immediately progresses to stage 3.
This curse affects anyone who wears a graveknight’s armor for at least 1 hour; **Saving Throw** DC 24 Will save; **Onset** 1 hour; **Stage 1** doomed 1 and can’t remove armor (1 day); **Stage 2** doomed 2, –10-foot status penalty to Speeds, and can’t remove armor (1 day); **Stage 3** dies and transforms into the armor’s graveknight.
**Ruinous Weapons** Any weapon or unarmed attack the graveknight uses gains the effects of a +1 striking weapon and a caustic weapon rune.
#### great-cat-smilodon | Monster Core
Smilodon
Creature 6
Large Animal
**Perception** +14; low-light vision, scent (imprecise) 60 feet
**Skills** Acrobatics +12, Athletics +16, Stealth +12
**Str** +6, **Dex** +2, **Con** +3, **Int** –4, **Wis** +2, **Cha** +0
**AC** 23; **Fort** +15, **Ref** +12, **Will** +10
**HP** 110
**Speed** 30 feet
**Melee** [one-action] fangs +16, **Damage** 2d10+6 piercing plus Grab
**Melee** [one-action] claw +16 (agile), **Damage** 2d8+6 slashing plus Grab
**Pierce Armor** [one-action] The smilodon makes a fangs Strike against a creature that’s grabbed or restrained. If the attack hits, the creature is knocked prone; if the creature is wearing armor with Hardness 10 or lower, the armor is broken. If this Strike breaks a creature’s armor or damages a creature who is unarmored or wearing broken armor, the creature also takes 2d6 persistent bleed damage. This Strike doesn’t further damage armor that’s already broken.
**Pounce** [one-action] The smilodon Strides and makes a Strike at the end of that movement. If the smilodon began this action hidden, it remains hidden until after this ability’s Strike.
**Sneak Attack** The smilodon deals 1d6 extra precision damage to off-guard creatures.
#### spy | NPC Core
Spy
Creature 6
Medium Human Humanoid
**Perception** +14
**Languages** Common
**Skills** Acrobatics +14, Deception +16, Diplomacy +14, Intimidation +14, Local Court Lore +16, Society +14, Stealth +16, Thievery +14
**Str** +0, **Dex** +4, **Con** +0, **Int** +2, **Wis** +2, **Cha** +4
**Items** dagger (4), disguise kit, fine clothes, leather armor, +1 rapier, thieves’ toolkit
**Noble’s Ally** The spy has positioned themself to seem a trusted ally, gaining a +2 circumstance bonus to Gather Information or to Make an Impression among the nobles of that court.
**AC** 23; **Fort** +12, **Ref** +16, **Will** +14
**HP** 90
**Speed** 25 feet
**Melee** [one-action] rapier +17 (deadly d8, disarm, finesse, magical), **Damage** 1d6+7 piercing
**Melee** [one-action] dagger +16 (agile, finesse, versatile S), **Damage** 1d4+7 piercing
**Melee** [one-action] fist +16 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+7 bludgeoning
**Ranged** [one-action] dagger +16 (agile, thrown 10 feet, versatile S), **Damage** 1d4+7 piercing
**Hidden Blade** [one-action] **Frequency** once per round; **Effect** The spy draws a weapon and then Strikes with it. The target of the Strike is off-guard against the attack.
**Sneak Attack** The spy deals an extra 2d6 precision damage to off-guard creatures.
#### will-o-wisp | Monster Core
Will-o’-Wisp
Creature 6
Small Aberration Air
**Perception** +16; darkvision
**Languages** Aklo, Common
**Skills** Acrobatics +18, Deception +12, Intimidation +12, Stealth +16
**Str** –5, **Dex** +6, **Con** +0, **Int** +2, **Wis** +4, **Cha** +2
**AC** 27; **Fort** +10, **Ref** +16, **Will** +14
**HP** 50; **Immunities** magic
**Glow** (aura, light) 20 feet. A will-o’-wisp is itself naturally invisible, but glows with a colored light, casting bright light in the aura and making it visible.
**Magic Immunity** A will-o’-wisp is immune to all spells except force barrage, quandary, and revealing light.
**Speed** fly 50 feet
**Melee** [one-action] shock +17 (electricity, magical), **Damage** 2d8+4 electricity
**Feed on Fear** [one-action] (concentrate) **Frequency** once per round; **Requirements** An enemy within 15 feet is under a fear effect or dying; **Effect** The will-o’-wisp feeds on the creature’s terror. It regains 2d4 Hit Points, and if it has Gone Dark, its glow reignites.
**Go Dark** [one-action] (concentrate) The will-o’-wisp extinguishes its glow, becoming invisible. It can end this effect with another use of this action. If it uses its shock attack while invisible, the arc of electricity lets any observer determine its location, making the will-o’-wisp only hidden to all observers until it moves.
#### wraith | Monster Core
Wraith
Creature 6
Medium Incorporeal Undead Unholy Wraith
**Perception** +14; darkvision, lifesense 60 feet
**Languages** Common, Necril
**Skills** Acrobatics +12, Diplomacy +13, Intimidation +15, Stealth +16
**Str** –5, **Dex** +4, **Con** +0, **Int** +2, **Wis** +2, **Cha** +5
**AC** 24; **Fort** +8, **Ref** +14, **Will** +14
**HP** 80, void healing; **Immunities** bleed, death effects, disease, paralyzed, poison, precision, unconscious; **Resistances** all damage 5 (except force, ghost touch, spirit, or vitality; double resistance vs. non-magical)
**Sunlight Powerlessness** While in sunlight, a wraith is blinded and slowed 2.
**Speed** fly 40 feet
**Melee** [one-action] wraith touch +17 (agile, divine, finesse, void), **Damage** 3d8 void
**Grip of Fear** [two-actions] (emotion, fear, mental, nonlethal) The wraith reaches into an adjacent creature’s chest, gripping their heart. The target takes 6d6 mental damage with a DC 24 basic Will save. On a critical failure, the creature is also paralyzed until the start of the wraith’s next turn.
**Robes of Welcome** [one-action] (divine, void) **Frequency** once per round; **Effect** The wraith wraps its robes around an adjacent living creature, exposing it to void’s embrace. If any creature is cursed by the wraith’s void’s embrace, the wraith can’t impose void’s embrace on another creature.
**Void’s Embrace** (curse, death, divine, void) If the victim succeeds at a saving throw against this curse while in sunlight, the curse ends. While you have this curse, you bypass the resistance of the wraith that cursed you; **Saving Throw** DC 24 Will; **Stage 1** the victim is dazzled in any light (1 hour); **Stage 2** the victim gains lifesense 30 feet but is blinded in any light (1 hour); **Stage 3** as stage 2, but the creature also has void healing (1 hour); **Stage 4** the victim becomes unconscious and can’t awaken (1 day); **Stage 5** the creature dies and becomes a wraith, its body crumbling to ash
#### zombie-hulk | Monster Core
Zombie Hulk
Creature 6
Huge Mindless Undead Unholy Zombie
**Perception** +8; darkvision
**Skills** Athletics +18
**Str** +7, **Dex** –1, **Con** +4, **Int** –5, **Wis** +0, **Cha** –2
**Slow** As zombie shambler.
**AC** 21; **Fort** +16, **Ref** +9, **Will** +12
**HP** 160, void healing; **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Weaknesses** slashing 10, vitality 10
**Speed** 25 feet
**Melee** [one-action] hunk of meat +17 (reach 15 feet), **Damage** 2d10+9 bludgeoning
**Ranged** [one-action] corpse +17 (brutal, range increment 30 feet), **Damage** 2d6+9 bludgeoning
**Corpse Throwing** A zombie hulk can throw Medium or smaller corpses at foes. They can also throw Medium or smaller zombies for this purpose, who take just as much damage as the target they hit. A zombie that survives being thrown falls prone.
**Wide Swing** [one-action] The zombie hulk makes two hunk of meat Strikes against different targets within its reach.
#### allosaurus | Monster Core 2
Allosaurus
Creature 7
Huge Animal Dinosaur
**Perception** +15; low-light vision, scent (imprecise) 60 feet
**Skills** Acrobatics +12, Athletics +17
**Str** +6, **Dex** +3, **Con** +4, **Int** +0, **Wis** +2, **Cha** +1
**AC** 24; **Fort** +18, **Ref** +15, **Will** +12
**HP** 120
**Serrated Teeth** [reaction] **Trigger** A creature grabbed or restrained by the allosaurus’s jaws succeeds at an Escape check; **Effect** As the enemy wriggles away, the allosaurus clamps down with its jagged teeth, dealing 2d6 slashing damage.
**Speed** 40 feet
**Melee** [one-action] jaws +18 (reach 10 feet), **Damage** 2d10+9 piercing plus Grab
**Melee** [one-action] claws +18 (agile), **Damage** 2d8+9 slashing
**Melee** [one-action] tail +16 (reach 15 feet), **Damage** 2d6+9 bludgeoning plus Knockdown
**Unexpected Ambush** [two-actions] **Requirements** The allosaurus is hidden or undetected to at least one creature within 40 feet; **Effect** The allosaurus dashes forward, knocking its unsuspecting prey to the ground. The allosaurus Strides up to its Speed toward the required creature to an unoccupied space within reach of its tail Strike. The allosaurus makes a tail Strike against the enemy. If the Strike hits, the allosaurus automatically succeeds at a free action to Knockdown the target.
**Swallow Whole** [one-action] Large, 2d6+3 bludgeoning, Rupture 15
#### cult-leader | NPC Core
Cult Leader
Creature 7
Medium Human Humanoid
**Perception** +14
**Languages** Common
**Skills** Arcana +13, Cult Lore (applies to the leader’s own cult) +19, Deception +16, Diplomacy +14, Intimidation +16, Occultism +17, Society +13
**Str** +0, **Dex** +4, **Con** +1, **Int** +4, **Wis** +3, **Cha** +5
**Items** ceremonial robes, indecipherable book of sigils (spellbook), +1 shortsword
**AC** 23; **Fort** +12, **Ref** +15, **Will** +18
**HP** 95
**Protect the Master!** [reaction] (auditory, concentrate, emotion, linguistic, mental, move) **Trigger** The cult leader is targeted with an attack, and a lower-ranking cultist is adjacent to them; **Effect** The cult leader orders their cultist to leap in front of the attack. The cultist and cult leader swap places, and the cultist becomes the target of the attack. If the cultist has Fanatical Frenzy or a similar ability, they can activate it as a reaction if they take damage from the triggering attack.
**Speed** 25 feet
**Melee** [one-action] shortsword +16 (agile, finesse, magical, versatile S), **Damage** 1d6+6 piercing plus 2d8 void
**Melee** [one-action] fist +15 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+6 bludgeoning
**Occult Spontaneous Spells** DC 26, attack +18; **4th** (3 slots) honeyed words, outcast’s curse, suggestion; **3rd** (4 slots) enthrall, grim tendrils, haste, mind reading; **2nd** (4 slots) augury, calm, laughing fit, stupefy; **1st** (4 slots) bless, illusory disguise, lock, phantasmal minion; **Cantrips (4th)** daze, detect magic, guidance, shield, void warp
**Gather Converts** [three-actions] (auditory, concentrate, emotion, linguistic, mental) With a short emotional phrase, the cult leader tries to sway the public to do their bidding. The cult leader tries to convince up to four bystanders in a crowd to cause a commotion, turn against a person or group, leave the area, protect the cult leader, or calm down. The cult leader attempts a single Deception check against the highest Perception DC among the targets.
**Critical Success** The targets believe the lie and act as directed for 1 minute. Additionally, one bystander remains by the cult leader’s side, influenced enough to join the cult. All other targets become wise to the cult leader after 1 minute, at which point their attitude toward the leader worsens by one step.
**Success** As a critical success, but no bystander joins the cult permanently.
**Critical Failure** The crowd is unmoved and unamused, and their attitude toward the cult leader worsens by one step.
#### gang-leader | NPC Core
Gang Leader
Creature 7
Medium Human Humanoid
**Perception** +14
**Languages** Common
**Skills** Acrobatics +15, Athletics +17, Deception +15, Intimidation +17, Society +11, Stealth +17, Thievery +15, Underworld Lore +15
**Str** +4, **Dex** +4, **Con** +2, **Int** +2, **Wis** –1, **Cha** +4
**Items** moderate glue bomb, lesser healing potion, +1 shortsword, sling (10 bullets), studded leather
**AC** 24; **Fort** +13, **Ref** +17, **Will** +12
**HP** 110
**Deny Advantage** The gang leader isn’t off-guard to creatures of 7th level or lower that are hidden, undetected, flanking, or using surprise attack.
**Evasive Reflexes** When the gang leader rolls a success on a Reflex save, they get a critical success instead.
**Nimble Dodge** [reaction] **Trigger** The gang leader is targeted with an attack by an attacker they can see; **Effect** The gang leader gains a +2 circumstance bonus to AC against the triggering attack.
**Speed** 30 feet
**Melee** [one-action] fist +17 (agile, nonlethal, unarmed), **Damage** 1d4+10 bludgeoning
**Melee** [one-action] shortsword +18 (agile, magical, versatile S), **Damage** 1d6+10 piercing
**Ranged** [one-action] sling +17 (propulsive, range increment 50 feet, reload 1), **Damage** 1d6+8 bludgeoning
**Brutal Rally** [reaction] (auditory, emotion, linguistic, mental) **Trigger** The gang leader rolls a critical hit against a creature; **Effect** All allies that can see the gang leader gain a +1 circumstance bonus to attack rolls until the start of the gang leader’s next turn.
**Gang Up** Any enemy is off-guard against the gang leader’s melee attacks due to flanking as long as the enemy is within melee reach of both the gang leader and one of the gang leader’s allies.
**Quick Draw** [one-action] The gang leader Interacts to draw a weapon, then Strikes with that weapon.
**Sneak Attack** The gang leader deals an extra 2d6 precision damage to off-guard creatures.
**Surprise Attacker** On the first round of combat, creatures that haven’t acted are off-guard to the gang leader.
#### animated-statue-giant | Monster Core
Giant Animated Statue
Creature 7
Huge Construct Mindless
**Perception** +13; darkvision
**Skills** Athletics +17
**Str** +6, **Dex** –1, **Con** +6, **Int** –5, **Wis** +0, **Cha** –5
**AC** 26 (22 when broken); construct armor; **Fort** +17, **Ref** +10, **Will** +9
**HP** 100; Hardness 10; **Immunities** bleed, death effects, disease, doomed, drained, fatigued, healing, mental, nonlethal attacks, paralyzed, poison, sickened, spirit, unconscious, vitality, void
**Construct Armor** As animated broom, but reduced to AC 22 when broken.
**Speed** 30 feet
**Melee** [one-action] stone fist +19 (magical), **Damage** 2d12+6 bludgeoning plus Grab
**Ranged** [one-action] flaming coal +12 (fire, magical, range increment 80 feet), **Damage** 2d6+6 bludgeoning and 2d8 fire
**Brazier** The statue carries a wide brazier full of hot coals. To make flaming coal Strikes or use Burn Alive, the statue must have the brazier held in one hand or otherwise within reach. Instead of targeting the statue with an attack, a creature can target the brazier directly. The brazier has the same AC and saves as the statue. Dealing 15 cold damage to the brazier or dousing it with at least 2 gallons of water extinguishes the coals. This prevents the statue from using Burn Alive and causes its ranged attacks to no longer deal fire damage.
**Burn Alive** [one-action] (fire) The statue grinds a creature it has grabbed or restrained into the red-hot coals of its brazier. The target takes 3d8 fire damage and 1d8 persistent fire damage.
#### knight | NPC Core
Knight
Creature 7
Medium Human Humanoid
**Perception** +13
**Languages** Common
**Skills** Athletics +17, Diplomacy +12, Intimidation +16, Society +13, Warfare Lore +15
**Str** +4, **Dex** +3, **Con** +3, **Int** +0, **Wis** +2, **Cha** +1
**Items** +1 bastard sword, full plate with livery, spear (3), steel shield (Hardness 0)
**AC** 25 (27 with shield raised); **Fort** +14, **Ref** +14, **Will** +13
**HP** 110
**Knight’s Courage** Any time the knight gains the frightened condition, they reduce its value by 1.
**Reactive Strike** [reaction]
**Shield Block** [reaction] The knight can Shield Block for an adjacent ally, preventing that ally from taking damage instead of themself.
**Speed** 25 feet
**Melee** [one-action] bastard sword +18 (magical, two-hand d12), **Damage** 1d8+10 slashing
**Melee** [one-action] spear +17, **Damage** 1d6+10 piercing
**Melee** [one-action] gauntlet +17 (agile, free-hand), **Damage** 1d4+10 bludgeoning
**Ranged** [one-action] spear +17 (thrown 20 feet), **Damage** 1d6+10 piercing
**Intimidating Strike** [two-actions] (emotion, fear, fighter, mental) The knight makes a melee Strike. If it hits and deals damage, the target is frightened 1, or frightened 2 on a critical hit.
**Rearming Advance** [one-action] The knight Strides or Steps. During this movement, they can Interact to swap from wielding their bastard sword in two hands to wielding it in one hand and wielding their shield in the other, or vice versa. This Interact action doesn’t trigger reactions that can be triggered by manipulate actions.
**Warding Shift** [one-action] **Requirements** The knight is adjacent to a willing ally; **Effect** The knight moves an adjacent willing ally 5 feet in any direction and can Step into the space the ally vacated.
#### succubus-lust-demon | Monster Core
Succubus
Creature 7
Uncommon Medium Demon Fiend Unholy
**Perception** +15; darkvision
**Languages** Chthonian, Common, Draconic, Empyrean, three additional mortal languages; telepathy 100 feet, truespeech
**Skills** Acrobatics +14, Deception +18, Diplomacy +20, Intimidation +16, Religion +13, Society +15, Stealth +14
**Str** +2, **Dex** +3, **Con** +4, **Int** +4, **Wis** +2, **Cha** +7
**AC** 23; **Fort** +15, **Ref** +14, **Will** +17; +1 status to all saves vs. magic
**HP** 100; **Weaknesses** cold iron 5, holy 5
**Seductive Presence** (aura, emotion, mental) 10 feet. Any creature in the aura that could be sexually attracted to a succubus takes a –2 circumstance penalty to checks and DCs to oppose the succubus’s mental spells, Deception, and Diplomacy.
**Rejection Vulnerability** As succubi are beings of pure lust, creatures that reject their lust can metaphysically harm them. When a succubus fails a Diplomacy check to Embrace or Request, or when a creature succeeds at its save against a succubus’s mental spell or ability, the succubus takes 2d6 mental damage. For 1 hour after causing mental damage to a succubus in this way, a creature can deal 2d6 mental damage to the succubus with a successful Demoralize action incorporating its rejection.
**Speed** 25 feet, fly 35 feet
**Melee** [one-action] claw +16 (agile, finesse, magical, unholy), **Damage** 2d8+8 slashing
**Divine Innate Spells** DC 26; **6th** dominate; **5th** translocate; **4th** translocate (at will), suggestion (at will); **3rd** mind reading (at will); **1st** charm (at will); **Constant (5th)** truespeech
**Rituals** DC 26; demonic pact
**Change Shape** [one-action] (concentrate, divine, polymorph) The succubus can take on the appearance of any Small or Medium humanoid. This doesn’t change their Speed or their attack and damage modifiers with their Strikes, but it might change the damage type their Strikes deal (typically to bludgeoning).
**Embrace** [one-action] The succubus attempts to Grapple a creature using their Diplomacy bonus instead of Athletics. If the creature is willing, the succubus automatically succeeds.
**Passionate Kiss** [one-action] (divine, emotion, mental, unholy, void) **Frequency** once per round; **Effect** The succubus engages a creature they have grabbed or restrained in an embrace or other act of passion to drain its vital essence. The kiss makes the creature drained 1 or increases its drained value by 1, to a maximum of 4. The creature takes 3d6 void damage and the succubus regains Hit Points equal to the damage dealt. The target must succeed at a DC 26 Will save or be affected by a suggestion to submit to more actions of passion rather than trying to Escape.
**Profane Gift** [three-actions] (divine, mental, unholy) **Frequency** once per day; **Effect** The succubus gives a willing humanoid a profane gift. That creature gains a +1 status bonus to attack rolls, skill checks, and saving throws. As long as the gift persists, the succubus can communicate telepathically with the target at any distance, see through the creature’s senses, and target the creature with suggestion through the telepathic link. In addition, the creature uses an outcome one degree of success worse than it rolls on saving throws against the succubus’s suggestion spells.
A humanoid can’t have more than one profane gift at a time, and a succubus can’t grant more than one profane gift at a time. Removing the gift requires an atone ritual. The succubus can remove the gift as a free action to give the recipient a curse, making them stupefied 3 with an unlimited duration.
A summoned succubus can’t grant a profane gift.
#### winter-hag | Monster Core 2
Winter Hag
Creature 7
Medium Cold Hag Humanoid
**Perception** +16; darkvision, see the unseen, snow vision
**Languages** Aklo, Common, Fey, Jotun
**Skills** Athletics +13, Deception +17, Diplomacy +15, Occultism +15, Survival +14
**Str** +4, **Dex** +2, **Con** +3, **Int** +4, **Wis** +3, **Cha** +6
**Items** +1 staff
**Coven** A winter hag adds howling blizzard, rewrite memory, and wall of ice to their coven’s spells.
**Snow Vision** Snow doesn’t impair a winter hag’s vision; they ignore concealment from snowfall.
**AC** 24; **Fort** +14, **Ref** +13, **Will** +16
**HP** 145; **Immunities** cold, emotion; **Weaknesses** cold iron 5, fire 5, thaw the heart
**Thaw the Heart** If the hag observes a creature succeed at a Performance check with a result equal to or greater than 26, the hag becomes slowed 1 and loses their immunity to emotion effects for 1 hour.
**Speed** 25 feet; ice climb 25 feet
**Melee** [one-action] ice staff +17 (magical, two-hand d8), **Damage** 2d4+7 bludgeoning plus 1d6 cold
**Melee** [one-action] claw +16 (agile), **Damage** 2d6+7 slashing plus 1d6 cold
**Occult Innate Spells** DC 25, attack +17; **5th** howling blizzard; **4th** charm, fly, ice storm, rewrite memory; **3rd** enthrall, environmental endurance (at will), paralyze; **Cantrips (4th)** frostbite; **Constant (4th)** see the unseen
**Change Shape** [one-action] (concentrate, occult, polymorph) The winter hag can take on the appearance of any Medium humanoid woman. This doesn’t change their Speed or their attack and damage bonuses with their Strikes, but it might change the damage type their Strikes deal (typically to bludgeoning).
**Ice Climb** A winter hag can Climb at the listed Speed, but only on ice. They ignore difficult terrain from ice and snow, and they don’t risk falling when crossing ice.
**Kiss of Rime** [one-action] (cold, occult) **Frequency** once per hour; **Effect** A shard of magic ice embeds itself within the flesh of a creature within 30 feet. The creature must save against the curse of the frozen heart.
**Curse of the Frozen Heart** (curse) **Saving Throw** DC 25 Will; **Stage 1** 3d6 cold damage (1 day); **Stage 2** the target has resistance 5 to cold (1 day); **Stage 3** the target has resistance 10 to cold and treats no one as an ally (1 day); **Stage 4** the target is immune to cold, treats no one as an ally, and is unfriendly to all creatures it wasn’t hostile to (1 day); **Stage 5** target becomes immune to cold and emotion effects, ceases to age, and is permanently dominated by the hag—if the hag is dead, the target remains at stage 4
#### young-whisper-dragon | Monster Core 2
Young Whisper Dragon
Creature 7
Large Dragon Occult
**Perception** +15 (+17 to Sense Motive); darkvision, scent (imprecise) 60 feet
**Languages** Common, Draconic, Empyrean, Fey; telepathy 100 feet
**Skills** Acrobatics +12, Athletics +14, Deception +13, Diplomacy +15, Intimidation +13, Occultism +15, Society +17, Stealth +14, Underworld Lore +17
**Str** +4, **Dex** +2, **Con** +3, **Int** +3, **Wis** +2, **Cha** +3
**Information Network** The dragon can attempt a Society check to Recall Knowledge in place of a check to Gather Information, recalling intelligence from prior informants.
**AC** 25; **Fort** +15, **Ref** +13, **Will** +18; +2 status to all saves vs. occult
**HP** 110; **Immunities** confused, paralyzed, sleep
**Diplomatic Solution** [free-action] (emotion, incapacitation, mental, occult) **Trigger** The dragon rolls initiative; **Effect** The dragon targets all enemies it can see within 60 feet with calm heightened to a rank equal to half the dragon’s level rounded up (DC 23 Will save). The dragon doesn’t need to Sustain this effect, but if the dragon takes any hostile action against those affected, it breaks the effect for all creatures.
**Distracting Whisper** [reaction] (mental, occult) **Trigger** The dragon is targeted with an attack; **Effect** A mysterious voice whispers something disconcerting in the triggering creature’s ear, inflicting a –2 circumstance penalty to the triggering attack.
**Speed** 40 feet, fly 140 feet
**Melee** [one-action] jaws +18 (magical, reach 10 feet), **Damage** 2d10+6 piercing
**Melee** [one-action] claw +18 (agile, magical), **Damage** 2d8+6 slashing
**Melee** [one-action] tail +16 (magical, reach 15 feet), **Damage** 2d8+6 bludgeoning
**Occult Innate Spells** DC 25; **4th** charm, clairvoyance (at will), suggestion; **3rd** clairaudience (at will); **2nd** embed message; **Cantrips (4th)** daze, message
**Cogitation Breath** [two-actions] (mental, occult) The dragon unleashes a befuddling miasma, dealing 6d6 mental damage in a 30-foot cone (DC 25 basic Will save). A creature that fails its save is stupefied 1 (stupefied 2 on a critical failure) for 1 minute. The dragon can’t use Cogitation Breath again for 1d4 rounds.
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Cogitation Breath whenever they score a critical hit with a Strike.
**Steal Knowledge** [one-action] (concentrate, mental, occult) The dragon plucks a fragment of knowledge from the mind of a creature within 60 feet, choosing a skill to affect. The creature must attempt a DC 23 Will save.
**Success** The creature is unaffected.
**Failure** For the next minute, the creature takes a –1 status penalty to checks using that skill, and the dragon gets a +1 status bonus to using that skill.
**Critical Failure** As failure, but the penalty is –2 and the bonus is +2.
#### assassin | NPC Core
Assassin
Creature 8
Medium Human Humanoid
**Perception** +16
**Languages** Common
**Skills** Acrobatics +17, Athletics +13, Deception +12, Diplomacy +10, Intimidation +10, Medicine +14, Society +12, Stealth +19, Thievery +15, Underworld Lore +14
**Str** +3, **Dex** +5, **Con** +2, **Int** +2, **Wis** +2, **Cha** +0
**Items** +1 striking composite shortbow (20 arrows), lesser darkvision elixir, giant centipede venom (4), invisibility potion, leather armor, lethargy poison (3), +1 rapier
**AC** 26; **Fort** +12, **Ref** +19, **Will** +14
**HP** 130
**Deny Advantage** As burglar, but 8th level.
**Nimble Dodge** [reaction] As burglar.
**Speed** 25 feet, swift sneak
**Melee** [one-action] rapier +20 (deadly d8, disarm, finesse, magical), **Damage** 1d6+9 piercing
**Melee** [one-action] fist +19 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+9 bludgeoning
**Ranged** [one-action] composite shortbow +20 (deadly 2d10, magical, propulsive, range increment 60 feet, reload 0), **Damage** 2d6+7 piercing
**Assassin’s Poison** [one-action] (manipulate) **Requirements** The assassin is wielding a piercing or slashing weapon and has a free hand; **Effect** The assassin applies a poison to the weapon. That poison’s DC is increased to 24 if it was lower.
**Quick Draw** [one-action] The assassin Interacts to draw a weapon, then Strikes with that weapon.
**Sneak Attack** The assassin deals an extra 2d6 precision damage to off-guard creatures.
**Surprise Attack** As burglar.
**Swift Sneak** The assassin can move their full Speed when Sneaking.
#### blood-hag | Monster Core 2
Blood Hag
Creature 8
Medium Hag Humanoid
**Perception** +17; bloodsense (imprecise) 90 feet, darkvision
**Languages** Aklo, Chthonian, Common, Diabolic, Jotun
**Skills** Acrobatics +15, Athletics +18, Deception +19, Diplomacy +17, Occultism +16, Stealth +17
**Str** +4, **Dex** +5, **Con** +2, **Int** +2, **Wis** +3, **Cha** +5
**Bloodsense** A blood hag can sense the presence of blood and creatures with blood. They can tell the difference between spilled blood and the blood within a living creature.
**Coven** A blood hag adds aerial form, fiery body, and nightmare to their coven’s spells.
**Borrowed Skin** A blood hag wears a covering of skin stolen from a humanoid creature they’ve killed, hiding their true form. They appear as the creature whose skin they’re wearing, including to spells that would detect that creature. Creatures can still potentially detect the deception as described in the Impersonate action. Spreading coarse salt inside the skin prevents the hag from putting it back on, forcing them to keep their fiery form until they kill another humanoid and spend 1 hour turning it into a new disguise.
**AC** 26; **Fort** +14, **Ref** +17, **Will** +17
**HP** 155; **Immunities** bleed; **Weaknesses** cold iron 10; **Resistances** fire 10
**Speed** 25 feet
**Melee** [one-action] jaws +18, **Damage** 2d12+7 piercing
**Melee** [one-action] claw +18 (agile), **Damage** 2d8+7 slashing plus Grab
**Ranged** [one-action] firebolt +19 (agile, fire, occult, range 60 feet), **Damage** 5d6 fire
**Occult Innate Spells** DC 26; **4th** charm, sleep (x3)
**Assume Fiery Form** [three-actions] (concentrate, fire, occult, polymorph) The blood hag removes their borrowed skin and transforms into a brilliant ball of fire. They become amorphous (allowing them to move through a gap at least 1 foot wide without Squeezing and move at full Speed while Squeezing), gain the fire trait and a fly Speed of 60 feet, become immune to fire, and emit light as a torch. They lose their melee Strikes and can’t Drain Blood, but they deal 4d6 fire damage with a DC 26 basic Reflex save to each creature that touches them, including a creature that hits them with an unarmed attack or a weapon attack from an adjacent space. If their skin is intact and they’re adjacent to it, they can Interact to return to their normal form inside the skin. The hag can choose to Assume Fiery Form as a single action, bursting through their skin in a blast of flames. Doing so destroys their borrowed skin and deals 9d6 fire damage to all creatures in a 20-foot emanation with a DC 26 basic Reflex save.
**Drain Blood** [one-action] (occult) **Requirements** A grabbed, paralyzed, restrained, unconscious, or willing creature is within the blood hag’s reach; **Effect** The hag sinks their fangs into the creature to drink its blood. This requires a successful Athletics check against the victim’s Fortitude DC if the victim is grabbed and is automatic for any of the other conditions. The victim becomes drained 1. The hag regains 15 Hit Points, gaining any excess HP as temporary Hit Points that last for 1 hour. Drinking blood from a creature that’s already drained doesn’t restore any Hit Points to the hag but increases the victim’s drained value by 1, killing the victim when it reaches drained 5.
A victim’s drained condition decreases by 1 per week. A blood transfusion, which requires a successful DC 20 Medicine check and sufficient blood or a blood donor, reduces the drained condition by 1 after 10 minutes.
#### chimera | Monster Core
Chimera
Creature 8
Uncommon Large Beast
**Perception** +16; darkvision, scent (imprecise) 30 feet
**Languages** Draconic
**Skills** Acrobatics +14, Athletics +18, Stealth +18
**Str** +6, **Dex** +2, **Con** +4, **Int** –3, **Wis** +2, **Cha** +0
**AC** 27; **Fort** +18, **Ref** +16, **Will** +14
**HP** 135
**Multiple Reactions** A chimera gains 2 extra reactions each round that it can use only to make Reactive Strikes. It must use a different head for each reaction, and it can’t use more than one on the same triggering action. If it loses one of its heads, it also loses one of these extra reactions.
**Three Headed** Any ability that would sever a chimera’s head (such as a critical hit with a vorpal weapon) severs one head at random. Losing a head doesn’t kill a chimera (as long as it has one head left), but it does prevent it from making Strikes with the lost head or using the head’s Dragon Breath.
**Reactive Strike** [reaction]
**Speed** 25 feet, fly 40 feet
**Melee** [one-action] dragon jaws +20, **Damage** 2d6+9 piercing plus 2d6 energy damage (see draconic bite)
**Melee** [one-action] lion jaws +20, **Damage** 2d10+9 piercing
**Melee** [one-action] goat horns +20, **Damage** 2d10+9 piercing
**Melee** [one-action] claw +20 (agile), **Damage** 2d6+9 slashing
**Draconic Bite** A chimera’s dragon head deals an extra 2d6 damage of a type matching the damage dealt by its Dragon Breath.
**Dragon Breath** [two-actions] The chimera breathes a cone or line that deals 9d6 damage to all creatures in the area (DC 26 basic save of a type indicated below). The chimera’s dragon head is linked to one of the traditions of magic, which determines the area of its Dragon Breath, the type of damage it deals, and the type of save to avoid it. This ability gains the related traits. The chimera can’t use Dragon Breath again for 1d4 rounds.
Arcane 60-foot line of force (Reflex)
Divine 60-foot line of spirit (Reflex); this ability can also have the holy or unholy trait
Occult 30-foot cone of mental (Will)
Primal 30-foot cone of acid, cold, electricity, fire, or sonic (Reflex); or poison (Fortitude)
**Three-Headed Strike** [two-actions] The chimera makes a Strike with its dragon jaws, lion jaws, and goat horns, each at a –2 penalty and targeting a different creature. These Strikes count as only one attack for the chimera’s multiple attack penalty, and the penalty doesn’t increase until after it has made all three attacks.
#### golem | Monster Core 2
Golem
Creature 8
Large Construct Earth Holy
**Perception** +16
**Skills** Athletics +20, Religion +18
**Languages** Common (can’t speak any language)
**Str** +6, **Dex** +2, **Con** +5, **Int** +1, **Wis** +4, **Cha** +0
**AC** 25; **Fort** +19, **Ref** +12, **Will** +16
**HP** 170; **Immunities** acid, bleed, death effects, disease, doomed, drained, fatigued, healing, nonlethal attacks, paralyzed, poison, sickened, sleep, spirit, unconscious, vitality, void
**Day of Rest** A golem needs 1 day of rest per week or it becomes uncontrollable. An uncontrollable golem is unable to cast spells, and it takes a –2 circumstance penalty to checks made using Wisdom, including Will saves. While uncontrollable, the golem loses its immunity to sleep. The golem is uncontrollable until it takes a day of rest.
**Faithful** A golem faithfully serves its creator as long as it’s not in an uncontrollable state (see above). While the golem is faithful, it follows the commands of its creator, even to its own detriment. While the golem remains faithful to its creator, the golem can’t be confused or controlled by any creature other than its creator.
**Hefty Helper** The golem can carry 13 Bulk before becoming encumbered and can carry a maximum Bulk of 18.
**Speed** 20 feet
**Melee** [one-action] fist +20 (reach 10 feet), **Damage** 2d10+8 bludgeoning plus consecrated fists
**Divine Innate Spells** DC 24, attack +16; **4th** dispel magic, divine wrath (x2); **3rd** calm (x2), holy light (at will); **2nd** heal (x4); **Cantrips (4th)** divine lance, stabilize
**Consecrated Fists** (divine) After the golem casts a holy spell, their Strikes deal an additional 1d8 spirit damage and gain the divine and holy traits. These benefits last until the end of the golem’s next turn.
**Rampage** [two-actions] **Requirements** The golem is uncontrollable; **Effect** The golem makes a melee Strike against every creature in its reach, whether that creature is an ally or not. The attacks count toward its multiple attack penalty normally, but the penalty does not increase until after all the Strikes are complete.
#### mage-killer | NPC Core
Mage Killer
Creature 8
Medium Human Humanoid
**Perception** +16
**Languages** Common
**Skills** Acrobatics +17, Arcana +13, Athletics +16 (+18 to disarm magic staves and wands), Stealth +18
**Str** +4, **Dex** +5, **Con** +2, **Int** +1, **Wis** +2, **Cha** +0
**Items** daggers (4), +1 striking rapier, studded leather armor
**AC** 25; **Fort** +16, **Ref** +17, **Will** +16
**HP** 145; **Resistances** cold 10
**Spell Dodge** [reaction] **Trigger** The mage killer is targeted by a spell; **Effect** The mage killer gains a +2 circumstance bonus to AC and saving throws against the triggering spell.
**Spell Interception** [reaction] **Trigger** A creature within 10 feet of the mage killer Casts a Spell; **Effect** The mage killer makes a melee Strike or thrown dagger Strike against the triggering creature. If it hits, the spell is disrupted.
**Speed** 25 feet
**Melee** [one-action] rapier +20 (deadly d8, disarm, finesse, magical), **Damage** 2d6+10 piercing plus magical static
**Melee** [one-action] dagger +19 (agile, finesse, thrown 10 feet, versatile S), **Damage** 1d4+10 piercing plus magical static
**Melee** [one-action] fist +19 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+10 bludgeoning plus magical static
**Ranged** [one-action] dagger +19 (agile, finesse, thrown 10 feet, versatile S), **Damage** 1d4+10 piercing plus magical static
**Magical Static** (arcane, mental) The mage killer’s Strikes deal an additional 1d8 mental damage to a creature that has Cast (or attempted to Cast) a Spell within the last round, and on a critical hit, the creature is stupefied 1 for 1 minute.
**Shift Energy Runes** [one-action] (arcane, concentrate) **Frequency** once per hour; **Effect** The mage killer alters the magical countermeasures in the runes on their armor. They change their resistance to the energy type of their choice (acid, cold, electricity, fire, force, sonic, vitality, or void).
**Sudden Charge** [two-actions] The mage killer Strides twice. If they end their movement within melee reach of at least one enemy, they can make a melee Strike against it.
#### two-headed-troll | Monster Core 2
Two-Headed Troll
Creature 8
Uncommon Large Giant Humanoid Troll Wood
**Perception** +16; darkvision
**Languages** Jotun
**Skills** Athletics +18, Intimidation +17
**Str** +6, **Dex** +1, **Con** +6, **Int** –2, **Wis** +4, **Cha** +3
**Easily Misled** The two-headed troll takes a –4 circumstance penalty to their Perception DC against Deception checks.
**Independent Brains** Each of a two-headed troll’s heads rolls their own initiative and has their own turn. Neither head can Delay. At the start of a head’s turn, that head gets 2 actions and 1 reaction. Each brain controls one arm, but both can move the legs. Any ability or item that would sever a two-headed troll’s head (such as a vorpal weapon) doesn’t cause the two-headed troll to die if they still have their other head, but does cause them to lose the turns, actions, and reactions of the severed head. Mental effects that target a single creature affect only one of the troll’s heads.
**Items** club
**AC** 24; **Fort** +19, **Ref** +15, **Will** +14
**HP** 190, regeneration 20 (deactivated by electricity or fire); **Weaknesses** electricity 10, fire 10
**Head Regrowth** A two-headed troll’s regeneration can regrow a severed head. After regaining Hit Points from regeneration, the two-headed troll attempts a DC 10 flat check. On a success, a missing head is fully restored. If a two-headed troll loses their last remaining head, they die immediately.
**Reactive Strike** [reaction]
**Speed** 30 feet
**Melee** [one-action] jaws +18 (reach 10 feet), **Damage** 2d12+8 piercing
**Melee** [one-action] claw +18 (agile, reach 10 feet), **Damage** 2d8+8 slashing
**Melee** [one-action] club +18 (reach 10 feet), **Damage** 2d6+8 bludgeoning
**Ranged** [one-action] club +13 (thrown 10 feet), **Damage** 2d6+8 bludgeoning
**Collaborative Chomp** [two-actions] The troll makes a claw Strike and Grabs a single target. If both are successful, the other head can use their reaction to make a jaws Strike against that creature.
#### young-coral-dragon | Monster Core 2
Young Coral Dragon
Creature 8
Large Amphibious Dragon Primal
**Perception** +16; darkvision, wavesense (imprecise) 60 feet
**Languages** Common, Draconic, Thalassic
**Skills** Acrobatics +14, Athletics +16 (+20 to Swim), Diplomacy +18, Intimidation +18, Nature +16, Society +14, Stealth +16 (+20 in coral reefs), Survival +16
**Str** +6, **Dex** +2, **Con** +4, **Int** +2, **Wis** +2, **Cha** +6
**AC** 26; **Fort** +18, **Ref** +14, **Will** +15; +2 status to all saves vs. primal
**HP** 135; **Immunities** dazzled, paralyzed, sleep
**Reef Bond** Every coral dragon is mystically bound to a single living coral reef. If the dragon moves more than 3 miles from their reef, they become sickened 1 and unable to recover, with the sickened value increasing by 1 every 6 hours unless they succeed at a DC 28 Fortitude save. After 24 hours, the dragon becomes drained 1; its drained value increases by 1 every 24 hours. If the dragon’s reef suffers significant damage, they immediately become aware of the location where the reef was harmed but not the source or nature of the damage. Should the reef ever be completely destroyed, the dragon is immediately slain.
**Biomineralize** [reaction] **Trigger** The dragon is critically hit by a melee weapon without reach or an unarmed attack that deals slashing or piercing damage; **Effect** A gout of blood spurts from the dragon’s wound and instantaneously calcifies into a jagged branch of sharpened coral. The coral branch impales the triggering creature, dealing 5d6 piercing damage (DC 26 basic Reflex save). The triggering creature also takes 1d4 persistent bleed damage on a critical failure. Regardless of the outcome, the coral then crumbles to dust.
**Speed** 30 feet, fly 40 feet, swim 80 feet
**Melee** [one-action] jaws +20 (magical, reach 10 feet), **Damage** 2d10+10 piercing plus Grab
**Melee** [one-action] claw +20 (agile, magical), **Damage** 2d6+10 slashing
**Melee** [one-action] tail +18 (magical, reach 15 feet), **Damage** 2d8+10 bludgeoning plus Knockdown
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Hydraulic Breath whenever they score a critical hit with a Strike.
**Hydraulic Breath** [two-actions] (primal, water) The dragon exhales a pressurized jet of water that deals 9d6 bludgeoning damage in an 80-foot line (DC 26 basic Reflex save). Creatures that critically fail their Reflex save against the Hydraulic Breath are pushed back 10 feet and knocked prone. The dragon can’t use Hydraulic Breath again for 1d4 rounds.
**Reef Meld** [three-actions] (extradimensional, primal) **Frequency** once per day; **Requirements** The coral dragon is in physical contact with their bound reef; **Effect** The dragon physically merges with the reef and vanishes, along with up to two willing creatures, into an extradimensional space where it can neither affect nor be affected by the outside world. The effect lasts indefinitely or until the dragon Dismisses it. Once merged, the dragon can spend 1 minute traveling to and emerging from any point on its reef up to 1 mile away.
#### deinosuchus | Monster Core
Deinosuchus
Creature 9
Huge Animal
**Perception** +17; low-light vision
**Skills** Athletics +20, Stealth +16 (+20 in water)
**Str** +7, **Dex** +3, **Con** +5, **Int** –5, **Wis** +2, **Cha** –4
**Deep Breath** A deinosuchus can hold its breath for about 2 hours.
**AC** 26; **Fort** +20, **Ref** +16, **Will** +15
**HP** 175
**Speed** 30 feet, swim 40 feet
**Melee** [one-action] jaws +22 (reach 15 feet), **Damage** 2d10+13 piercing plus Grab
**Melee** [one-action] tail +20 (agile, reach 15 feet), **Damage** 1d10+11 bludgeoning
**Aquatic Ambush** [one-action] 50 feet
**Swallow Whole** [one-action] (attack) Large, 2d8+7 bludgeoning, Rupture 18
#### desert-giant | Monster Core 2
Desert Giant
Creature 9
Large Giant Humanoid
**Perception** +19
**Languages** Common, Jotun
**Skills** Acrobatics +21, Desert Lore +18, Intimidation +15, Survival +19
**Str** +6, **Dex** +6, **Con** +5, **Int** +3, **Wis** +4, **Cha** +0
**Items** doubling rings, leather armor, scimitar, +1 striking scimitar
**AC** 27; **Fort** +18, **Ref** +21, **Will** +15
**HP** 185
**Speed** 40 feet
**Melee** [one-action] scimitar +21 (forceful, magical, reach 10 feet, sweep), **Damage** 2d6+12 slashing
**Ranged** [one-action] rock +19 (brutal, range increment 120 feet), **Damage** 2d8+12 bludgeoning
**Sand Spin** [one-action] **Requirements** The desert giant is standing in sandy terrain; **Effect** The desert giant spins around and stirs up loose sand in a 10-foot emanation. Until the beginning of the giant’s next turn, creatures in the area are concealed, and other creatures are concealed to them.
**Sandwalking** Desert giants have adapted to the loose sands of the desert and can move across them with ease. Desert giants ignore non-magical difficult terrain and uneven ground caused by sand.
**Scimitar Blitz** [two-actions] The desert giant Strides up to their Speed, Striking once with each of their scimitars at any point during the movement.
#### mercenary-band | NPC Core
Mercenary Band
Creature 9
Gargantuan Human Humanoid Troop
**Perception** +17
**Languages** Common
**Skills** Athletics +19, Intimidation +18, Military Lore +14, Society +14, Survival +15, Thievery +19
**Str** +4, **Dex** +2, **Con** +3, **Int** –1, **Wis** +2, **Cha** +1
**AC** 26; **Fort** +18, **Ref** +17, **Will** +15
**HP** 180; **Thresholds** 120 (3 segments), 60 (2 segments); **Weaknesses** area damage 10, splash damage 10
**Troop Defenses**
**Speed** 25 feet; troop movement
**Troop Movement**
**Let ’em Have It!** [one-action] to [three-actions]; **Frequency** once per round; **Effect** The mercenary band engages in a coordinated attack with its wide array of melee weapons against each enemy in a 5-foot emanation with a DC 25 basic Reflex save. The damage depends on the number of actions.
[one-action] 1d8+2 bludgeoning, piercing, or slashing
[two-actions] 3d8+4 bludgeoning, piercing, or slashing
[three-actions] 4d8+6 bludgeoning, piercing, or slashing
**Ready… Fire!** [two-actions] The mercenary band draws or reloads their bows, crossbows, and slings, then launches a ranged attack in the form of a volley. This volley is a 10-foot burst within 120 feet that deals 2d8+4 piercing or bludgeoning damage with a DC 25 basic Reflex save. When the mercenary band is reduced to 2 or fewer segments, this area decreases to a 5-foot burst.
**Spoils of War** [one-action] **Requirements** The band’s last action was Let ’em Have It and at least one creature failed its save; **Effect** The mercenary band attempts to Steal one object from each enemy that failed its save, even if the enemy is in combat or on guard.
#### war-wraith | Monster Core 2
War Wraith
Creature 9
Medium Incorporeal Undead Unholy Wraith
**Perception** +19; darkvision, lifesense 60 feet
**Languages** Common, Necril
**Skills** Acrobatics +19, Intimidation +21, Stealth +19
**Str** –5, **Dex** +6, **Con** +3, **Int** +3, **Wis** +4, **Cha** +6
**AC** 27; **Fort** +16, **Ref** +19, **Will** +21; +1 status to all saves vs. vitality
**HP** 130, void healing; **Immunities** bleed, death effects, disease, paralyzed, poison, precision, unconscious; **Resistances** all damage 10 (except force, ghost touch, spirit, or vitality; double resistance vs. non-magical)
**Draining Presence** (aura, void) 10 feet. A living creature that enters the aura must succeed at a DC 26 Fortitude save or become drained 1. It recovers after it has been out of the aura for 1 minute. A creature that succeeds at its save is temporarily immune to draining presence for 24 hours.
**Sunlight Powerlessness** While in sunlight, a war wraith is stunned 2 and clumsy 2.
**Speed** fly 60 feet
**Melee** [one-action] wraith touch +21 (agile, divine, finesse, void), **Damage** 2d12+6 void
**Absorb Wraith** [one-action] **Frequency** once per round; **Effect** The war wraith extends their hand toward another wraith creature within 100 feet. The target wraith dissolves and streaks toward the war wraith in a straight line, dealing 3d10 void damage to each creature along the line with a DC 28 basic Fortitude save. The war wraith absorbs the essence of the target wraith, becoming quickened for 1 minute. They can use their extra action only to Fly or Strike. An unwilling target can resist being absorbed if it succeeds at a DC 28 Will save.
**Grip of Fear** [two-actions] (emotion, fear, mental, nonlethal) The wraith reaches into an adjacent creature’s chest, gripping its heart. The target takes 9d6 mental damage with a DC 28 basic Will save. On a critical failure, the creature is also paralyzed until the start of the wraith’s next turn.
**Robes of Welcome** [one-action] (divine, void) **Frequency** once per round; **Effect** The wraith wraps their robes around an adjacent living creature, exposing it to void’s embrace. If any creature is cursed by the wraith’s void’s embrace, the wraith can’t impose void’s embrace on another creature.
**Void’s Embrace** (curse, death, divine, void) If the victim succeeds at a saving throw against this curse while in sunlight, the curse ends. While a creature has this curse, it bypasses the resistance of the wraith that cursed it; **Saving Throw** DC 28 Will; **Stage 1** the victim is dazzled in any light (1 hour); **Stage 2** the victim gains lifesense 30 feet but is blinded in any light (1 hour); **Stage 3** as stage 2, but the creature also has void healing (1 hour); **Stage 4** the victim becomes unconscious and can’t awaken (1 day); **Stage 5** the creature dies and becomes a wraith under the command of the war wraith, its body crumbling to ash.
#### young-phase-dragon | Monster Core 2
Young Phase Dragon
Creature 9
Large Arcane Dragon
**Perception** +20; darkvision, scent (imprecise) 60 feet
**Languages** Common, Draconic
**Skills** Acrobatics +19, Arcana +20, Athletics +17, Diplomacy +18, Lore (any two specific locations) +22, Nature +17, Occultism +18, Religion +17
**Str** +4, **Dex** +5, **Con** +3, **Int** +6, **Wis** +5, **Cha** +4
**AC** 27; **Fort** +15, **Ref** +20, **Will** +19; +2 status to all saves vs. arcane
**HP** 120; **Immunities** immobilized, paralyzed, sleep
**Unerring Location** The dragon automatically attempts to counteract any teleportation effect that targets them (counteract rank 5th, counteract modifier +20). The dragon can choose to be affected normally instead. Other creatures targeted by the same effect remain affected normally.
**Shoo!** [reaction] (arcane, teleportation) **Trigger** An enemy within 15 feet damages the dragon; **Effect** The dragon teleports the creature up to 15 feet away. The destination must be on the ground and in a space with no hazards.
**Speed** 40 feet, fly 120 feet
**Melee** [one-action] jaws +20 (magical, reach 10 feet), **Damage** 2d12+8 piercing
**Melee** [one-action] claw +20 (agile, magical), **Damage** 2d8+8 slashing
**Melee** [one-action] tail +18 (magical, reach 15 feet), **Damage** 2d10+8 bludgeoning
**Arcane Innate Spells** DC 28; **5th** translocate; **4th** flicker, translocate (at will); **Cantrips (5th)** detect magic, know the way, read aura
**Dislocating Breath** [two-actions] (arcane, teleportation) The dragon exhales a swirl of energy that pulls creatures apart, dealing 8d6 force damage in a 30-foot cone (DC 28 basic Reflex save). The dragon can teleport any creature that fails its save, teleporting that creature up to 30 feet (or twice as far on a critical failure) in any direction. The destination must be on the ground and in a space with no hazards. The dragon can’t use Dislocating Breath again for 1d4 rounds.
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** Whenever they score a critical hit with a Strike, the dragon chooses to either recharge Dislocating Breath or regain an expended teleportation spell.
**Phase Jump** [one-action] (arcane, concentrate, teleportation) **Frequency** once per round; **Effect** The dragon teleports up to 60 feet. If they are airborne, they maintain their momentum, and do not fall at the end of their turn, even if they didn’t use an action to Fly.
#### zombie-dragon | Monster Core 2
Zombie Dragon
Creature 9
Huge Dragon Mindless Undead Unholy Zombie
**Perception** +16; darkvision
**Skills** Acrobatics +16, Athletics +19
**Str** +6, **Dex** +3, **Con** +4, **Int** –5, **Wis** +3, **Cha** –2
**Slow** A zombie dragon is permanently slowed 1 and can’t use reactions.
**AC** 27; **Fort** +19, **Ref** +18, **Will** +16
**HP** 210, void healing; **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Weaknesses** slashing 10, vitality 10
**Speed** 30 feet, fly 50 feet
**Melee** [one-action] upper jaw +21 (reach 15 feet), **Damage** 2d10+12 piercing
**Melee** [one-action] claw +21 (agile, reach 10 feet), **Damage** 2d8+12 slashing
**Melee** [one-action] tail +19 (reach 20 feet), **Damage** 2d6+12 bludgeoning
**Viscera Breath** [two-actions] (poison) The zombie dragon breathes a wave of fetid viscera that deals 5d6 bludgeoning damage and 5d6 poison damage (DC 28 basic Reflex save). A creature that critically fails is also sickened 2. The zombie dragon can’t use Viscera Breath again for 1d4 rounds.
#### ghost-mage | Monster Core
Ghost Mage
Creature 10
Medium Ghost Incorporeal Spirit Undead Unholy
**Perception** +17; darkvision
**Languages** Common, Draconic
**Skills** Arcana +22, Intimidation +22, Stealth +21
**Str** –5, **Dex** +3, **Con** +0, **Int** +6, **Wis** +3, **Cha** +6
**Site Bound** A typical ghost can stray only a short distance from where it was killed or the place it haunts. A typical limit is 120 feet. Some ghosts are instead bound to a room, building, item, or creature that was special to it rather than a location.
**AC** 27; **Fort** +16, **Ref** +19, **Will** +22
**HP** 135, rejuvenation, void healing; **Immunities** bleed, death effects, disease, paralyzed, poison, precision, unconscious; **Resistances** all damage 10 (except force, ghost touch, spirit, or vitality; double resistance vs. non-magical)
**Rejuvenation** (divine) Completing the ghost mage’s project allows it to move on to the afterlife.
**Speed** fly 25 feet
**Melee** [one-action] ghostly hand +21 (agile, finesse, magical), **Damage** 2d8+12 void
**Arcane Innate Spells** DC 29, attack +23; **5th** hallucination, howling blizzard; **4th** suggestion, vision of death; **3rd** blindness, dispel magic, veil of privacy; **2nd** telekinetic maneuver (×2); **1st** enfeeble (×2); **Cantrips (5th)** detect magic, figment, prestidigitation, read magic, telekinetic hand
**Frightful Moan** [two-actions] (auditory, divine, emotion, fear, mental) The ghost laments its fate, forcing each living creature within 30 feet to attempt a DC 29 Will save. On a failure, a creature becomes frightened 2 (or frightened 3 on a critical failure). On a success, a creature is temporarily immune to this ghost’s frightful moan for 1 minute.
**Telekinetic Assault** [two-actions] (divine) The ghost cries out in pain and anguish as small objects and debris fly about in a 30-foot emanation. Creatures in this area take 6d6 bludgeoning damage, subject to a DC 29 basic Reflex save.
#### icewyrm | Monster Core 2
Icewyrm
Creature 10
Huge Amphibious Cold Elemental Water
**Perception** +19; darkvision
**Languages** Thalassic
**Skills** Athletics +21
**Str** +7, **Dex** +7, **Con** +5, **Int** –1, **Wis** +5, **Cha** +3
**AC** 30; **Fort** +20, **Ref** +21, **Will** +17
**HP** 185; **Immunities** bleed, cold, paralyzed, poison, sleep; **Weaknesses** fire 10
**Explosion** (cold) When the icewyrm dies, it explodes, dealing 8d6 cold damage to each creature in a 10-foot emanation (DC 27 basic Reflex save).
**Speed** 25 feet, ice burrow 20 feet, swim 60 feet
**Melee** [one-action] jaws +23 (reach 15 feet), **Damage** 2d12+13 piercing
**Melee** [one-action] tail +23 (agile, reach 15 feet), **Damage** 2d6+13 slashing plus 1d6 persistent cold
**Ranged** [one-action] ice shard +23 (cold, range increment 60 feet), **Damage** 1d6+13 piercing plus 1d6 persistent cold
**Breathe Ice Shards** [two-actions] (cold, primal) The icewyrm breathes a 60-foot line of freezing shards of razor-sharp ice, dealing 3d12 cold damage and 3d12 piercing damage to every creature in the line (DC 29 basic Reflex save). The icewyrm can’t use Breathe Ice Shards again for 1d4 rounds.
**Ice Burrow** The icewyrm can Burrow through ice or snow with a Speed of 20 feet. It moves at its full burrow Speed, leaving no tunnels or signs of its passing.
#### mage-knight | NPC Core
Mage Knight
Creature 10
Medium Human Humanoid
**Perception** +17
**Languages** Common
**Skills** Arcana +22, Athletics +21, Warfare Lore +20
**Str** +5, **Dex** +1, **Con** +2, **Int** +4, **Wis** +3, **Cha** +0
**Items** +1 full plate, +1 striking mace, spellbook, steel shield (Hardness 0)
**AC** 29; **Fort** +18, **Ref** +13 (+16 against damaging effects), **Will** +21
**HP** 140
**Shield Block** [reaction]
**Speed** 20 feet
**Melee** [one-action] mace +22 (magical, shove), **Damage** 2d6+11 bludgeoning
**Melee** [one-action] fist +21 (agile, nonlethal, unarmed), **Damage** 1d4+11 bludgeoning
**Arcane Prepared Spells** DC 28, attack +20; **5th** force barrage, impaling spike, toxic cloud; **4th** fireball, fly, weapon storm; **3rd** earthbind, vampiric feast, wall of thorns; **2nd** invisibility (×2), mist; **1st** enfeeble, fleet step, sure strike; **Cantrips (5th)** detect magic, electric arc, frostbite, light, read aura, telekinetic hand, telekinetic projectile
**Wizard School Spells** 2 Focus Points, DC 28; **5th** energy absorption, force bolt
**Bespell Strikes** [free-action] **Frequency** once per turn; **Requirements** The mage knight’s most recent action was to cast a non-cantrip spell; **Effect** The mage knight siphons spell energy into one weapon they’re wielding, or into one of their unarmed attacks. Until the end of the turn, the weapon or unarmed attack deals an extra 2d6 force damage and gains the arcane trait if it didn’t have it already. If the spell dealt a different type of damage, the Strike deals this type of damage instead.
**Drain Bonded Item** [free-action] (arcane) **Frequency** once per day; **Requirements** The mage knight hasn’t acted yet on this turn; **Effect** The mage knight expends the power stored in their bonded item (typically their shield). This gives them the ability to cast one prepared spell they prepared today and already cast, without spending a slot.
#### moon-hag | Monster Core 2
Moon Hag
Creature 10
Uncommon Medium Hag Humanoid
**Perception** +22; darkvision
**Languages** Aklo, Common, Jotun
**Skills** Deception +19, Intimidation +17, Occultism +21, Religion +22
**Str** +7, **Dex** +5, **Con** +3, **Int** +5, **Wis** +6, **Cha** +3
**Coven** A moon hag adds interplanar teleport, scrying, and spirit blast to their coven’s spells.
**AC** 28; **Fort** +17, **Ref** +19, **Will** +22
**HP** 190; **Immunities** confused; **Weakness** cold iron 10
**Ferocity** [reaction]
**Moonlight’s Kiss** A moon hag in an area illuminated by moonlight gains a +2 status bonus to AC and initiative rolls. In the light of a full moon, they’re quickened, and can use the extra action only to Stride or Strike. If the moon hag has a fly Speed, they can use the extra action to Fly as well.
**Speed** 25 feet
**Melee** [one-action] claw +23 (agile, magical), **Damage** 2d12+10 slashing
**Change Shape** [one-action] (concentrate, occult, polymorph) The moon hag can take on the appearance of any Medium humanoid woman. This doesn’t change their Speed or their attack and damage bonuses with their Strikes, but it might change the damage type their Strikes deal (typically to bludgeoning).
**Occult Innate Spells** DC 29; **5th** confusion, fear (at will), read omens, talking corpse (x3), truespeech
**Dreadful Prediction** [one-action] (curse, occult, mental) **Frequency** once per round; **Effect** The moon hag howls a series of dreadful, apocalyptic predictions at a single creature within 30 feet, shattering its perceptions of reality. The target must attempt a DC 29 Will save and takes a –2 circumstance penalty to the save if it can see the moon. On a failure, the creature becomes stupefied 2 (stupefied 3 on a critical failure) until the curse is removed. Regardless of the outcome, the creature is then temporarily immune for 24 hours.
**Rend** [one-action] claw
**Ride the Moonbeams** [one-action] (concentrate, manipulate, occult, teleportation) **Frequency** once per round; **Effect** The moon hag teleports themself and any items they’re wearing and holding to another space within 30 feet, or 60 feet if they’re in moonlight. They then gain a 25-foot fly Speed until the end of their next turn. If the moon hag is in the air when the effect ends, they float to the ground, taking no falling damage.
#### nosferatu-malefactor | Monster Core 2
Nosferatu Malefactor
Creature 10
Uncommon Medium Undead Unholy Vampire
**Perception** +19; darkvision
**Languages** Aklo, Common, Necril; telepathy 60 feet
**Skills** Acrobatics +21, Arcana +21, Athletics +19, Deception +17, Intimidation +19, Stealth +23
**Str** +5, **Dex** +7, **Con** +3, **Int** +7, **Wis** +5, **Cha** +3
**AC** 30; **Fort** +17, **Ref** +21, **Will** +19
**HP** 135, fast healing 10, plagued coffin restoration, void healing; **Immunities** death effects, disease, paralyzed, poison, sleep; **Resistances** physical 10 (except magical wood)
**Nosferatu Vulnerabilities** A nosferatu has the following vulnerabilities.
**Revulsion** A nosferatu can’t voluntarily come within 10 feet of brandished garlic or a brandished religious symbol of a deity with a holy sanctification option. To brandish garlic or a religious symbol, a creature must Interact to do so for 1 round (similar to Raising a Shield). If the nosferatu involuntarily comes within 10 feet of an object of their revulsion, they gain the fleeing condition, running from the object of their revulsion until they end an action beyond 10 feet. After 1 round of being exposed to the subject of their revulsion, a nosferatu can attempt a DC 25 Will save as a single action, which has the concentrate trait. On a success, they overcome their revulsions for 1d6 rounds (or 1 hour on a critical success).
**Stake** A magical wooden stake (such as one affected by a weapon potency rune, runic weapon, or similar magic) driven through the nosferatu’s heart drops the nosferatu to 0 HP and prevents them from healing above 0 HP, even in their coffin. Staking a nosferatu requires 3 actions and works only if the nosferatu is unconscious. If the stake is removed, the nosferatu can heal above 0 HP again, and if they’re in their coffin, the 1-hour rest period begins once the stake is removed. If the nosferatu’s head is severed and anointed with holy water while the stake is in place, the nosferatu is destroyed.
**Sunlight** If exposed to direct sunlight, a nosferatu immediately becomes slowed 1. The slowed value increases by 1 each time the nosferatu ends their turn in sunlight, and the condition ends when they’re no longer in sunlight. If the nosferatu loses all their actions in this way, they’re destroyed.
**Speed** 30 feet, climb 25 feet
**Melee** [one-action] claw +23 (agile, finesse), **Damage** 2d10+11 piercing plus plague of ancients
**Melee** [one-action] fangs +23 (finesse), **Damage** 2d12+11 piercing plus Drink Blood
**Divine Innate Spells** DC 29; **5th** telekinetic haul (x3)
**Change Shape** [one-action] (concentrate, divine, polymorph) The nosferatu transforms into a swarm of pale-gray rats. They gain a land Speed of 30 feet and a climb Speed of 10 feet, and they become Large. In this swarm form, the nosferatu can take an action to deal each enemy in the swarm’s space 2d10 piercing damage with a basic DC 29 Reflex save. A creature that fails its save is also exposed to plague of ancients.
**Command Thrall** [free-action] (auditory, divine, mental) **Requirements** One of the nosferatu’s thralls is present and can hear the nosferatu; **Effect** The nosferatu gives a single command to one of their thralls, which the thrall follows to the best of its ability during its next turn.
**Dominate** [two-actions] (divine, incapacitation, mental, visual) The nosferatu can cast dominate at will as a divine innate spell. Casting it requires staring into the target’s eyes, giving the spell the visual trait. The save DC is 29, and a creature that succeeds is temporarily immune to that nosferatu’s Dominate for 24 hours. Fully destroying the nosferatu ends the domination, but merely reducing the nosferatu to 0 HP is insufficient to break the spell.
**Drink Blood** [one-action] (divine) **Requirements** The nosferatu’s last action was a successful fangs Strike; **Effect** The nosferatu sinks their fangs into the targeted creature to drink its blood. This requires an Athletics check against the creature’s Fortitude DC. On a success, the creature becomes drained 1, and the nosferatu regains 13 HP, gaining any excess HP as temporary Hit Points. Drinking Blood from a creature that’s already drained doesn’t restore any HP to the nosferatu but increases the creature’s drained condition value by 1, killing the victim when it reaches drained 5. A nosferatu can also consume blood that’s been emptied into a vessel for sustenance, but they gain no HP from doing so. The target creature’s drained condition value decreases by 1 per week. A blood transfusion, which requires a successful DC 20 Medicine check and sufficient blood or a blood donor, reduces the drained value by 1 after 10 minutes.
**Plague of Ancients** (disease, virulent) **Saving Throw** DC 29 Fortitude; **Onset** 1 day; **Stage 1** drained 1 (1 day); **Stage 2** drained 2 and enfeebled 2 (1 day); **Stage 3** doomed 1, drained 3, and enfeebled 3 (1 day); **Stage 4** doomed 2, drained 3, and enfeebled 3 (1 day); **Stage 5** unconscious (1 day); **Stage 6** death
#### orc-veteran-master | NPC Core
Orc Veteran Master
Creature 10
Medium Humanoid Orc
**Perception** +20; darkvision
**Languages** Common, Orcish
**Skills** Acrobatics +20, Athletics +23, Diplomacy +15, Intimidation +20, Warfare Lore +18, Stealth +20
**Str** +5, **Dex** +4, **Con** +3, **Int** +0, **Wis** +2, **Cha** +1
**Items** +1 striking bo staff, +1 breastplate, +1 striking composite longbow (20 arrows)
**AC** 30; **Fort** +19, **Ref** +20, **Will** +18
**HP** 175
**Fly Through Battle** The veteran master gains an additional reaction each round that can be used only to make a Reactive Pursuit.
**Reactive Pursuit** [reaction] **Trigger** An enemy within reach attempts to move away; **Effect** The veteran master Strides up to their Speed, following the enemy and keeping it in reach throughout its movement until it stops moving or the master has moved their full Speed.
**Reactive Strike** [reaction]
**Speed** 30 feet
**Melee** [one-action] bo staff +24 (magical, parry, reach, trip), **Damage** 2d8+13 bludgeoning
**Melee** [one-action] fist +24 (agile, nonlethal, unarmed), **Damage** 2d4+13 bludgeoning
**Ranged** [one-action] composite longbow +23 (deadly d10, magical, propulsive, range increment 100 feet, reload 0, volley 30 feet), **Damage** 2d8+10 piercing
**Staff Swipe** [two-actions] The veteran master extends their reach to smash multiple creatures with their bo. They attempt a bo staff Strike against each enemy in a 15-foot cone. This counts as two attacks toward their multiple attack penalty, but the penalty doesn’t increase until after all the attacks.
**Reshape the Battle** [one-action] The veteran master attempts a bo staff Strike. If it hits a creature of the master’s size or smaller, the master can automatically Reposition it to any space within the bo staff’s reach.
#### young-cinder-dragon | Monster Core 2
Young Cinder Dragon
Creature 10
Large Dragon Fire Primal
**Perception** +20; darkvision, scent (imprecise) 60 feet, smoke vision
**Languages** Common, Draconic, Pyric
**Skills** Acrobatics +15, Athletics +22, Diplomacy +19, Intimidation +21, Nature +18, Stealth +17
**Str** +6, **Dex** +1, **Con** +4, **Int** +1, **Wis** +2, **Cha** +3
**Smoke Vision** Smoke doesn’t impair a cinder dragon’s vision; they ignore the concealed condition from smoke.
**AC** 29; **Fort** +21, **Ref** +17, **Will** +19; +2 status to all saves vs. primal
**HP** 210; **Immunities** fire, paralyzed, sleep; **Weaknesses** cold 10
**Frightful Presence** (aura, emotion, fear, mental) 90 feet, DC 27
**Boiling Blood** [reaction] (fire) **Trigger** The dragon is critically hit with a melee attack; **Effect** The dragon’s superheated blood spills onto the attacker. The target takes 6d6 fire damage (DC 29 basic Reflex save).
**Reactive Strike** [reaction] Jaws only.
**Speed** 40 feet, fly 120 feet
**Melee** [one-action] jaws +23 (fire, magical, reach 10 feet), **Damage** 2d12+10 piercing plus 1d8 persistent fire
**Melee** [one-action] horn +21 (magical, reach 10 feet), **Damage** 2d12+14 piercing
**Melee** [one-action] claw +23 (agile, magical), **Damage** 2d10+10 slashing
**Melee** [one-action] tail +21 (magical, reach 15 feet), **Damage** 2d12+10 bludgeoning
**Melee** [one-action] wing +21 (agile, magical, reach 10 feet), **Damage** 2d8+10 slashing
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one wing Strike in any order.
**Draconic Momentum** The dragon recharges their Pyre Breath whenever they score a critical hit with a Strike.
**Pyre Breath** [two-actions] (fire, primal) The dragon breathes a blast of flame that deals 9d6 fire damage in a 40-foot cone (DC 29 basic Reflex save). Creatures that critically fail their save catch fire, taking 2d6 persistent fire damage. The area then fills with black smoke for 1 minute. This has the effects of mist, except it fills the cone’s area. The dragon can’t use Pyre Breath again for 1d4 rounds.
**Stoke the Flames** [one-action] (fire, primal) The dragon intensifies nearby fires. Every foe within 60 feet that is taking persistent fire damage takes 3d6 fire damage.
#### young-rune-dragon | Monster Core 2
Young Rune Dragon
Creature 10
Large Arcane Dragon
**Perception** +21; darkvision, magic sense (imprecise) 60 feet, scent (imprecise) 60 feet
**Languages** Common, Draconic, five additional common languages
**Skills** Acrobatics +19, Arcana +23, Athletics +21, Crafting +21, Diplomacy +18, Linguistics Lore +21, Performance +20, Rune Lore +23, Society +19, Survival +19
**Str** +4, **Dex** +4, **Con** +5, **Int** +6, **Wis** +4, **Cha** +3
**Items** 3 common runes of 5th level or lower etched upon their scales
**Magic Sense** (arcane) The rune dragon is aware of any active magical abilities and effects within the listed range. When the dragon Seeks, it gains the benefits of a 4th-rank detect magic spell within the listed range (in addition to the normal benefits of Seeking).
**Runic Scales** The rune dragon’s scales function as runestones. The rune dragon can’t use the effects or abilities of the runes etched on its scales, but they can transfer these runes to appropriate objects. Transferring a rune to or from an item in this way requires 1 minute, during which the dragon is off-guard. The process is automatic and doesn’t require a check, but if the dragon stops or is interrupted in this process, the rune is destroyed. A rune dragon can have any number of runes etched on its scales, though they typically have only a handful of runes etched on their scales at a time.
**AC** 30; **Fort** +19, **Ref** +17, **Will** +21; +2 status to all saves vs. arcane
**HP** 175; **Immunities** paralyzed, Shifting Runes, sleep
**Retributive Rune** [reaction] **Trigger** A creature within 15 feet damages the rune dragon; **Effect** With a burst of runic magic, the rune dragon uses their detonating rune ability on the triggering creature and immediately causes the rune to detonate if it didn’t automatically do so.
**Speed** 60 feet, fly 100 feet
**Melee** [one-action] jaws +22 (magical, reach 10 feet), **Damage** 2d8+10 piercing plus detonating rune
**Melee** [one-action] claw +22 (agile, magical), **Damage** 2d6+10 slashing plus detonating rune
**Melee** [one-action] tail +20 (magical, reach 15 feet), **Damage** 2d10+10 bludgeoning plus Push 10 feet
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Runic Breath whenever they score a critical hit with a Strike.
**Detonating Rune** The rune dragon’s Strikes and abilities can leave a detonating rune on their targets. If a creature would receive a detonating rune while they already have one, instead of adding another rune, their current detonating rune activates, dealing 4d6 damage to the target and expending the rune. The detonating rune’s damage type matches the dragon’s current Shifting Rune. A creature can use an Interact action to remove the rune. Detonating runes fade after 1 minute if not detonated.
**Runic Breath** [two-actions] (arcane) The dragon launches hundreds of exploding runes that detonate upon impact, dealing 9d6 damage in a 30-foot cone (DC 29 basic Reflex save). The damage type of this ability is determined by Shifting Rune. Creatures who fail the save are also affected by detonating rune. The dragon can’t use Runic Breath again for 1d4 rounds.
**Shifting Runes** [one-action] The rune dragon chooses between acid, cold, electricity, fire, or sonic damage. The runes etched upon the dragon shift, forming runes of that energy on its scales. The dragon gains immunity to that damage type, and their detonating runes and Runic Breath deal that damage type. Anyone trained in Arcana can immediately recognize the energy type of the etched rune without a check.
#### adult-whisper-dragon | Monster Core 2
Adult Whisper Dragon
Creature 11
Large Dragon Occult
**Perception** +21 (+23 to Sense Motive); darkvision, scent (imprecise) 60 feet
**Languages** Common, Draconic, Empyrean, Fey; telepathy 100 feet
**Skills** Acrobatics +17, Athletics +19, Deception +18, Diplomacy +20, Intimidation +18, Occultism +21, Society +23, Stealth +19, Underworld Lore +23
**Str** +5, **Dex** +3, **Con** +4, **Int** +7, **Wis** +4, **Cha** +6
**Information Network** The dragon can attempt a Society check to Recall Knowledge in place of a check to Gather Information, recalling intelligence from prior informants.
**AC** 31; **Fort** +21, **Ref** +19, **Will** +24; +2 status to all saves vs. occult
**HP** 190; **Immunities** confused, paralyzed, sleep
**Diplomatic Solution** [free-action] (emotion, incapacitation, mental, occult) **Trigger** The dragon rolls initiative; **Effect** The dragon targets all enemies it can see within 60 feet with calm heightened to a rank equal to half the dragon’s level rounded up (DC 28 Will save). The dragon doesn’t need to Sustain this effect, but if the dragon takes any hostile action against those affected, it breaks the effect for all creatures.
**Distracting Whisper** [reaction] (mental, occult) **Trigger** The dragon is targeted with an attack; **Effect** A mysterious voice whispers something disconcerting in the triggering creature’s ear, inflicting a –2 circumstance penalty to the triggering attack.
**Speed** 50 feet, fly 170 feet
**Melee** [one-action] jaws +24 (magical, reach 10 feet), **Damage** 2d12+11 piercing
**Melee** [one-action] claw +24 (agile, magical), **Damage** 2d10+11 slashing
**Melee** [one-action] tail +22 (magical, reach 15 feet), **Damage** 2d10+11 bludgeoning
**Occult Innate Spells** DC 30; **6th** charm, suggestion; **5th** mind probe; **4th** clairvoyance (at will); **3rd** clairaudience (at will), mind reading, ring of truth; **2nd** embed message; **Cantrips (6th)** daze, message
**Cogitation Breath** [two-actions] (mental, occult) The dragon unleashes a befuddling miasma, dealing 10d6 mental damage in a 40-foot cone (DC 30 basic Will save). A creature that fails its save is stupefied 1 (stupefied 2 on a critical failure) for 1 minute. The dragon can’t use Cogitation Breath again for 1d4 rounds.
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Cogitation Breath whenever they score a critical hit with a Strike.
**Steal Knowledge** [one-action] (concentrate, mental, occult) The dragon plucks a fragment of knowledge from the mind of a creature within 60 feet, choosing a skill to affect. The creature must attempt a DC 28 Will save.
**Success** The creature is unaffected.
**Failure** For the next minute, the creature takes a –1 status penalty to checks using that skill, and the dragon gets a +1 status bonus to using that skill.
**Critical Failure** As failure, but the penalty is –2 and the bonus is +2.
**Unveil Secret** [two-actions] (fear, mental, occult) The dragon delves into the mind of a creature within 60 feet to scour for secrets, learning something the creature would find embarrassing or shameful unless they succeed a DC 30 Will save. The target becomes frightened 1 and can’t reduce their frightened condition for 1 minute or until the dragon reveals the secret. As a reaction when the affected creature attempts a check, the dragon can reveal their secret to discomfit them, requiring them to roll twice and take the lower result; this is a misfortune effect.
#### ash-giant | Monster Core 2
Ash Giant
Creature 11
Large Giant Humanoid
**Perception** +21; low-light vision
**Languages** Common, Jotun
**Skills** Athletics +24, Crafting +16, Diplomacy +16 (+17 with vermin), Intimidation +21, Survival +21
**Str** +7, **Dex** +3, **Con** +6, **Int** –1, **Wis** +4, **Cha** –2
**Items** piggy clod (6), +1 striking war flail
**Vermin Empathy** The ash giant can ask questions of, receive answers from, and use the Diplomacy skill with insects, arachnids, and similar creatures.
**AC** 30; **Fort** +23, **Ref** +18, **Will** +21; +2 status to all saves vs. disease
**HP** 240
**Tumor Pop** When the ash giant takes piercing damage while they have a swollen tumor, the tumor explodes automatically, with the effect of Blastboil.
**Reactive Strike** [reaction]
**Speed** 30 feet
**Melee** [one-action] war flail +25 (disarm, magical, reach 10 feet, sweep, trip), **Damage** 2d10+13 bludgeoning plus Gore Grinder
**Melee** [one-action] fist +24 (agile, reach 10 feet, unarmed), **Damage** 2d4+13 bludgeoning
**Ranged** [one-action] piggy clod +24 (brutal, thrown 40 feet), **Damage** 2d8+7 slashing plus 5 slashing splash damage
**Blastboil** [one-action] The ash giant pops one of the massive, swollen pustules on their body. Each creature in a 15-foot cone takes 5d8 poison damage with a DC 29 basic Reflex save. A creature that fails its save is also sickened 1 (or sickened 2 on a critical failure). This ability and tumor pop can’t be used again until another tumor swells to a suitable size in 1d4 rounds.
**Gore Grinder** [one-action] **Requirements** The ash giant’s last action was a successful war flail Strike; **Effect** The ash giant wraps the chain of the flail around the target and grinds its flesh. The creature takes 2d10 slashing damage and 2d8 persistent bleed damage with a DC 30 basic Fortitude save.
**Tangle-Topple** [two-actions] The ash giant makes a piggy clod Strike. If it hits, the target is tangled in ragged scrap. It’s immobilized, can’t leave the ground, and falls to the ground if it’s flying. This ends if the creature Escapes or the metal is Forced Open (DC 28).
#### meladaemon-famine-daemon | Monster Core 2
Meladaemon (Famine Daemon)
Creature 11
Large Daemon Fiend Unholy
**Perception** +21; darkvision, lifesense (imprecise) 30 feet
**Languages** Common, Daemonic; telepathy 100 feet
**Skills** Acrobatics +20, Athletics +21, Deception +23, Intimidation +23, Religion +20, Stealth +23, Survival +19
**Str** +7, **Dex** +5, **Con** +6, **Int** +3, **Wis** +4, **Cha** +6
**AC** 31; **Fort** +23, **Ref** +20, **Will** +19; +1 status to all saves vs. magic
**HP** 225; **Immunities** death effects; **Weaknesses** holy 10
**Consumptive Aura** (aura, divine) 20 feet. A meladaemon emanates an aura of intense hunger. Each round a creature begins its turn in the aura, it must attempt a DC 27 Fortitude save. On a failure, the creature takes 1d6 void damage (2d6 on a critical failure) and becomes fatigued. This fatigue ends as soon as the creature eats any food.
**Withering Opportunity** [reaction] **Trigger** The meladaemon is attacked by an adjacent creature, and the attack misses; **Effect** The meladaemon swipes at the triggering creature, which must immediately attempt a save against the meladaemon’s withering touch.
**Speed** 25 feet, fly 50 feet
**Melee** [one-action] jaws +24 (magical, reach 10 feet, unholy), **Damage** 2d12+16 plus daemonic famine
**Melee** [one-action] claw +24 (agile, magical, reach 10 feet, unholy), **Damage** 2d8+16 slashing plus Grab and withering touch
**Divine Innate Spells** DC 31; **6th** phantom pain; **5th** translocate, fear, force barrage (at will); **4th** translocate (at will)
**Rituals** DC 31; blight
**Daemonic Famine** (disease) **Saving Throw** DC 29 Fortitude; **Stage 1** carrier with no ill effect (1 day); **Stage 2** enfeebled 1 (1 day); **Stage 3** enfeebled 2 (1 day); **Stage 4** as stage 3; **Stage 5** enfeebled 3 (1 week); **Stage 6** dead
**Withering Touch** (divine, unholy) When the meladaemon hits with a claw Strike or a creature begins its turn grabbed or restrained by the meladaemon, the creature must attempt a DC 30 Fortitude save. On a failure, the creature takes 1d6 void damage and becomes fatigued. This fatigue ends when the creature drinks.
#### skeleton-infantry | Monster Core 2
Skeleton Infantry
Creature 11
Gargantuan Mindless Skeleton Troop Undead Unholy
**Perception** +17; darkvision
**Skills** Athletics +18
**Str** +5, **Dex** +3, **Con** +4, **Int** –5, **Wis** +2, **Cha** +0
**AC** 31; **Fort** +21, **Ref** +18, **Will** +19
**HP** 180 (4 segments); **Thresholds** 120 (3 segments), 60 (2 segments); **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Resistances** cold 5, electricity 5, fire 5, piercing 10, slashing 10; **Weaknesses** area damage 10, splash damage 10
**Troop Defenses**
**Speed** 25 feet; troop movement
**Troop Movement**
**Form a Phalanx** [one-action] Many of the skeletons raise their shields to protect others. The infantry gains a +2 circumstance bonus to AC until the start of their next turn.
**Hurl Javelins!** [two-actions] The troop’s members throw a volley of javelins. Each creature in a 10-foot burst within 30 feet of the troop takes 2d6+10 piercing damage (DC 27 basic Reflex save). When the troop is reduced to 2 segments, this area decreases to a 5-foot burst.
**Lower Spears!** [one-action] to [three-actions] **Frequency** once per round; **Effect** The skeletons engage in a coordinated longspear attack against each enemy in a 10-foot emanation (DC 27 basic Reflex save). The damage depends on the number of actions.
[one-action] 2d8 piercing damage
[two-actions] 3d8+7 piercing damage
[three-actions] 4d8+12 piercing damage
**Phalanx Charge** [two-actions] **Requirements** The infantry is in a phalanx; **Effect** The skeletons lower their longspears and charge. The troop Strides in a straight line until it’s adjacent to an enemy then uses Lower Spears!, dealing 3d8+7 piercing damage. Any creature that fails its save is also knocked prone.
#### spinosaurus | Monster Core 2
Spinosaurus
Creature 11
Gargantuan Animal Dinosaur
**Perception** +21; low-light vision, scent (imprecise) 30 feet
**Skills** Acrobatics +18, Athletics +22 (+24 to Swim)
**Str** +8, **Dex** +4, **Con** +6, **Int** –4, **Wis** +2, **Cha** +1
**Deep Breath** A spinosaurus can hold its breath for 2 hours.
**AC** 30; **Fort** +23, **Ref** +21, **Will** +19
**HP** 200
**Speed** 40 feet, swim 30 feet
**Melee** [one-action] jaws +23 (deadly d12, reach 20 feet), **Damage** 2d12+14 piercing plus Grab
**Melee** [one-action] claw +23 (agile, reach 15 feet), **Damage** 2d8+14 slashing
**Rip and Tear** [one-action] **Requirements** The spinosaurus has a creature grabbed or restrained in its jaws; **Effect** The spinosaurus reaches up and slashes with its claws at the creature it has grabbed, dealing 4d8 slashing damage (DC 30 basic Reflex save). A creature who fails this save also takes 1d6 persistent bleed damage.
**Staggering Sail** [two-actions] (incapacitation) **Requirements** The spinosaurus is swimming on the surface of water; **Effect** With a powerful lunge to the side, the spinosaurus uses its sail to slap the surface of the water, creating a crushing wave of water that deals 6d6 bludgeoning damage in a 30-foot cone. Each creature in the water in the area must attempt a DC 30 Reflex save.
**Critical Success** The creature is unaffected.
**Success** The creature takes half damage.
**Failure** The creature takes full damage and is slowed 1 until the end of its next turn.
**Critical Failure** The creature takes double damage and is stunned 2.
**Swallow Whole** [one-action] (attack) Medium, 2d12+6 bludgeoning, Rupture 19
#### spirit-binder | NPC Core
Spirit Binder
Creature 11
Medium Human Humanoid
**Perception** +20; spiritsense (imprecise) 60 feet
**Languages** Common, Necril, Shadowtongue
**Skills** Diplomacy +21 (+25 with spirits), Intimidation +21, Occultism +22, Spirits Lore +24
**Str** +1, **Dex** +3, **Con** +3, **Int** +5, **Wis** +4, **Cha** +6
**Spiritsense** (detection, occult) The spirit binder can sense the spirits of creatures, including living creatures, most non-mindless undead, and haunts within the listed range. Since spiritsense detects spiritual essence, not physical bodies, it can detect spirits projected by spells (such as project image) or possessing otherwise soulless objects. It can’t detect soulless bodies, constructs, or objects, and like most senses, it doesn’t penetrate through solid objects.
**AC** 28; **Fort** +19, **Ref** +19, **Will** +24
**HP** 175; **Resistances** spirit 10
**Haunting Spirits** (aura, occult, spirit) 30 feet. The spirits bound by a spirit binder swirl around, lashing out at their foes. An enemy that enters or starts its turn in the aura must succeed at a DC 27 Will save or take 3d6 spirit damage and be frightened 1 (double damage and frightened 2 on a critical failure).
**Speed** 25 feet
**Melee** [one-action] ghost claw +19 (finesse, magical, spirit, unarmed), **Damage** 2d10+6 slashing plus 2d6 spirit
**Ranged** [two-actions] spirit pitch +19 (magical, range increment 60 feet, spirit), **Damage** 3d6 spirit plus 2d6 persistent spirit
**Occult Spontaneous Spells** DC 31, attack +23; **7th** (3 slots) interplanar teleport (to or from the Ethereal Plane only); **6th** (2 slots) dominate, spirit blast; **5th** (3 slots) invoke spirits, spiritual guardian, wave of despair; **4th** (3 slots) clairvoyance, fly, talking corpse; **3rd** (3 slots) clairaudience, ghostly weapon, levitate; **2nd** (3 slots) darkness, ghostly carrier, peaceful rest; **1st** (3 slots) bane, command, fear; **Cantrips (6th)** detect magic, figment, telekinetic hand, telekinetic projectile, void warp
**Spirit Scrying** The spirit binder’s scrying spells can target or detect spirits on other planes as though the spirits were in the Universe.
**Succumb to the Void** [one-action] (concentrate, occult, void) The spirit binder taps into the more nefarious spirits of the Void, becoming something morbid and cruel. For 1d4 rounds, their resistance, aura of spirits, Strikes, and spirit spells change their damage type from spirit damage to void damage and replace their spirit trait with the void trait.
#### adult-coral-dragon | Monster Core 2
Adult Coral Dragon
Creature 12
Huge Amphibious Dragon Primal
**Perception** +22; darkvision, wavesense (imprecise) 60 feet
**Languages** Common, Draconic, Thalassic
**Skills** Acrobatics +20, Athletics +22 (+26 to Swim), Diplomacy +26, Intimidation +26, Nature +21, Society +18, Stealth +22 (+26 in coral reefs), Survival +23
**Str** +7, **Dex** +2, **Con** +5, **Int** +3, **Wis** +5, **Cha** +7
**AC** 32; **Fort** +25, **Ref** +20, **Will** +21; +2 status to all saves vs. primal
**HP** 215; **Immunities** dazzled, paralyzed, sleep
**Kaleidoscopic Display** (aura, visual) 90 feet. The coral formations covering the dragon’s body glow and shimmer with vivid colors, overwhelming the senses and forcing any creature entering or beginning their turn in the aura to attempt a DC 30 Fortitude save. Regardless of the outcome, the creature is temporarily immune to the dragon’s kaleidoscopic display for 1 minute.
**Critical Success** The creature is unaffected.
**Success** The creature is dazzled for 1 round.
**Failure** The creature is blinded for 1 round.
**Critical Failure** The creature is blinded for 1 round and dazzled for 1 minute.
**Reef Bond** Every coral dragon is mystically bound to a single living coral reef. If the dragon moves more than 3 miles from their reef, they become sickened 1 and unable to recover, with the sickened value increasing by 1 every 6 hours unless they succeed at a DC 34 Fortitude save. After 24 hours, the dragon becomes drained 1; its drained value increases by 1 every 24 hours. If the dragon’s reef suffers significant damage, they immediately become aware of the location where the reef was harmed but not the source or nature of the damage. Should the reef ever be completely destroyed, the dragon is immediately slain.
**Biomineralize** [reaction] **Trigger** The dragon is critically hit by a melee weapon without reach or an unarmed attack that deals slashing or piercing damage; **Effect** A gout of blood spurts from the dragon’s wound and instantaneously calcifies into a jagged branch of sharpened coral. The coral branch impales the triggering creature, dealing 7d6 piercing damage (DC 32 basic Reflex save). The triggering creature also takes 1d4 persistent bleed damage on a critical failure. Regardless of the outcome, the coral then crumbles to dust.
**Speed** 30 feet, fly 50 feet, swim 100 feet
**Melee** [one-action] jaws +26 (magical, reach 15 feet), **Damage** 3d10+13 piercing plus Grab
**Melee** [one-action] claw +26 (agile, magical, reach 10 feet), **Damage** 3d6+13 slashing
**Melee** [one-action] tail +24 (magical, reach 20 feet), **Damage** 3d8+13 bludgeoning plus Knockdown
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Hydraulic Breath whenever they score a critical hit with a Strike.
**Hydraulic Breath** [two-actions] (primal, water) The dragon exhales a pressurized jet of water that deals 13d6 bludgeoning damage in an 100-foot line (DC 32 basic Reflex save). Creatures that critically fail their Reflex save against the Hydraulic Breath are pushed back 10 feet and knocked prone. The dragon can’t use Hydraulic Breath again for 1d4 rounds.
**Reef Meld** [three-actions] (extradimensional, primal) **Frequency** once per day; **Requirements** The coral dragon is in physical contact with their bound reef; **Effect** The dragon physically merges with the reef and vanishes, along with up to four willing creatures, into an extradimensional space where it can neither affect nor be affected by the outside world. The effect lasts indefinitely or until the dragon Dismisses it. Once merged, the dragon can spend 1 minute traveling to and emerging from any point on its reef up to 5 miles away.
#### crime-kingpin | NPC Core
Crime Kingpin
Creature 12
Medium Human Humanoid
**Perception** +22 (+24 to Sense Motive)
**Languages** Common
**Skills** Athletics +25, Deception +24, Diplomacy +22, Intimidation +28, Society +24, Stealth +23, Thievery +24, Underworld Lore +24
**Str** +3, **Dex** +5, **Con** +3, **Int** +2, **Wis** +2, **Cha** +6
**Items** +1 striking hand crossbow (10 bolts), +1 leather armor, potion of flying, moderate potion of healing (2), +1 striking rapier
**AC** 32; **Fort** +23, **Ref** +23, **Will** +22
**HP** 250
**Kingpin’s Presence** (aura, emotion, mental) 30 feet. Allies in the aura gain a +2 status bonus to saving throws against mental effects.
**Deny Advantage** As burglar, but 12th level.
**Reactive Strike** [reaction]
**You’ll Pay for That** [reaction] (auditory, concentrate, emotion, linguistic, mental) **Trigger** An enemy damages the kingpin; **Effect** The kingpin issues a vendetta against the enemy. Each of the kingpin’s allies who hears the command gains a +5 status bonus to their next damage roll against that enemy.
**Speed** 25 feet
**Melee** [one-action] rapier +26 (deadly d8, disarm, finesse, magical), **Damage** 2d6+11 piercing
**Melee** [one-action] fist +26 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+11 bludgeoning
**Ranged** [one-action] hand crossbow +26 (magical, range increment 60 feet, reload 1), **Damage** 2d6+8 piercing
**Fencing Brawl** [two-actions] The kingpin attempts a rapier Strike followed by a Disarm or Grapple attempt against the same enemy. These count as one attack for the kingpin’s multiple attack penalty, and the penalty doesn’t increase until after both attacks.
**Kick Away** [reaction] **Trigger** The kingpin knocks an item out of a creature’s grasp using Disarm; **Effect** The kingpin kicks the weapon up to 20 feet in any direction. If the kingpin kicks the weapon into an ally’s square, that ally can catch the weapon as a free action, Releasing anything else they’re holding if necessary.
**Kingpin’s Command** [one-action] (auditory, concentrate, linguistic, mental) The crime kingpin shouts a command to an ally of their choice. That ally can spend a reaction to Stride and Strike. The ally becomes immune to Kingpin’s Command for 24 hours.
**Sneak Attack** The crime kingpin deals an additional 3d6 precision damage to off-guard creatures.
#### cyclops-great | Monster Core
Great Cyclops
Creature 12
Uncommon Huge Giant Humanoid Mutant
**Perception** +22; low-light vision
**Languages** Common, Cyclops, Jotun
**Skills** Athletics +25, any one Lore +18, Survival +22
**Str** +7, **Dex** +1, **Con** +6, **Int** –2, **Wis** +4, **Cha** –1
**Items** greatclub, hide armor
**AC** 32; **Fort** +25, **Ref** +19, **Will** +22
**HP** 235
**Ferocity** [reaction]
**Flash of Brutality** [free-action] (fortune, occult) **Frequency** once per day, and recharges when the great cyclops uses Ferocity; **Trigger** The great cyclops succeeds at an attack roll; **Effect** The attack becomes a critical success.
**Speed** 40 feet
**Melee** [one-action] greatclub +25 (backswing, reach 15 feet, shove), **Damage** 3d10+13 bludgeoning
**Melee** [one-action] horn +25 (reach 15 feet), **Damage** 2d10+13 piercing
**Melee** [one-action] fist +25 (agile, reach 15 feet), **Damage** 3d4+13 bludgeoning
**Ranged** [one-action] rock +23 (brutal, range increment 120 feet), **Damage** 4d6+7 bludgeoning
**Powerful Charge** [two-actions] The great cyclops Strides twice and makes a horn Strike. If they moved at least 20 feet away from their starting position, the Strike’s damage is increased to 3d10+20.
**Throw Rock** [one-action]
#### omox-slime-demon | Monster Core
Omox
Creature 12
Medium Demon Fiend Ooze Unholy
**Perception** +22; darkvision
**Languages** Chthonian, Draconic, Empyrean; telepathy 100 feet
**Skills** Acrobatics +21, Athletics +23, Religion +20, Stealth +24
**Str** +7, **Dex** +6, **Con** +7, **Int** +2, **Wis** +4, **Cha** +4
**Cleanly Vulnerability** An omox embodies filth, and they find the concept of cleanliness abhorrent. An omox subjected to an effect that cleans them, such as the tidy command of prestidigitation, takes 2d6 mental damage. They also take this damage the first time each round a creature hit by one of the omox’s attacks spends actions cleaning off the filth.
**AC** 25; **Fort** +23, **Ref** +21, **Will** +20; +1 status to all saves vs. magic
**HP** 395; **Immunities** acid, critical hits, disease, poison, precision; **Weaknesses** cold iron 10, holy 10
**Absorb Weapon** [reaction] (concentrate) **Trigger** A creature hits the omox with a melee weapon; **Effect** The omox attempts to Disarm the creature. On a critical success, the weapon becomes subsumed within the omox’s body rather than falling to the ground. Retrieving the weapon requires Disarming the omox of it.
**Speed** 40 feet, climb 20 feet, swim 80 feet
**Melee** [one-action] sludge tendril +25 (acid, unholy), **Damage** 2d6+13 bludgeoning plus 2d6 acid and Grab
**Ranged** [one-action] slime ball +23 (acid, brutal, range increment 30 feet, unholy), **Damage** 2d4+11 bludgeoning plus 2d6 acid and slime trap
**Divine Innate Spells** DC 32, attack +24; **5th** control water, toxic cloud, translocate; **4th** translocate (at will); **1st** create water (at will)
**Liquid Leap** [two-actions] (concentrate, teleportation) **Requirements** The omox is in a space of liquid; **Effect** The omox teleports from its current space to any unoccupied space of liquid within 120 feet.
**Slime Trap** A creature hit by an omox’s slime ball must succeed at a DC 32 Reflex save or take a –10-foot circumstance penalty to its Speeds for 1 minute or until it Escapes (DC 35). On a critical failure, the creature is also clumsy 1 for the same duration.
**Smother** [one-action] **Requirements** The omox has a creature grabbed or restrained; **Effect** The demon flows over the creature, covering it in oozing acidic slime. The creature must succeed at a DC 32 Fortitude save or it becomes blinded and must hold its breath or begin suffocating. These effects last as long as the omox has the creature grabbed or restrained.
#### tomb-giant | Monster Core 2
Tomb Giant
Creature 12
Large Giant Humanoid
**Perception** +25; darkvision, lifesense (imprecise) 60 feet
**Languages** Common, Jotun, Necril
**Skills** Athletics +25, Medicine +25, Occultism +23, Religion +25, Stealth +21
**Str** +7, **Dex** +3, **Con** +6, **Int** +3, **Wis** +7, **Cha** +4
**Items** +1 striking scythe, black onyx gems worth 300 gp
**AC** 32; **Fort** +22, **Ref** +19, **Will** +25
**HP** 255, void healing; **Immunities** death effects
**Speed** 30 feet
**Melee** [one-action] scythe +27 (deadly d10, magical, reach 10 feet, trip), **Damage** 2d10+13 slashing
**Melee** [one-action] claw +26 (agile, reach 10 feet, unarmed), **Damage** 3d6+13 slashing plus dooming touch
**Ranged** [one-action] rock +24 (brutal, range increment 120 feet), **Damage** 3d8+13 bludgeoning
**Divine Innate Spells** DC 32; **5th** bind undead (x3), harm (x3)
**Rituals** DC 32; create undead
**Dooming Touch** (divine, void) The tomb giant’s claws carry the accursed power of their foul gods. A creature hit by the tomb giant’s claw Strike becomes doomed 1.
**Font of Death** [three-actions] (concentrate, unholy, void) The tomb giant turns the spiritual tide on a creature that has just died, temporarily transforming it into a volatile vessel powered by the Void. The tomb giant touches a creature that died within the past 24 hours, infusing its flesh and bone with void energy. Once during the next hour, the tomb giant can spend a single action (from any distance) to release this void from the corpse in an explosion that deals 10d8 void damage in a 15-foot burst (DC 32 basic Fortitude save); if not released before the end of the hour, the energy dissipates harmlessly. The tomb giant can’t use Font of Death while a previous corpse remains infused.
#### valkyrie | Monster Core 2
Valkyrie
Creature 12
Medium Aesir Monitor
**Perception** +22; darkvision
**Languages** Common, Jotun; ravenspeaker, truespeech
**Skills** Acrobatics +25, Athletics +25, Diplomacy +23, Intimidation +23, Religion +22
**Str** +7, **Dex** +5, **Con** +5, **Int** +3, **Wis** +4, **Cha** +5
**Items** +1 resilient breastplate, +1 striking returning spear
**Claimer of the Slain** (concentrate, divine) Valkyries can detect the souls of those recently slain in combat. A valkyrie can spend 10 minutes praying over the body of a creature who has been dead for no more than 12 hours, and if that creature is worthy of becoming an einherji, the valkyrie transforms that creature into an einherji.
**Ravenspeaker** (divine) Valkyries use ravens as servants and spies. They can speak with ravens, and they can have up to three raven servitors who follow their commands. Valkyries can constantly observe whatever their commanded ravens sense.
**AC** 33; **Fort** +24, **Ref** +20, **Will** +23
**HP** 215; **Resistances** electricity 15
**Reactive Strike** [reaction]
**Recall the Fallen** [reaction] (divine, healing) **Frequency** once per day; **Trigger** An allied creature within 60 feet who isn’t a construct or undead is reduced to 0 Hit Points, and their dying value is 2 or less; **Effect** The valkyrie restores 5d10 Hit Points to the target.
**Speed** 25 feet, fly 60 feet
**Melee** [one-action] spear +28 (magical), **Damage** 2d6+15 piercing plus 1d12 electricity
**Ranged** [one-action] spear +26 (magical, thrown 20 feet), **Damage** 2d6+15 piercing plus 1d12 electricity
**Divine Innate Spells** DC 29; **7th** interplanar teleport (self and mount only); **6th** heal, heroism; **5th** infuse vitality; **4th** status; **3rd** heroism, safe passage; **2nd** augury; **Constant (5th)** truespeech
**Storm of Battle** [two-actions] (divine, electricity) The valkyrie hurls their spear into the air, creating a massive storm in a 100-foot emanation. Spears of lightning rain down upon enemies in the area, dealing 4d12 electricity damage (DC 32 basic Reflex save).
#### adult-phase-dragon | Monster Core 2
Adult Phase Dragon
Creature 13
Huge Arcane Dragon
**Perception** +25; darkvision, scent (imprecise) 60 feet
**Languages** Common, Draconic
**Skills** Acrobatics +26, Arcana +27, Athletics +24, Diplomacy +25, Lore (any three specific locations) +29, Nature +23, Occultism +25, Religion +23
**Str** +5, **Dex** +7, **Con** +3, **Int** +8, **Wis** +6, **Cha** +5
**AC** 33; **Fort** +20, **Ref** +25, **Will** +24; +2 status to all saves vs. arcane
**HP** 180; **Immunities** immobilized, paralyzed, sleep
**Unerring Location** The dragon automatically attempts to counteract any teleportation effect that targets them (counteract rank 7th, counteract modifier +25). The dragon can choose to be affected normally instead. Other creatures targeted by the same effect remain affected normally.
**Shoo!** [reaction] (arcane, teleportation) **Trigger** An enemy within 25 feet damages the dragon; **Effect** The dragon teleports the creature up to 15 feet away. The destination must be on the ground and in a space with no hazards.
**Speed** 50 feet, fly 150 feet
**Melee** [one-action] jaws +26 (magical, reach 15 feet), **Damage** 3d12+12 piercing
**Melee** [one-action] claw +26 (agile, magical, reach 10 feet), **Damage** 3d8+12 slashing
**Melee** [one-action] tail +24 (magical, reach 10 feet), **Damage** 3d10+12 bludgeoning
**Arcane Innate Spells** DC 33; **6th** teleport; **5th** translocate; **4th** flicker, planar tether, translocate (at will); **Cantrips (7th)** detect magic, read aura; **Constant (7th)** know the way
**Dislocating Breath** [two-actions] (arcane, teleportation) The dragon exhales a swirl of energy that pulls creatures apart, dealing 12d6 force damage in a 40-foot cone (DC 33 basic Reflex save). The dragon can teleport any creature that fails its save, teleporting that creature up to 40 feet (or twice as far on a critical failure) in any direction. The destination must be on the ground and in a space with no hazards. The dragon can’t use Dislocating Breath again for 1d4 rounds.
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** Whenever they score a critical hit with a Strike, the dragon chooses to either recharge Dislocating Breath or regain an expended teleportation spell.
**Phase Jump** [one-action] (arcane, concentrate, teleportation) **Frequency** once per round; **Effect** The dragon teleports up to 75 feet. If they are airborne, they maintain their momentum, and do not fall at the end of their turn, even if they didn’t use an action to Fly.
**Portal Strike** [two-actions] (arcane, concentrate, manipulate, teleportation) The dragon momentarily opens a small portal and makes a claw Strike against a creature within 75 feet. The target is off-guard to the Strike.
#### cave-worm | Monster Core
Cave Worm
Creature 13
Gargantuan Animal
**Perception** +20; darkvision, tremorsense (imprecise) 100 feet
**Skills** Athletics +30
**Str** +9, **Dex** –1, **Con** +7, **Int** –5, **Wis** –1, **Cha** –1
**AC** 32; **Fort** +28, **Ref** +21, **Will** +21
**HP** 270
**Inexorable** The cave worm recovers from the paralyzed, slowed, and stunned conditions at the end of its turn. It’s also immune to penalties to its Speeds and the immobilized condition, and it ignores difficult terrain and greater difficult terrain.
**Slough Skin** [reaction] **Frequency** once per day; **Trigger** The cave worm would be affected by a condition or adverse effect (such as cursed metamorphosis); **Effect** The cave worm negates the triggering condition or effect by sloughing an outer layer of its skin. Effects from artifacts, deities, or a similarly powerful source can’t be avoided in this way.
**Speed** 40 feet, burrow 40 feet, swim 20 feet
**Melee** [one-action] jaws +28 (deadly 2d10, reach 15 feet), **Damage** 3d10+15 piercing plus Improved Grab
**Melee** [one-action] stinger +28 (agile, poison, reach 15 feet), **Damage** 2d12+15 piercing plus cave worm venom
**Melee** [one-action] body +26 (reach 15 feet), **Damage** 1d10+13 bludgeoning
**Ranged** [one-action] regurgitate +26 (brutal, range increment 60 feet), **Damage** varies (see ability)
**Cave Worm Venom** (poison) **Saving Throw** DC 32 Fortitude; **Maximum Duration** 6 rounds; **Stage 1** 5d6 poison damage and enfeebled 2 (1 round); **Stage 2** 6d6 poison damage, and enfeebled 2 (1 round); **Stage 3** 8d6 poison damage and enfeebled 2 (1 round)
**Fast Swallow** [reaction] **Trigger** The cave worm Grabs a creature; **Effect** The worm uses Swallow Whole.
**Regurgitate** The cave worm can violently regurgitate a creature or boulder it has swallowed to make a ranged Strike. The Strike deals bludgeoning damage depending on the size of the projectile: Tiny deals 2d6+13, Small 3d6+13, Medium 4d6+13, Large 5d6+13, and Huge 6d6+13. A regurgitated creature takes falling damage from the height of the target or from 20 feet, whichever is greater. Boulders occupy space in the worm’s stomach as a creature of equivalent size, and cave worms often have several boulders swallowed. A cave worm can use a single action to swallow a new boulder.
**Rock Tunneler** A cave worm can burrow through solid stone at a Speed of 20 feet. It can leave a tunnel if it desires, and it usually does.
**Swallow Whole** [one-action] (attack) Huge, 3d6+9 bludgeoning, Rupture 24
**Thrash** [two-actions] The worm attempts one Strike against each creature in its reach. It can Strike up to once with its jaws, up to once with its stinger, and any number of times with its body. Each attack counts toward the worm’s multiple attack penalty, but the multiple attack penalty doesn’t increase until after it makes all the attacks.
#### hero-hunter | NPC Core
Hero Hunter
Creature 13
Medium Human Humanoid
**Perception** +25
**Languages** Common
**Skills** Acrobatics +23, Athletics +26, Crafting +24, Deception +19, Nature +21, Stealth +27, Survival +25 (+29 to Track)
**Str** +5, **Dex** +4, **Con** +3, **Int** +3 **Wis** +2, **Cha** +0
**Items** +1 striking greataxe, +1 striking hand crossbow (20 bolts), +1 resilient studded leather
**Prepared Trapper** A hero hunter carries the materials to Craft two alarm snares, two grasping snares, one snagging hook snare, and one stunning snare. The hero hunter replenishes any used supplies each time they make their daily preparations.
**AC** 33; **Fort** +22, **Ref** +25, **Will** +21
**HP** 230
**Nimble Dodge** [reaction] **Trigger** The hero hunter is targeted with a melee or ranged attack by an attacker they can see; **Effect** The hero hunter gains a +2 circumstance bonus to AC against the triggering attack.
**Reactive Strike** [reaction]
**Speed** 25 feet, climb 10 feet
**Melee** [one-action] greataxe +27 (magical, sweep), **Damage** 2d12+13 slashing plus hunter’s precision
**Melee** [one-action] fist +26 (agile, nonlethal, unarmed), **Damage** 1d4+13 bludgeoning plus hunter’s precision
**Ranged** [one-action] hand crossbow +26 (magical, range increment 60 feet, reload 1), **Damage** 2d6+8 piercing plus hunter’s precision
**Deadly Snares** [three-actions] (manipulate) The hero hunter Crafts a snare that would normally take 1 minute or less to Craft. The Stealth DC to locate the snare and DC to disable it with Thievery are equal to the hero hunter’s Crafting DC if it’s higher than the snare’s DC.
**Felling Shot** [one-action] The hero hunter makes a ranged Strike. If it hits and deals damage to a flying target, the target falls up to 120 feet but takes no damage from the fall. The creature can’t Fly, Leap, levitate or otherwise leave the ground until the end of the hero hunter’s next turn.
**Hunter’s Precision** [one-action] (stance) The hero hunter knows how to hunt and kill any game. While in this stance, all the hero hunter’s Strikes deal an additional 2d8 precision damage, and the range increment for their ranged weapon Strikes is 20 feet longer than normal. If the hunter gets a critical hit with a weapon Strike, the target also takes 2d6 persistent bleed damage.
#### juggernaut | NPC Core
Juggernaut
Creature 13
Rare Large Human Humanoid
**Perception** +21; darkvision
**Languages** Common
**Skills** Athletics +27, Crafting +26, Intimidation +26, Engineering Lore +24
**Str** +8, **Dex** +3, **Con** +4, **Int** +2, **Wis** +2, **Cha** +2
**Items** artisan’s toolkit (blacksmithing), juggernaut armor, repair toolkit
**Integrated Weapon** A juggernaut’s armor includes one integrated melee weapon, such as a diamond-tipped rotary saw blade, massive pneumatic drill, or heavy spiked gauntlet. The specifics don’t change the damage dealt by its Strikes, but determines whether it deals bludgeoning, piercing, or slashing damage. A juggernaut with tools and a workshop can spend 2 hours to swap their armor’s integrated weapon.
**Power Source** Juggernaut armor requires a power source built into the armor—such as a steam boiler, or alchemical reservoir. This determines a damage type—cold, electricity, fire, or poison—for certain abilities.
**AC** 33; **Fort** +25, **Ref** +19, **Will** +21
**HP** 250; **Resistances** galvanized plating
**Galvanized Plating** The juggernaut has resistance 10 to the damage type of the armor’s power source.
**Self-Destruct** [reaction] **Trigger** The juggernaut is reduced to 0 Hit Points; **Effect** The juggernaut collapses and their armor emits a steady ticking sound. At the beginning of what would have been the juggernaut’s next turn, the armor’s power source explodes, destroying it completely and dealing 10d6 damage in a 30-foot emanation with a DC 33 basic Reflex save. The explosion deals the damage type of the armor’s power source. An adjacent creature can cancel the self-destruct sequence by succeeding at a DC 31 Thievery check to Disable a Device.
**Speed** 20 feet
**Melee** [one-action] integrated weapon +27, **Damage** 3d8+12 and see integrated weapon
**Melee** [one-action] plated fist +27, **Damage** 3d4+14 bludgeoning
**Energy Projector** [two-actions] (alchemical) A juggernaut carries a powerful cannon-like projectile weapon that requires two hands to wield and deals 14d6 damage to all creatures in its area with a DC 31 basic save; the damage type, area, and save are based on the armor’s power source, as listed below. Once activated, Energy Projector can’t be used again for 1d4 rounds.
Cold 30-foot cone of cold (Reflex)
Electricity 60-foot line of electricity (Reflex)
Fire 30-foot cone of fire (Reflex)
Poison 30-foot cone of poison gas (Fortitude)
**Jump Jets** [one-action] (alchemical) The juggernaut gains a Fly speed of 15 feet until the end of their current turn. If the juggernaut isn’t on solid ground when they lose their fly Speed, they fall. After the effect ends, the juggernaut can’t use Jump Jets again for 1 round.
**Trample** [three-actions] Medium or smaller, plated fist, DC 33
#### skeletal-titan | Monster Core 2
Skeletal Titan
Creature 13
Gargantuan Mindless Skeleton Undead Unholy
**Perception** +19; darkvision
**Skills** Athletics +28
**Str** +9, **Dex** +3, **Con** +4, **Int** –5, **Wis** +2, **Cha** –1
**AC** 33; **Fort** +23, **Ref** +24, **Will** +21
**HP** 210, void healing; **Immunities** bleed, death effects, disease, mental, paralyzed, poison, unconscious; **Resistances** cold 10, electricity 10, fire 10, piercing 15, slashing 15
**Speed** 40 feet, fly 20 feet
**Melee** [one-action] mountain sword +26 (reach 20 feet), **Damage** 3d12+13 bludgeoning
**Melee** [one-action] claw +26 (agile, reach 15 feet), **Damage** 3d8+13 slashing
**Melee** [one-action] foot +26 (reach 15 feet), **Damage** 3d8+13 bludgeoning
**Ranged** [one-action] bone +24 (brutal, range increment 60 feet), **Damage** 2d10+13 bludgeoning plus bone debris
**Divine Innate Spells** DC 31; **Constant (7th)** fly
**Bone Debris** The bones a skeletal titan throws are large enough to clutter the battlefield. When the skeletal titan hits a creature with a bone attack, the projectile becomes difficult terrain in the square the creature occupies (or, if the creature occupies more than one square, one square it occupies of the titan’s choice). If the titan misses with a bone attack, instead a random square adjacent to the creature becomes difficult terrain.
**Mountain Slam** [three-actions] The skeletal titan slams its mountain sword into the ground. The shock wave reverberates, dealing 3d12+13 bludgeoning damage to all creatures in a 20-foot line (DC 33 basic Reflex save). A creature that fails its save is also knocked prone.
**Trample** [three-actions] Huge or smaller, foot, DC 33
#### thanadaemon-death-daemon | Monster Core 2
Thanadaemon (Death Daemon)
Creature 13
Medium Daemon Fiend Unholy
**Perception** +26; darkvision, truesight
**Languages** Common, Daemonic; telepathy 100 feet
**Skills** Arcana +22, Deception +26, Intimidation +26, Religion +22, Styx Lore +24
**Str** +6, **Dex** +6, **Con** +4, **Int** +3, **Wis** +5, **Cha** +7
**Items** +1 striking bo staff, soul gem (2)
**AC** 34; **Fort** +21, **Ref** +23, **Will** +26; +1 status to all saves vs. magic
**HP** 270; **Immunities** death effects; **Weaknesses** holy 10
**Terrifying Gaze** (aura, divine, emotion, fear, mental, visual) 30 feet. When a creature ends its turn in the aura, it must attempt a DC 30 Will save. If the creature fails, it becomes frightened 2. The creature is then temporarily immune to terrifying gaze (but not Focus Gaze) for 24 hours.
**Speed** 25 feet, fly 25 feet
**Melee** [one-action] bo staff +28 (magical, parry, reach 10 feet, trip, unholy), **Damage** 2d8+16 bludgeoning plus 1d6 void and draining strike
**Melee** [one-action] claw +27 (agile, finesse, magical, unholy), **Damage** 3d6+17 slashing plus draining strike
**Divine Innate Spells** DC 34; **7th** execute, interplanar teleport (at will; self plus skiff and passengers only; Astral, Ethereal, and unholy planes only), teleport; **6th** slow, vampiric exsanguination (x2); **5th** translocate; **4th** translocate (at will); **Constant (7th)** truesight
**Rituals** DC 34; create undead
**Draining Strike** (divine) When a thanadaemon damages a living creature with a melee Strike, the creature must succeed at a DC 33 Fortitude save or become drained 1. Further damage dealt by the thanadaemon increases the drained condition value by 1 on a failed save, to a maximum of drained 4.
**Focus Gaze** [one-action] (concentrate, divine, fear, visual) The thanadaemon glares at a single creature they can see within 30 feet. The target must immediately attempt a DC 33 Will save against the thanadaemon’s terrifying gaze. If the target was already frightened, a failed save causes it to become fleeing for 1d4 rounds; this second effect has the incapacitation trait. After attempting its save, the creature is temporarily immune to this ability until the start of the thanadaemon’s next turn.
**Soul Crush** [two-actions] (manipulate) **Requirements** The thanadaemon has a soul gem; **Effect** The thanadaemon crushes the soul gem in one hand and gains fast healing 15 for 1 minute.
#### tide-giant | Monster Core 2
Tide Giant
Creature 13
Large Amphibious Giant Humanoid Water
**Perception** +21; low-light vision
**Languages** Common, Jotun
**Skills** Athletics +27, Nature +21, Survival +23
**Str** +8, **Dex** +6, **Con** +6, **Int** +0, **Wis** +4, **Cha** +2
**Items** +1 striking returning trident
**AC** 33; **Fort** +23, **Ref** +25, **Will** +21
**HP** 250; **Resistances** fire 10
**Cloak of High Tide** (aura, primal, water) 10 feet. Elemental water magic ebbs and flows into a tide giant. At the start of each of the giant’s turns in combat, their cloak of high tide automatically activates if it’s inactive or ends if it’s already active. Any creature other than a tide giant that enters or starts its turn in the aura while it’s active regains 5 HP; this is a healing vitality effect, and a creature can benefit from it only once per round. When active, the cloak appears as a magical, flowing cloak of seafoam that billows from the tidal giant’s shoulders and the back of their limbs. The cloak is inactive when the tide giant isn’t in combat.
**Speed** 30 feet, swim 50 feet
**Melee** [one-action] trident +28 (magical, reach 10 feet), **Damage** 2d8+14 piercing
**Melee** [one-action] fist +27 (agile, nonlethal, reach 10 feet, unarmed), **Damage** 2d4+14 bludgeoning
**Ranged** [one-action] trident +26 (magical, thrown 20 feet), **Damage** 2d8+14 piercing
**Primal Innate Spells** DC 33; **5th** control water
**Blood Tide** [two-actions] (primal, water) The tide giant Swims, or Swims twice if their cloak of high tide is active. Holding out their trident, they slash those they pass, dealing 2d8 piercing damage and 2d6 persistent bleed damage (DC 24 basic Reflex save) to each enemy the giant moves within 10 feet of during their movement. Each creature can be affected only once during a single use of Blood Tide.
**Tine and Tide** [two-actions] (primal, water) A wave blasts from the giant’s trident in a 15-foot cone or a 5-foot burst within 100 feet. If the giant’s cloak of high tide is active, this is a 30-foot cone or a 10-foot burst. Each creature in the area takes 9d8 bludgeoning damage with a DC 33 basic Reflex save.
#### adult-cinder-dragon | Monster Core 2
Adult Cinder Dragon
Creature 14
Huge Dragon Fire Primal
**Perception** +26; darkvision, scent (imprecise) 60 feet, smoke vision
**Languages** Common, Draconic, Pyric
**Skills** Acrobatics +23, Athletics +29, Diplomacy +25, Intimidation +27, Nature +26, Stealth +23
**Str** +8, **Dex** +2, **Con** +6, **Int** +3, **Wis** +4, **Cha** +5
**Smoke Vision** Smoke doesn’t impair a cinder dragon’s vision; they ignore the concealed condition from smoke.
**AC** 35; **Fort** +27, **Ref** +23, **Will** +25; +2 status to all saves vs. primal
**HP** 310; **Immunities** fire, paralyzed, sleep; **Weaknesses** cold 15
**Dragon Heat** (aura, fire, primal) 5 feet, 3d6 fire damage (DC 30 basic Reflex save)
**Frightful Presence** (aura, emotion, fear, mental) 90 feet, DC 32
**Boiling Blood** [reaction] (fire) **Trigger** The dragon is critically hit with a melee attack; **Effect** The dragon’s superheated blood spills onto the attacker. The target takes 8d6 fire damage (DC 34 basic Reflex save).
**Reactive Strike** [reaction] Jaws only.
**Speed** 50 feet, fly 150 feet
**Melee** [one-action] jaws +29 (fire, magical, reach 15 feet), **Damage** 3d12+12 piercing plus 1d8 persistent fire
**Melee** [one-action] horn +27 (magical, reach 20 feet), **Damage** 3d12+16 piercing
**Melee** [one-action] claw +29 (agile, magical, reach 10 feet), **Damage** 3d10+12 slashing
**Melee** [one-action] tail +27 (magical, reach 20 feet), **Damage** 3d12+12 bludgeoning
**Melee** [one-action] wing +27 (agile, magical, reach 15 feet), **Damage** 3d8+12 slashing
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one wing Strike in any order.
**Draconic Momentum** The dragon recharges their Pyre Breath whenever they score a critical hit with a Strike.
**Pyre Breath** [two-actions] (fire, primal) The dragon breathes a blast of flame that deals 13d6 fire damage in a 50-foot cone (DC 34 basic Reflex save). Creatures that critically fail their save catch fire, taking 2d6 persistent fire damage. The area then fills with black smoke for 1 minute. This has the effects of mist, except it fills the cone’s area. The dragon can’t use Pyre Breath again for 1d4 rounds.
**Stoke the Flames** [one-action] (fire, primal) The dragon intensifies nearby fires. Every foe within 60 feet that is taking persistent fire damage takes 4d6 fire damage.
#### adult-rune-dragon | Monster Core 2
Adult Rune Dragon
Creature 14
Huge Arcane Dragon
**Perception** +27; darkvision, magic sense (imprecise) 60 feet, scent (imprecise) 60 feet
**Languages** Common, Draconic, seven additional common languages
**Skills** Acrobatics +25, Arcana +29, Athletics +27, Crafting +27, Diplomacy +25, Linguistics Lore +27, Performance +27, Rune Lore +29, Society +25, Survival +25
**Str** +6, **Dex** +6, **Con** +7, **Int** +8, **Wis** +6, **Cha** +4
**Items** 3 common runes of 9th level or lower etched upon their scales
**Magic Sense** (arcane) The rune dragon is aware of any active magical abilities and effects within the listed range. When the dragon Seeks, it gains the benefits of a 4th-rank detect magic spell within the listed range (in addition to the normal benefits of Seeking).
**Runic Scales** The rune dragon’s scales function as runestones. The rune dragon can’t use the effects or abilities of the runes etched on its scales, but they can transfer these runes to appropriate objects. Transferring a rune to or from an item in this way requires 1 minute, during which the dragon is off-guard. The process is automatic and doesn’t require a check, but if the dragon stops or is interrupted in this process, the rune is destroyed. A rune dragon can have any number of runes etched on its scales, though they typically have only a handful of runes etched on their scales at a time.
**AC** 36; **Fort** +25, **Ref** +23, **Will** +27; +2 status to all saves vs. arcane
**HP** 255; **Immunities** paralyzed, Shifting Runes, sleep
**Canceling Rune** [reaction] (arcane) **Trigger** The dragon is the target of a spell that requires a saving throw; **Effect** The dragon attempts to unmake the spell’s foundational runes. They attempt to counteract the spell (counteract rank 7th, counteract modifier +26). If successful, the dragon is unaffected by the spell; other subjects are affected by the spell normally. The dragon can’t use Canceling Rune again for 1d4 rounds.
**Retributive Rune** [reaction] **Trigger** A creature within 15 feet damages the rune dragon; **Effect** With a burst of runic magic, the rune dragon uses their detonating rune ability on the triggering creature and immediately causes the rune to detonate if it didn’t automatically do so.
**Speed** 70 feet, fly 140 feet
**Melee** [one-action] jaws +28 (magical, reach 15 feet), **Damage** 3d8+14 piercing plus detonating rune
**Melee** [one-action] claw +28 (agile, magical, reach 10 feet), **Damage** 3d6+14 slashing plus detonating rune
**Melee** [one-action] tail +26 (magical, reach 20 feet), **Damage** 3d10+14 bludgeoning plus Improved Push 10 feet
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Runic Breath whenever they score a critical hit with a Strike.
**Detonating Rune** The rune dragon’s Strikes and abilities can leave a detonating rune on their targets. If a creature would receive a detonating rune while they already have one, instead of adding another rune, their current detonating rune activates, dealing 5d6 damage to the target and expending the rune. The detonating rune’s damage type matches the dragon’s current Shifting Rune. A creature can use an Interact action to remove the rune. Detonating runes fade after 1 minute if not detonated.
**Entangling Rune** [one-action] (arcane) The rune dragon creates a large trapping rune in a 10-foot burst within 60 feet. A creature other than the dragon that enters a trapped area or ends their turn in the trapped area activates the rune, causing it to entangle them. That creature must succeed at a DC 34 Reflex save or become immobilized for 1 minute or until it Escapes. The rune can trap only a single creature at a time. The rune vanishes either when a creature succeeds against the rune, when a creature successfully Escapes the rune, or after 1 minute. A creature adjacent to the rune can use an Interact action to remove the rune.
**Runic Breath** [two-actions] (arcane) The dragon launches hundreds of exploding runes that detonate upon impact, dealing 12d6 damage in a 40-foot cone (DC 34 basic Reflex save). The damage type of this ability is determined by Shifting Rune. Creatures who fail the save are also affected by detonating rune. The dragon can’t use Runic Breath again for 1d4 rounds.
**Shifting Runes** [one-action] The rune dragon chooses between acid, cold, electricity, fire, or sonic damage. The runes etched upon the dragon shift, forming runes of that energy on its scales. The dragon gains immunity to that damage type, and their detonating runes and Runic Breath deal that damage type. Anyone trained in Arcana can immediately recognize the energy type of the etched rune without a check.
#### curse-monger | NPC Core
Curse Monger
Creature 14
Rare Medium Human Humanoid
**Perception** +23
**Languages** Aklo, Chthonian, Common, Daemonic, Fey
**Skills** Arcana +25, Deception +25, Intimidation + 23, Occultism +29, Stealth +24
**Str** +1, **Dex** +5, **Con** +3, **Int** +8, **Wis** +4, **Cha** +4
**Items** +1 resilient explorer’s clothing, +1 striking wounding sickle, scroll of fly
**Incurable Curse** (curse) The curse monger is permanently clumsy 1, drained 1, enfeebled 1, or stupefied 1 by a curse that can’t be removed from them in any way. The GM chooses the condition and decides whether the curse is arcane, divine, occult, or primal.
**AC** 35; **Fort** +23, **Ref** +25, **Will** +26; –2 to all saves vs. curses
**HP** 230
**Cursed Aura** (aura, curse, occult) 30 feet. The very earth and air around the curse monger are poisoned by the curses that burden their soul. Any creature who enters or starts their turn in the aura must succeed at a DC 31 Will save or be doomed 1 (or doomed 2 on a critical failure). Regardless of the result of its save, the creature is then temporarily immune for 1 hour.
**Speed** 25 feet
**Melee** [one-action] sickle +25 (agile, finesse, magical, trip), **Damage** 2d4+13 slashing plus 1d6 persistent bleed
**Melee** [one-action] fist +24 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+13 bludgeoning
**Occult Spontaneous Spells** DC 37, attack +29; **7th** (3 slots) cursed metamorphosis, dominate, possession; **6th** (3 slots) never mind, phantasmal calamity, spellwrack; **5th** (3 slots) false vision, mariner’s curse, wave of despair; **4th** (3 slots) blood vendetta, outcast’s curse, vision of death; **3rd** (3 slots) hypercognition, slow, mind reading; **2nd** (3 slots) darkness, laughing fit, paranoia; **1st** (3 slots) bane, fear, ill omen; **Cantrips (7th)** daze, figment, telekinetic hand, message, void warp
**Share Burden** [one-action] (concentrate, curse) The curse monger shares their awful burden with one creature they can see within 120 feet. The target must succeed at a DC 37 Will save or be afflicted with the same condition as the curse monger’s incurable curse for 24 hours. On a critical failure, the curse’s value is 2. The curse lasts for 24 hours but can be removed (unlike the incurable curse), and ends if the curse monger dies. This action has the same tradition trait as incurable curse.
#### graveknight-warmaster | Monster Core 2
Graveknight Warmaster
Creature 14
Uncommon Medium Undead Unholy
**Perception** +26; darkvision
**Languages** Common, Necril
**Skills** Athletics +28, Deception +26, Intimidation +28, Religion +24, Society +25, Warfare Lore +27
**Str** +8, **Dex** +4, **Con** +5, **Int** +3, **Wis** +4, **Cha** +6
**Items** +1 resilient full plate, heavy crossbow (20 bolts), war flail
**AC** 37; **Fort** +27, **Ref** +24, **Will** +24
**HP** 255, rejuvenation, void healing; **Immunities** bleed, death effects, disease, electricity, paralyzed, poison, unconscious
**Hungry Armor** A creature that Strikes a graveknight warmaster with a melee weapon must succeed at a DC 31 Reflex save or be disarmed of that weapon. If the creature critically fails, the weapon ends up in the graveknight’s space. A creature that hits a graveknight warmaster with an unarmed attack must succeed at a DC 31 Reflex save or become grabbed by the graveknight until the end of its next turn, when it Escapes, or when the graveknight moves, whichever comes first.
**Sacrilegious Aura** (aura, divine, void) 30 feet. When a creature in the aura uses a vitality spell or ability, the graveknight automatically attempts to counteract it, with a +23 counteract modifier.
**Reactive Strike** [reaction]
**Speed** 25 feet
**Melee** [one-action] war flail +29 (disarm, electricity, magical, sweep, trip), **Damage** 3d10+14 bludgeoning plus 1d6 electricity
**Melee** [one-action] fist +29 (agile, electricity, magical), **Damage** 3d6+14 bludgeoning plus 1d6 electricity
**Ranged** [one-action] heavy crossbow +25 (electricity, magical, range increment 120 feet, reload 2), **Damage** 3d10+6 piercing plus 1d6 electricity
**Devastating Blast** [two-actions] (arcane, electricity) The graveknight unleashes a 30-foot cone of energy. Creatures in the area take 8d12 electricity area damage with a basic DC 34 Reflex save. The graveknight can use this ability once every 1d4 rounds.
**Exemplar of Violence** [two-actions] (visual) **Frequency** once per round; **Effect** The graveknight attempts a Strike as their armor flashes with sinister power that spurs allies to violence. After the Strike, allies who can see the graveknight can use a reaction to Step or Stride, but they must end this movement in a space adjacent to an enemy. One ally of the graveknight’s choice can instead use a reaction to Strike.
**Graveknight’s Curse** (arcane, curse) Wearing graveknight armor is very risky, for the graveknight’s essence inevitably kills the host, transforming their flesh into the graveknight’s new body. Removing the curse allows a character to remove the armor, but if they ever wear the armor again, the curse returns. If the wearer dies from another cause while wearing the armor, or if the graveknight’s rejuvenation completes before the wearer dies from the curse, the wearer immediately progresses to stage 3.
This curse affects anyone who wears a graveknight’s armor for at least 1 hour; **Saving Throw** DC 39 Will save; **Onset** 1 hour; **Stage 1** doomed 1 and can’t remove armor (1 day); **Stage 2** doomed 2, –10-foot status penalty to Speeds, and can’t remove armor (1 day); **Stage 3** dies and transforms into the armor’s graveknight.
**Phantom Mount** [three-actions] (arcane, summon) The graveknight summons a supernatural mount, as marvelous mount heightened to 7th rank. The steed has AC 34, Fort +23, Ref +20, Will +20, and 85 Hit Points. If the steed is destroyed, the graveknight must wait 1 hour before using this ability again.
**Ruinous Weapons** Any weapon or unarmed attack the graveknight uses gains the effects of a +1 greater striking weapon and a greater shock weapon rune.
#### siegebreaker | NPC Core
Siegebreaker
Creature 14
Medium Human Humanoid
**Perception** +24
**Languages** Common
**Skills** Acrobatics +25, Athletics +23, Crafting +27 (+31 to Craft alchemical items), Engineering Lore +29, Siege Lore +29, Stealth +25, Thievery +23
**Str** +2, **Dex** +5, **Con** +4, **Int** +5, **Wis** +2, **Cha** +0
**Items** alchemist’s toolkit, formula book, +2 striking light mace, +1 resilient leather armor
**Alchemical Grenades** A siegebreaker carries 15 alchemical grenades that deal either acid, cold, or fire damage plus 10 persistent damage and 10 splash damage of the same type (typically five of each damage type). They replenish these grenades each day.
**AC** 34; **Fort** +25, **Ref** +28, **Will** +23
**HP** 300; **Resistances** alchemical items 10
**Explosive Compounds** When an attacker scores a critical hit against the siegebreaker, one of the siegebreaker’s alchemical grenades bursts. The GM determines the grenade randomly. The siegebreaker takes damage from the grenade as though they were hit by the grenade (applying their resistance normally), and any creature in a 10-foot emanation takes the splash damage.
**Speed** 25 feet
**Melee** [one-action] light mace +27 (agile, finesse, magical, shove), **Damage** 2d4+18 bludgeoning
**Melee** [one-action] fist +25 (agile, finesse, nonlethal, unarmed), **Damage** 1d4+18 bludgeoning
**Ranged** [one-action] alchemical grenade +27 (range increment 60 feet, splash), **Damage** 3d6 acid, cold, or fire plus 10 persistent damage and 10 splash damage of the same type
**Expanded Splash** The siegebreaker’s grenades deal splash damage in a 10-foot radius.
**Quick Grenadier** [one-action] The siegebreaker Interacts to draw a grenade, then Strikes with it.
**The Wall Must Fall** (exploration) **Requirements** The siegebreaker is at the base of a fortified wall; **Effect** The siegebreaker has studied for years to gain exact knowledge of how to combine the alchemical ingredients in their grenades to exponentially multiply their power, creating a terrifying siege-ender bomb that can break open a city wall. The siegebreaker spends 10 minutes combining the ingredients from 9 different alchemical grenades of their choice. The siegebreaker then sets a fuse timer up to 1 minute long. When time’s up, the bomb explodes in a concentrated 20-foot burst, dealing 20d6 acid, cold, or fire damage that ignores up to 10 Hardness of structures. Any creature in the area can reduce the damage they take with a DC 37 basic Reflex save.
#### adult-requiem-dragon | Monster Core 2
Adult Requiem Dragon
Creature 15
Huge Divine Dragon
**Perception** +29; darkvision, lifesense 90 feet, scent (imprecise) 60 feet, status sight
**Languages** Chthonian, Common, Daemonic, Draconic, Empyrean, Requian
**Skills** Acrobatics +25, Athletics +30, Diplomacy +27, Medicine +33, Religion +30, River of Souls Lore +27
**Str** +8, **Dex** +5, **Con** +6, **Int** +5, **Wis** +8, **Cha** +6
**Soul Journey** (divine, exploration) The dragon spends 1 hour traveling through planar channels to reach the afterlife, and then reaches any point in it. This has the effects of interplanar teleport, except that the dragon can arrive precisely where they like on any major plane.
**Status Sight** The requiem dragon automatically knows the Hit Points of all creatures they can see.
**AC** 36; **Fort** +26, **Ref** +23, **Will** +29
**HP** 270; **Immunities** death effects, paralyzed, sleep
**Soul Anchor** [reaction] (divine) **Trigger** A creature within 60 feet would drop to 0 Hit Points; **Effect** The dragon anchors the triggering creature’s soul to its body. The creature remains at 1 Hit Point, becomes doomed 2, and gains fast healing equal to the dragon’s level for 1 minute. The creature becomes temporarily immune to further Soul Anchor usages for 24 hours.
**Withhold Death** [reaction] (divine) **Trigger** The dragon is critically hit by an attack; **Effect** The dragon resists the loosening of its own soul, preventing some of the damage. The dragon gains resistance 15 to all damage against the triggering attack.
**Speed** 50 feet, fly 150 feet, swim 50 feet
**Melee** [one-action] horn +30 (magical, reach 15 feet), **Damage** 3d10+12 piercing plus 2d8 spirit
**Melee** [one-action] claw +30 (agile, magical, reach 10 feet), **Damage** 3d6+12 slashing plus 2d8 spirit and Grab
**Melee** [one-action] tail +28 (magical, reach 20 feet), **Damage** 3d8+12 bludgeoning plus 2d8 spirit
**Divine Innate Spells** DC 33; **7th** heal (x2); **6th** heal (x3); **Cantrips (7th)** stabilize
**Dooming Breath** [two-actions] (divine, spirit) Soul energy erupts from the dragon’s mouth, dealing 12d8 spirit damage in a 90-foot line (DC 36 basic Reflex save). Undead creatures who fail the save must also succeed at a DC 30 Will save or become doomed 1. If the target is already doomed, the doomed value increases by 1 (to a maximum of doomed 4). The dragon can’t use Dooming Breath again for 1d4 rounds.
**Draconic Frenzy** [two-actions] The dragon makes two claw strikes and one tail strike in any order.
**Draconic Momentum** The dragon recharges their Dooming Breath whenever they score a critical hit with a Strike.
**Soul Shield** [two-actions] (concentrate, divine) **Frequency** once per day; **Effect** The requiem dragon uses their life essence to create a shield of spiritual energy around a creature within 60 feet. The shield creates a link between the dragon and the creature with the effects of share life except that the effect doesn’t end regardless of distance and remains for 1 hour. In addition, the creature gains resistance 5 to physical and spirit damage that applies to the half of damage it receives. The dragon can Dismiss the effect.
#### animated-colossus | Monster Core 2
Animated Colossus
Creature 15
Gargantuan Construct Mindless
**Perception** +23; darkvision
**Skills** Athletics +27
**Str** +9, **Dex** +2, **Con** +8, **Int** –5, **Wis** +0, **Cha** –5
**AC** 39 (35 when broken); construct armor; **Fort** +31, **Ref** +21, **Will** +19
**HP** 245; Hardness 15; **Immunities** bleed, death effects, disease, doomed, drained, fatigued, healing, mental, nonlethal attacks, paralyzed, poison, sickened, spirit, unconscious, vitality, void
**Construct Armor** Like a normal object, an animated colossus has Hardness. This Hardness reduces any damage the colossus takes by an amount equal to the Hardness. Once an animated colossus is reduced to fewer than half its Hit Points or immediately upon being damaged by a critical hit, its construct armor breaks, removing the Hardness and reducing its Armor Class to 35.
**Enormous** An animated colossus takes up a space of 6 squares by 6 squares (30 feet by 30 feet) and is 100 feet tall.
**Speed** 50 feet
**Melee** [one-action] fist +32 (magical, reach 30 feet), **Damage** 3d12+17 bludgeoning plus Improved Grab
**Melee** [one-action] foot +32 (agile, magical, reach 20 feet), **Damage** 3d8+17 bludgeoning
**Colossus’s Grasp** The colossus can Grab a creature using only one hand. It can move normally with a creature grabbed or restrained in its fist, carrying the creature along. If it has two creatures grabbed in this way, it can’t use its fist Strike.
**Constrict** [one-action] 3d12+11 bludgeoning, DC 36
**Trample** [three-actions] (attack) Huge or smaller, foot, DC 36
#### benthic-worm | Monster Core
Benthic Worm
Creature 15
Gargantuan Amphibious Animal
**Perception** +22; darkvision, tremorsense (imprecise) 100 feet
**Skills** Athletics +33, Stealth +20 (+25 in water)
**Str** +10, **Dex** –1, **Con** +8, **Int** –5, **Wis** –1, **Cha** –1
**AC** 35; **Fort** +32, **Ref** +20, **Will** +23
**HP** 320
**Inexorable** As cave worm.
**Slough Skin** [reaction] As cave worm.
**Speed** 40 feet, burrow 40 feet, swim 60 feet
**Melee** [one-action] jaws +31 (deadly 2d10, reach 15 feet), **Damage** 3d12+16 piercing plus Improved Grab
**Melee** [one-action] stinger +31 (agile, poison, reach 15 feet), **Damage** 4d6+16 piercing plus benthic worm venom
**Melee** [one-action] body +29 (reach 15 feet), **Damage** 2d8+14 bludgeoning
**Benthic Worm Venom** (poison) **Saving Throw** DC 37 Fortitude; **Maximum Duration** 6 rounds; **Stage 1** 3d6 poison damage and clumsy 2 (1 round); **Stage 2** 4d6 poison damage and clumsy 2 (1 round); **Stage 3** 6d6 poison damage and clumsy 2 (1 round)
**Fast Swallow** [reaction] **Trigger** The worm Grabs a creature; **Effect** The worm uses Swallow Whole.
**Swallow Whole** [one-action] (attack) Huge, 3d8+10 bludgeoning, Rupture 27
**Thrash** [two-actions] As cave worm.
**Breach** [two-actions] The benthic worm Swims up to its swim Speed, then Leaps vertically out of the water up to 30 feet, making a Strike against a creature at the apex of the jump (this lets it attack a creature within 45 feet of the water’s surface). After the Strike, the worm splashes back down. It can use Improved Grab on this Strike and follow it up with Fast Swallow.
#### grand-inquisitor | NPC Core
Grand Inquisitor
Creature 15
Medium Human Humanoid
**Perception** +28 (+31 to Sense Motive)
**Languages** Common
**Skills** Athletics +25, Deception +27, Diplomacy +30, Intimidation +30, Society +28
**Str** +5, **Dex** +2, **Con** +2, **Int** +3, **Wis** +5, **Cha** +4
**Items** +2 resilient full plate, +2 striking scimitar, +2 striking starknife
**AC** 38; **Fort** +26, **Ref** +20 (+23 vs. damaging effects), **Will** +28
**HP** 215
**Searching Gaze** (aura, emotion, fear, mental, visual) 30 feet. When an opponent ends its turn in the aura, it must attempt a DC 36 Will save or it becomes frightened 1 (frightened 2 on a critical failure), and the grand inquisitor learns its surface thoughts (and underlying motive on a critical failure).
**Symbol of Loyalty** (aura, emotion, mental, visual) 60 feet. Allies in the aura who are 14th level and lower and are loyal to the grand inquisitor’s cause get a +3 status bonus to Will saves.
**Reactive Strike** [reaction] If the grand inquisitor’s attack hits and this reaction was triggered by a frightened creature, the triggering action is disrupted.
**Speed** 25 feet
**Melee** [one-action] scimitar +30 (forceful, magical, sweep), **Damage** 2d6+15 slashing
**Melee** [one-action] starknife +30 (agile, deadly d6, finesse, magical, versatile S), **Damage** 2d4+15 piercing
**Melee** [one-action] fist +30 (agile, nonlethal, unarmed), **Damage** 1d4+15 bludgeoning
**Ranged** [one-action] starknife +27 (agile, deadly d6, magical, thrown 20 feet, versatile S), **Damage** 2d4+15 piercing
**Condemn** [one-action] (incapacitation, linguistic) The grand inquisitor Demoralizes. On a success, the target is stunned with a value equal to its frightened condition.
**I am the Law!** [two-actions] (auditory, linguistic) The grand inquisitor vows to bring down all the fury of a nation down upon their foes. Up to three lower-level allies within 60 feet of the grand inquisitor can use their reaction to Grapple, Strike, or Trip with a +2 status bonus.
**Twisting Fear** The grand inquisitor’s Strikes deal an extra 3d6 precision damage to frightened creatures.
#### jotund-troll | Monster Core 2
Jotund Troll
Creature 15
Rare Huge Giant Humanoid Mutant Troll Wood
**Perception** +26; darkvision
**Languages** Jotun
**Skills** Athletics +29, Intimidation +27
**Str** +8, **Dex** +4, **Con** +8, **Int** –1, **Wis** +6, **Cha** +4
**AC** 35, all-around vision; **Fort** +31, **Ref** +24, **Will** +23
**HP** 360, regeneration 40 (deactivated by electricity or fire); **Weaknesses** electricity 15, fire 15
**Head Regrowth** A jotund troll’s regeneration can regrow severed heads. After regaining Hit Points from regeneration, the jotund troll attempts a DC 8 flat check. On a success, one missing head is fully restored; on a critical success, two missing heads are fully restored. If a jotund troll loses their last remaining head, they die immediately.
**Reactive Heads** A jotund troll gains an extra reaction per round for each of their heads beyond the first, which they can use only to make Reactive Strikes with their jaws or to Fast Swallow. They can’t use more than 1 reaction for the same triggering action, even if a creature leaves several squares within their reach, and must use a different head for each Reactive Strike. Whenever one of the jotund troll’s heads is severed, the troll loses 1 of their extra reactions per round.
**Furious Roar** [reaction] **Trigger** The jotund troll takes electricity or fire damage; **Effect** The jotund troll uses their Cacophonous Roar and, if they’re aware of the damage’s source, can Stride toward it. If the jotund troll has persistent fire damage, they attempt a DC 15 flat check to remove it.
**Reactive Strike** [reaction]
**Speed** 30 feet, climb 20 feet
**Melee** [one-action] jaws +29 (reach 15 feet), **Damage** 3d12+14 piercing plus Grab
**Melee** [one-action] claw +29 (agile, reach 15 feet), **Damage** 3d10+14 slashing
**Cacophonous Roar** [one-action] (auditory, emotion, incapacitation, mental, occult, primal) The jotund troll roars from all their heads, mystically distorting the listener’s mind. Each non-troll creature in a 100-foot emanation must attempt a DC 34 Will save.
**Critical Success** The creature is unaffected and is temporarily immune for 24 hours.
**Success** The creature is stupefied 1 for 1 round.
**Failure** The creature is stupefied 2 for 1 round.
**Critical Failure** The creature is confused for 1 round.
**Fast Swallow** [reaction] **Trigger** The jotund troll Grabs a creature with their jaws; **Effect** The troll uses Swallow Whole.
**Ravenous Jaws** [two-actions] The jotund troll makes a number of jaws Strikes up to their number of heads, each against a different target. These attacks count toward the troll’s multiple attack penalty, but the penalty doesn’t increase until after the jotund troll makes all of these attacks.
**Rend** [one-action] claw
**Swallow Whole** [one-action] (attack) Medium, 3d12+8 bludgeoning, Rupture 36
#### lampad-queen | Monster Core 2
Lampad Queen
Creature 15
Uncommon Medium Earth Fey Nymph
**Perception** +27; darkvision
**Languages** Aklo, Common, Fey, Petran, Sakvroth; speak with stones
**Skills** Acrobatics +27, Athletics +28, Deception +31, Diplomacy +33, Intimidation +33, Nature +27, Occultism +27, Performance +29, Society +25, Stealth +27
**Str** +3, **Dex** +8, **Con** +7, **Int** +4, **Wis** +4, **Cha** +8
**Cavern Empathy** The lampad queen can use Diplomacy to Make an Impression on and make very simple Requests of subterranean animals, plants, and fungi, as well as stones.
**Tied to the Land** A lampad queen is intrinsically tied to a specific underground region, usually a cave system. As long as the queen is healthy, the environment is exceptionally resilient, allowing the lampad queen to automatically attempt to counteract spells and rituals that would harm the environment, such as blight, with a +30 counteract modifier and a counteract rank of 8. When the lampad queen becomes physically or psychologically unhealthy, however, their warded region eventually becomes twisted or unhealthy as well. In that case, restoring the lampad queen swiftly heals the entire region.
**AC** 38; **Fort** +26, **Ref** +29, **Will** +25
**HP** 235; **Weaknesses** cold iron 10
**Nymph’s Beauty** (aura, emotion, incapacitation, mental, primal, visual) 30 feet. Creatures that start their turn in the aura must succeed at a DC 33 Will save or be confused by the lampad queen’s unearthly beauty for 1 minute. While confused by this effect, the creature’s confused actions never include harming the lampad queen.
**Speed** 30 feet, climb 30 feet (on stone only)
**Melee** [one-action] earthen fist +29 (agile, finesse), **Damage** 3d10+9 bludgeoning plus 1d6 mental
**Ranged** [one-action] light wisp +29 (magical, range increment 60 feet), **Damage** 2d8+9 mental plus 2d6 fire and 2d6 vitality
**Primal Prepared Spells** DC 38; **8th** earthquake, summon plant or fungus; **7th** energy aegis, regenerate, volcanic eruption; **6th** mountain resilience, petrify, slow; **5th** impaling spike, magic passage, wall of stone; **4th** fly, resist energy, unfettered movement; **3rd** earthbind (x2), haste; **2nd** animal messenger, enlarge, revealing light; **1st** ant haul, fleet step, gust of wind; **Cantrips (8th)** detect magic, electric arc, guidance, prestidigitation, stabilize
**Primal Innate Spells** DC 38; **8th** pummeling rubble; **7th** heal; **4th** shape stone; **3rd** one with stone (at will); **2nd** revealing light; **Cantrips (8th)** light; **Constant (6th)** speak with stones
**Change Shape** [one-action] (polymorph, primal) Lampad queens can transform between their original form, which looks much like a typical nymph of their kind, and any Small or Medium humanoid form, typically choosing a version of their natural form that more closely resembles a humanoid.
**Despairing Weep** [one-action] (auditory, emotion, mental, primal) **Frequency** once per round; **Effect** The lampad queen begins a heart-wrenching fit of weeping, inspiring sympathetic sobbing in nearby creatures. Every non-lampad creature within 120 feet who hears the lampad’s weeping must succeed at a DC 36 Will save with the effects of wave of despair.
**Focus Beauty** [one-action] (emotion, incapacitation, mental, primal, visual) The lampad queen focuses their beauty upon a target within their aura. The creature must attempt a DC 33 Will save. On a failure, it’s affected as if by the queen’s nymph beauty aura; if it was already affected by the aura, the conflicting emotions from the lampad queen’s beauty intensify, causing the target to no longer get a flat check to end the confusion when it takes damage. The lampad queen can use a single action, which has the concentrate trait, to focus the emotions of a confused creature toward a particular emotion, causing it to spend its next turn sobbing uncontrollably, fawning over the lampad queen, or otherwise performing no actions beyond experiencing its emotions. Regardless of the save, the target is temporarily immune to Focus Beauty until the start of the lampad queen’s next turn.
**Inspiration** [three-actions] (emotion, mental, primal) A lampad queen can inspire a single intelligent creature by giving that creature a token of their favor, typically a lock of their hair. As long as the creature carries the token and remains in good standing with the lampad queen, the creature gains a +1 status bonus to all Crafting checks, Performance checks, and Will saves. If a lampad queen grants their Inspiration to a bard and they’re that bard’s muse, the bard gains an additional benefit depending on their muse theme: for lore muse, the bard also gains a +1 status bonus to all Lore checks; for maestro muse, the status bonus to Performance checks increases to +2 for the purpose of determining the effects of compositions; for polymath muse, the bard gains a +4 status bonus to untrained skill checks; and for all other muses, the Will save bonus increases to +2 against fey.
#### ancient-whisper-dragon | Monster Core 2
Ancient Whisper Dragon
Creature 16
Uncommon Huge Dragon Occult
**Perception** +28 (+30 to Sense Motive); darkvision, scent (imprecise) 60 feet
**Languages** Common, Draconic, Empyrean, Fey; telepathy 100 feet
**Skills** Acrobatics +27, Athletics +29, Deception +28, Diplomacy +30, Intimidation +28, Occultism +31, Society +35, Stealth +29, Underworld Lore +35
**Str** +7, **Dex** +5, **Con** +6, **Int** +9, **Wis** +6, **Cha** +8
**Information Network** The dragon can attempt a Society check to Recall Knowledge in place of a check to Gather Information, recalling intelligence from prior informants.
**AC** 39; **Fort** +28, **Ref** +26, **Will** +30; +2 status to all saves vs. occult, hidden mind
**HP** 290; **Immunities** confused, paralyzed, sleep
**Diplomatic Solution** [free-action] (emotion, incapacitation, mental, occult) **Trigger** The dragon rolls initiative; **Effect** The dragon targets all enemies it can see within 60 feet with calm heightened to a rank equal to half the dragon’s level rounded up (DC 35 Will save). The dragon doesn’t need to Sustain this effect, but if the dragon takes any hostile action against those affected, it breaks the effect for all creatures.
**Distracting Whisper** [reaction] (mental, occult) **Trigger** The dragon is targeted with an attack; **Effect** A mysterious voice whispers something disconcerting in the triggering creature’s ear, inflicting a –2 circumstance penalty to the triggering attack.
**Speed** 60 feet, fly 200 feet
**Melee** [one-action] jaws +32 (magical, reach 15 feet), **Damage** 3d12+15 piercing
**Melee** [one-action] claw +32 (agile, magical, reach 10 feet), **Damage** 3d10+15 slashing
**Melee** [one-action] tail +30 (magical, reach 20 feet), **Damage** 3d10+15 bludgeoning
**Occult Innate Spells** DC 37; **8th** charm, suggestion; **6th** retrocognition; **5th** mind probe; **4th** clairvoyance (at will); **3rd** clairaudience (at will), mind reading (at will), ring of truth; **2nd** embed message; **Cantrips (8th)** daze, message; **Constant (8th)** hidden mind
**Cogitation Breath** [two-actions] (mental, occult) The dragon unleashes a befuddling miasma, dealing 15d6 mental damage in a 50-foot cone (DC 37 basic Will save). A creature that fails its save is stupefied 1 (stupefied 2 on a critical failure) for 1 minute. The dragon can’t use Cogitation Breath again for 1d4 rounds.
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Cogitation Breath whenever they score a critical hit with a Strike.
**Steal Knowledge** [one-action] (concentrate, mental, occult) The dragon plucks a fragment of knowledge from the mind of a creature within 60 feet, choosing a skill to affect. The creature must attempt a DC 35 Will save.
**Success** The creature is unaffected.
**Failure** For the next minute, the creature takes a –1 status penalty to checks using that skill, and the dragon gets a +1 status bonus to using that skill.
**Critical Failure** As failure, but the penalty is –2 and the bonus is +2.
**Thought Whispers** [two-actions] (mental, occult) **Frequency** once per minute; **Effect** The dragon sends their mind out to seek others’ thoughts, affecting all creatures within 60 feet with mind reading (Will DC 37).
**Unveil Secret** [two-actions] (fear, mental, occult) The dragon delves into the mind of a creature within 60 feet to scour for secrets, learning something the creature would find embarrassing or shameful unless they succeed a DC 37 Will save. The target becomes frightened 1 and can’t reduce their frightened condition for 1 minute or until the dragon reveals the secret. As a reaction when the affected creature attempts a check, the dragon can reveal their secret to discomfit them, requiring them to roll twice and take the lower result; this is a misfortune effect.
#### astradaemon-void-daemon | Monster Core
Astradaemon
Creature 16
Large Daemon Fiend Unholy
**Perception** +28; darkvision, lifesense 30 feet, truesight
**Languages** Common, Daemonic; telepathy 100 feet
**Skills** Acrobatics +28, Athletics +32, Intimidation +33, Religion +26, Stealth +28, Survival +26
**Str** +8, **Dex** +6, **Con** +7, **Int** +2, **Wis** +4, **Cha** +7
**AC** 39; **Fort** +27, **Ref** +30, **Will** +26; +1 status to all saves vs. magic
**HP** 240; **Immunities** death effects, void; **Weaknesses** holy 15
**Soul Siphon** (aura, divine, force) 30 feet. An astradaemon draws power from the souls of the recently slain. If a Small or larger living creature dies within their aura, the astradaemon gains 5 temporary Hit Points and a +1 status bonus to attack and damage rolls for 1 round, unless the creature was slain by an astradaemon’s Devour Soul ability. Incorporeal undead and living spirits that are traveling outside a body take 1d8 spirit damage each round within the daemon’s aura as the astradaemon pulls in fragments of their soul.
**Bent Light** (divine, illusion, visual) An astradaemon appears shifted from their true position, though still in the same space. Creatures targeting the astradaemon must succeed at a DC 11 flat check to do so, as if the astradaemon were hidden, even though the astradaemon remains observed. Abilities that apply to the flat check against hidden creatures also apply against bent light.
**Speed** 60 feet, fly 60 feet
**Melee** [one-action] jaws +32 (magical, reach 10 feet, unholy), **Damage** 3d6+8 piercing plus essence drain and Grab
**Melee** [one-action] claw +32 (agile, magical, reach 10 feet, unholy), **Damage** 2d6+8 slashing plus essence drain
**Melee** [one-action] tail +32 (magical, reach 15 feet, unholy), **Damage** 3d10+8 bludgeoning plus essence drain
**Divine Innate Spells** DC 37; **8th** execute, pinpoint; **7th** interplanar teleport (×2); **5th** translocate; **4th** translocate (at will); **Constant (6th)** truesight
**Devour Soul** [one-action] (divine, incapacitation) **Requirements** The astradaemon hasn’t used an action with the attack trait yet this turn; **Effect** The astradaemon draws out and consumes the soul of a living creature they have grabbed. The creature must succeed at a DC 35 Fortitude save or instantly die. If it dies, the astradaemon gains 10 temporary Hit Points and a +2 status bonus to attack and damage rolls for 1 minute, or for 1 day if the victim was 15th level or higher. A victim slain in this way can be returned to life normally. A creature that survives is temporarily immune for 1 minute.
**Essence Drain** (divine, void) When an astradaemon hits with their claw, jaws, or tail, they drain the target’s spiritual and vital essences. The target takes 2d10 void damage and the astradaemon regains an equal number of Hit Points. The target must succeed at a DC 37 Fortitude save or become doomed 1 and drained 1. If the target was already drained or doomed, it instead increases both conditions’ value by 1, to a maximum of 4.
#### clockwork-dragon | Monster Core 2
Clockwork Dragon
Creature 16
Rare Huge Clockwork Construct Mindless
**Perception** +28; darkvision
**Skills** Acrobatics +29, Athletics +33
**Str** +9, **Dex** +5, **Con** +5, **Int** –5, **Wis** +4, **Cha** –5
**Wind-Up** 1 week, DC 35, standby
**AC** 39; **Fort** +30, **Ref** +28, **Will** +25
**HP** 265; **Immunities** bleed, death effects, disease, doomed, drained, fatigued, healing, mental, nonlethal attacks, paralyzed, poison, sickened, spirit, unconscious, vitality, void; **Weaknesses** electricity 15, orichalcum 15; **Resistances** physical 15 (except adamantine or orichalcum)
**Self-Destruct** [reaction] A clockwork dragon must use this reaction unless specifically programmed otherwise by its creator; **Trigger** The clockwork dragon is reduced to 0 Hit Points; **Effect** The dragon screeches to a stop and emits a steady, loud ticking sound. At the beginning of what would have been its next turn, the dragon explodes, dealing 12d10 piercing damage in a 40-foot emanation (DC 37 basic Reflex save). An adjacent creature can cancel the self-destruct sequence by succeeding at a DC 37 Thievery check to Disable a Device.
**Speed** 40 feet, fly 120 feet
**Melee** [one-action] adamantine jaws +33 (reach 15 feet), **Damage** 3d12+17 piercing
**Melee** [one-action] adamantine claw +33 (agile, reach 10 feet), **Damage** 3d8+17 slashing
**Melee** [one-action] tail +31 (reach 20 feet), **Damage** 3d12+15 bludgeoning
**Melee** [one-action] wing +31 (agile, reach 15 feet), **Damage** 2d10+15 piercing
**Breathe Oil** [two-actions] (arcane, fire) **Effect** The clockwork dragon breathes a spray of flaming oil that deals 16d6 fire damage in a 40-foot cone with a DC 37 basic Reflex save. Creatures that fail their saves are covered in burning oil and take 2d6 persistent fire damage. The clockwork dragon can’t Breathe Oil again for 2 rounds.
**Draconic Frenzy** [two-actions] The clockwork dragon makes two adamantine claw Strikes and one wing Strike in any order.
**Spearing Tail** [two-actions] The clockwork dragon attacks with the sharp point of its tail. It makes a tail Strike against each creature in a 20-foot line, rolling the attack roll once and applying the result to each target. Any creature that takes damage also takes 4d6 persistent bleed damage (doubled on a critical hit). This counts as two attacks for the dragon’s multiple attack penalty.
#### shemhazian-mutilation-demon | Monster Core
Shemhazian
Creature 16
Gargantuan Demon Fiend Unholy
**Perception** +30; darkvision, scent (imprecise) 60 feet, truesight
**Languages** Chthonian, Draconic, Empyrean; telepathy 100 feet
**Skills** Athletics +31, Deception +25, Intimidation +27, Medicine +28, Religion +30
**Str** +9, **Dex** +5, **Con** +7, **Int** +0, **Wis** +6, **Cha** +3
**AC** 39; **Fort** +32, **Ref** +26, **Will** +27; +1 status to all saves vs. magic
**HP** 350; **Weaknesses** cold iron 15, holy 15
**Paralyzing Gaze** (aura, divine, unholy, visual) 30 feet. A non-demon creature that ends its turn in the aura must attempt a DC 35 Fortitude save. If it fails, it’s slowed 1 for 1 round, and if it critically fails, it is paralyzed for 1 round.
**Succor Vulnerability** A shemhazian’s mutilation is a part of them, and they can’t bear to see it reversed. The first time each round that a creature heals from damage the shemhazian dealt on their last turn, the demon takes 3d6 mental damage.
**Tail Whip** [reaction] **Trigger** A creature within reach of the shemhazian’s tail leaves a square during a move action it’s using; **Effect** The shemhazian attempts to Trip the triggering creature. On a success, the creature also takes damage as if the shemhazian had hit with a tail Strike, and if the creature was flying, it falls 30 feet.
**Speed** 35 feet, climb 20 feet, fly 35 feet
**Melee** [one-action] jaws +33 (magical, reach 20 feet, unholy), **Damage** 3d12+17 piercing plus enfeebling bite
**Melee** [one-action] claw +33 (agile, magical, reach 20 feet, unholy), **Damage** 3d8+17 slashing
**Melee** [one-action] pincer +33 (magical, reach 20 feet, unholy), **Damage** 3d8+17 bludgeoning plus Improved Grab
**Melee** [one-action] tail +33 (magical, reach 30 feet, unholy), **Damage** 3d8+17 slashing
**Divine Innate Spells** DC 37; **8th** divine decree; **5th** scouting eye (×3), translocate; **4th** clairvoyance (×3), translocate (at will); **2nd** invisibility (at will); **Constant (7th)** truesight
**Rituals** DC 37; demonic pact
**Enfeebling Bite** (divine) If the shemhazian’s jaws Strike damages a creature, the target is enfeebled 3 for 24 hours. The target can attempt a DC 37 Fortitude save to reduce this to enfeebled 1 (or be unaffected on a critical success).
**Focused Gaze** [one-action] (concentrate, divine, incapacitation, visual) The shemhazian focuses their gaze on a non-demon creature they can see within 30 feet. If that creature isn’t already slowed by the shemhazian’s paralyzing gaze, it must attempt a save against the shemhazian’s paralyzing gaze. If that creature is slowed, it must succeed at a DC 35 Fortitude save or be paralyzed for 1 round. A shemhazian can’t use this ability against the same creature more than once per round.
**Rend** [one-action] claw
#### ancient-coral-dragon | Monster Core 2
Ancient Coral Dragon
Creature 17
Uncommon Gargantuan Amphibious Dragon Primal
**Perception** +32; darkvision, wavesense (imprecise) 60 feet
**Languages** Common, Draconic, Thalassic
**Skills** Acrobatics +28, Athletics +30 (+34 to Swim), Diplomacy +34, Intimidation +34, Nature +30, Society +26, Stealth +30 (+34 in coral reefs), Survival +31
**Str** +9, **Dex** +5, **Con** +6, **Int** +5, **Wis** +5, **Cha** +6
**AC** 39; **Fort** +32, **Ref** +27, **Will** +28; +2 status to all saves vs. primal
**HP** 315; **Immunities** dazzled, paralyzed, sleep
**Kaleidoscopic Display** (aura, visual) 90 feet. The coral formations covering the dragon’s body glow and shimmer with vivid colors, overwhelming the senses and forcing any creature entering or beginning their turn in the aura to attempt a DC 36 Fortitude save. Regardless of the outcome, the creature is temporarily immune to the dragon’s kaleidoscopic display for 1 minute.
**Critical Success** The creature is unaffected.
**Success** The creature is dazzled for 1 round.
**Failure** The creature is blinded for 1 round.
**Critical Failure** The creature is blinded for 1 round and dazzled for 1 minute.
**Reef Bond** Every coral dragon is mystically bound to a single living coral reef. If the dragon moves more than 3 miles from their reef, they become sickened 1 and unable to recover, with the sickened value increasing by 1 every 6 hours unless they succeed at a DC 40 Fortitude save. After 24 hours, the dragon becomes drained 1; its drained value increases by 1 every 24 hours. If the dragon’s reef suffers significant damage, they immediately become aware of the location where the reef was harmed but not the source or nature of the damage. Should the reef ever be completely destroyed, the dragon is immediately slain.
**Biomineralize** [reaction] **Trigger** The dragon is critically hit by a melee weapon without reach or an unarmed attack that deals slashing or piercing damage; **Effect** A gout of blood spurts from the dragon’s wound and instantaneously calcifies into a jagged branch of sharpened coral. The coral branch impales the triggering creature, dealing 8d6 piercing damage (DC 38 basic Reflex save). The triggering creature also takes 1d4 persistent bleed damage on a critical failure. Regardless of the outcome, the coral then crumbles to dust.
**Speed** 50 feet, fly 60 feet, swim 120 feet
**Melee** [one-action] jaws +34 (magical, reach 20 feet), **Damage** 3d12+17 piercing plus Improved Grab
**Melee** [one-action] claw +34 (agile, magical, reach 15 feet), **Damage** 3d8+17 slashing
**Melee** [one-action] tail +32 (magical, reach 25 feet), **Damage** 3d10+17 bludgeoning plus Improved Knockdown
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Hydraulic Breath whenever they score a critical hit with a Strike.
**Hydraulic Breath** [two-actions] (primal, water) The dragon exhales a pressurized jet of water that deals 18d6 bludgeoning damage in an 120-foot line (DC 38 basic Reflex save). Creatures that critically fail their Reflex save against the Hydraulic Breath are pushed back 10 feet and knocked prone. The dragon can’t use Hydraulic Breath again for 1d4 rounds.
**Reef Armor** [two-actions] (primal) **Frequency** once per day; **Effect** The dragon encases themself in an shell of protective coral, gaining 50 temporary Hit Points and resistance 10 to piercing and slashing damage until the temporary Hit Points are depleted. The effect lasts for 1 minute, until destroyed, or until the dragon Dismisses the effect.
**Reef Meld** [three-actions] (extradimensional, primal) **Frequency** once per day; **Requirements** The coral dragon is in physical contact with their bound reef; **Effect** The dragon physically merges with the reef and vanishes, along with up to eight willing creatures, into an extradimensional space where it can neither affect nor be affected by the outside world. The effect lasts indefinitely or until the dragon Dismisses it. Once merged, the dragon can spend 1 minute traveling to and emerging from any point on its reef up to 10 miles away.
#### bandersnatch | Monster Core
Bandersnatch
Creature 17
Rare Gargantuan Beast Tane
**Perception** +30; darkvision, scent (precise) 120 feet
**Skills** Acrobatics +30, Athletics +33, Intimidation +32, Stealth +32, Survival +28
**Str** +9, **Dex** +6, **Con** +6, **Int** -4, **Wis** +6, **Cha** +6
**Planar Acclimation** The bandersnatch treats the plane it is on as its home plane.
**AC** 41; **Fort** +32, **Ref** +30, **Will** +27; +1 status to all saves vs. magic
**HP** 335 (fast healing 15); **Immunities** confused
**Confusing Gaze** (aura, emotion, mental, primal, visual) 20 feet. When a creature ends its turn in the aura, it must succeed at a DC 35 Will save or become confused for 1 round.
**Quick Recovery** The bandersnatch recovers with frightening speed. At the end of its turn, it reduces the value of one debilitating condition it suffers (with the exception of dying) by 1. If it’s blinded, dazzled, deafened, fatigued, fleeing, or petrified, it can instead succeed at a DC 16 flat check to end one of these conditions of its choice; it can’t use quick recovery on other conditions that lack values.
**Reactive Strike** [reaction] tail only.
**Speed** 50 feet, climb 20 feet
**Melee** [one-action] jaws +34 (magical, reach 15 feet), **Damage** 3d12+19 piercing
**Melee** [one-action] claw +34 (agile, magical, reach 15 feet), **Damage** 3d8+19 slashing
**Melee** [one-action] tail +34 (fatal d8, magical, reach 20 feet), **Damage** 3d4+19 piercing plus pain
**Ranged** [one-action] quill +30 (range increment 100 feet), **Damage** 3d4+19 piercing plus Pain
**Focus Gaze** [one-action] (emotion, mental, primal, visual) The bandersnatch fixes its gaze at a creature it can see within 20 feet. The target must immediately attempt a Will save against the bandersnatch’s Confusing Gaze. After attempting the save, the creature is temporarily immune to a bandersnatch’s Confusing Gaze until the start of the bandersnatch’s next turn.
**Frumious Charge** [two-actions] The bandersnatch Strides, ignoring difficult terrain, then makes two claw Strikes at the end of its movement.
**Pain** A bandersnatch’s quills create exceptionally painful wounds. The wounded creature must succeed at a DC 38 Fortitude save to resist becoming drained 1 (drained 2 on a critical failure) by this pain. Further bandersnatch Strikes that cause pain increase the amount of drain by 1 for each failed save to a maximum of drained 4.
**Relentless Tracker** The bandersnatch can Track while moving at its full speed.
#### banshee | Monster Core
Banshee
Creature 17
Uncommon Medium Incorporeal Spirit Undead Unholy
**Perception** +32; hears heartbeats (imprecise) 60 feet, darkvision
**Languages** Common, Elven
**Skills** Acrobatics +31, Intimidation +32, Occultism +25
**Str** –5, **Dex** +6, **Con** +2, **Int** +0, **Wis** +7, **Cha** +7
**Hears Heartbeats** The banshee can hear heartbeats within 60 feet of it as an imprecise sense.
**Sunlight Powerlessness** A banshee in sunlight is clumsy 2 and stunned 2.
**AC** 39; **Fort** +25, **Ref** +29, **Will** +32
**HP** 250, void healing; **Immunities** bleed, death effects, disease, paralyzed, poison, precision, unconscious; **Resistances** all damage 12 (except force, ghost touch, spirit, or vitality; double resistance vs. non-magical)
**Vengeful Spite** [reaction] (occult) **Trigger** A foe critically hits the banshee, or the banshee critically fails their save against a foe’s damaging effect; **Effect** The banshee lashes back at their tormentor, dealing 4d10+14 mental damage with a DC 38 basic Will save and applying the effects of terrifying touch based on the results of the same Will save.
**Speed** fly 60 feet
**Melee** [one-action] hand +32 (finesse, magical), **Damage** 4d10+14 void plus terrifying touch
**Spectral Ripple** When a banshee Strides at least 10 feet, they’re concealed until the start of their next turn.
**Terrifying Touch** (emotion, fear, occult) A creature damaged by the banshee’s touch that isn’t already frightened must attempt a DC 38 Will save (DC 43 if the attack was a critical hit). If the creature fails its save, it’s frightened 2; on a critical failure, the creature also cowers with fear and is stunned 4. If the creature is protected against fear by a spell or magic item, the banshee’s touch first attempts to counteract the protection effect, with the effect of a 9th-rank dispel magic spell.
**Wail** [two-actions] (auditory, concentrate, death, occult) The banshee unleashes a soul-chilling wails of the damned (DC 38). This Wail overcomes silence and similar effects of 5th rank or lower. The banshee can instead use Wail as a three-action activity to overcome such effects of up to 8th rank. The banshee’s Wail resonates for 1 round, and any creature that comes within the area during that time must attempt a save against the effect. A creature can’t be affected more than once by the same Wail. The banshee can’t Wail again for 1d4 rounds.
#### eldritch-emeritus | NPC Core
Eldritch Emeritus
Creature 17
Medium Human Humanoid
**Perception** +32
**Languages** Common, Draconic, up to 6 additional languages
**Skills** Academia Lore +30, Arcana +36, Intimidation +30, Nature +33, Occultism +33, Religion +33
**Str** +4, **Dex** +4, **Con** +4, **Int** +8, **Wis** +1, **Cha** –1
**Items** somewhat disheveled accolade robe, spellbook, +2 greater striking major staff of fire
**AC** 39; **Fort** +27, **Ref** +27, **Will** +32
**HP** 290; **Resistances** acid 10, cold 10, electricity 10, fire 10, force 10, sonic 10, vitality 10, void 10
**Counterspell** [reaction] **Trigger** A creature casts a spell the eldritch emeritus has prepared; **Effect** The emeritus expends a prepared spell to counter the triggering creature’s casting of that same spell. The emeritus loses their spell slot as if they had cast the triggering spell. The emeritus then attempts to counteract the triggering spell.
**Third Contingent Sequencer** [reaction] **Frequency** once per day; **Trigger** A creature attacks or uses a spell or ability that would affect the eldritch emeritus; **Effect** A masterpiece of complex spellwork instantly takes shape, casting fire shield, mislead, and mountain resilience on the eldritch emeritus, each as an 8th-rank arcane spell.
**Speed** 25 feet, teleport 50 feet
**Melee** [one-action] staff +31 (magical, two-hand d8), **Damage** 3d4+14 bludgeoning
**Melee** [one-action] fist +30 (agile, nonlethal, unarmed), **Damage** 1d4+14 bludgeoning
**Ranged** [one-action] arcane beam +31 (arcane, fire, magical), **Damage** 6d6+10 fire
**Arcane Prepared Spells** DC 38, attack +30; **9th** detonate magic, falling star; **8th** earthquake, quandary (×2); **7th** chain lightning (×2), project image; **6th** disintegrate, teleport, wall of force; **5th** banishment, howling blizzard, slither; **4th** creation, dispel magic, fly; **3rd** earthbind, haste, locate; **2nd** gecko grip, translate, water walk; **1st** fleet step (x2), sure strike; **Cantrips (9th)** detect magic, light, prestidigitation, sigil, telekinetic hand; **Constant (9th)** energy aegis
**Didactic Arcanism** [one-action] to [three-actions] (arcane, magical) **Requirements** The eldritch emeritus has seen a creature Cast a Spell of 7th rank or lower during the previous round, that spell takes between one and three actions to cast, and that spell is on the arcane spell list; **Effect** The eldritch emeritus mastered that spell 30 years ago, and is happy to show how a real master does it. The emeritus Casts the same Spell but heightened to 8th rank. Didactic Arcanism uses the same number of actions as the original spell took to cast.
**Steady Spellcasting** If a reaction would disrupt the eldritch emeritus’s spellcasting action, the eldritch emeritus attempts a DC 15 flat check. On a success, the action isn’t disrupted.
#### ancient-despair-dragon | Monster Core 2
Ancient Despair Dragon
Creature 18
Uncommon Gargantuan Dragon Occult
**Perception** +31; darkvision, fearsense (precise) 60 feet, scent (imprecise) 60 feet
**Languages** Common, Draconic; telepathy 90 feet, truespeech
**Skills** Acrobatics +31, Athletics +33, Deception +32, Diplomacy +32, Intimidation +35, Occultism +29, Society +29, Stealth +33
**Str** +9, **Dex** +5, **Con** +4, **Int** +5, **Wis** +5, **Cha** +8
**Fearsense** (emotion, mental, occult) The dragon senses all creatures with the frightened condition at the listed range.
**AC** 41; **Fort** +28, **Ref** +30, **Will** +32; +2 status to all saves vs. occult
**HP** 325; **Immunities** fear, paralyzed, sleep
**Frightful Presence** (aura, emotion, fear, mental) 60 feet, DC 40
**Consume Fear** [reaction] (occult) **Trigger** A creature within 60 feet loses the frightened condition; **Effect** The dragon feasts upon the fear that leaves the triggering creature’s body, gaining 7d8 temporary Hit Points that last for 1 minute.
**Unbidden Thoughts** [reaction] (emotion, fear, mental, occult) **Trigger** The dragon is critically hit with a weapon or unarmed attack; **Effect** The attacker’s mind fills with visions of their worst fears that overwhelm their senses, and they must choose one of the following results: either the triggering attack becomes a normal success, or the critical hit is unaffected but the triggering creature becomes frightened 2.
**Speed** 60 feet, fly 180 feet
**Melee** [one-action] jaws +33 (magical, reach 20 feet), **Damage** 3d12+20 piercing
**Melee** [one-action] claws +33 (agile, magical, reach 15 feet), **Damage** 3d10+20 slashing
**Melee** [one-action] tail +31 (magical, reach 25 feet), **Damage** 3d8+18 bludgeoning
**Occult Innate Spells** DC 40; **7th** fear (at will), wave of despair; **Constant (5th)** truespeech
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Shrieking Breath whenever they score a critical hit with a Strike.
**Look Behind You** [free-action] (occult, teleportation) **Trigger** The dragon successfully Hides from a creature within 90 feet; **Effect** The dragon teleports to a space directly behind the target creature. The dragon immediately becomes detected unless their chosen position has cover or another means to remain hidden.
**Shrieking Breath** [two-actions] (mental, occult, sonic) The dragon lets out a cacophonous sound made of every scream the dragon has drawn from a terrified enemy, dealing 17d6 sonic damage in a 50-foot cone (DC 40 basic Will save). Creatures who fail their Will save must spend the first action of their next turn doing nothing but screaming. The dragon can’t use Shrieking Breath again for 1d4 rounds.
**Tongue Decoy** (manipulate, occult) The despair dragon inflates several bladders at the end of its tongue to create the basic form of a creature. This process takes 1 minute to complete, during which the dragon is off-guard. If the dragon stops or is interrupted in this process, the bladders deflate, and the dragon must start over. Once the process is complete, the dragon can maintain the inflated bladders indefinitely, and can Dismiss to deflate the bladders and retract its tongue instantly. The inflated tongue takes the basic form of an animal or humanoid and can be inflated to be either Small or Medium. The form resembles the general silhouette of a creature, though closer inspection and success at a DC 35 Perception check can determine the true nature of the tongue. While inflated, the dragon can send its voice through the decoy, though keeping its tongue inflated makes it difficult to speak, causing the dragon to take a –4 circumstance penalty to any checks related to speaking, such as Deception checks to Lie. The dragon’s tongue can extend up to 90 feet from the dragon’s body and it can fully extend its tongue as part of the process to inflate the bladders. The dragon can move the inflated part of its tongue up to 15 feet at a time with an action, which has the concentrate, manipulate, and move traits. While extended, the inflated end of the tongue occupies space as a creature of the appropriate size, but the rest of the tongue doesn’t impede or block movement in any way. The dragon’s scent functions through cilia at the end of the tongue, but otherwise the dragon has no means of knowing what’s near its tongue.
Attacking the tongue is the same as attacking the dragon, except that the tongue is always off-guard. If the tongue takes any damage, it immediately deflates and remains out. The dragon remains off-guard as long as its tongue is out, but the dragon can retract its tongue with two consecutive Interact actions. If the tongue takes damage, the dragon can’t use its tongue decoy again for 1 day.
#### ancient-phase-dragon | Monster Core 2
Ancient Phase Dragon
Creature 18
Uncommon Gargantuan Arcane Dragon
**Perception** +32; darkvision, scent (imprecise) 60 feet
**Languages** Common, Draconic
**Skills** Acrobatics +34, Arcana +35, Athletics +32, Diplomacy +33, Lore (any four specific locations) +37, Nature +31, Occultism +33, Religion +31
**Str** +6, **Dex** +8, **Con** +4, **Int** +9, **Wis** +7, **Cha** +6
**AC** 41; **Fort** +27, **Ref** +32, **Will** +31; +2 status to all saves vs. arcane
**HP** 250; **Immunities** immobilized, paralyzed, sleep
**Unerring Location** The dragon automatically attempts to counteract any teleportation effect that targets them (counteract rank 9th, counteract modifier +32). The dragon can choose to be affected normally instead. Other creatures targeted by the same effect remain affected normally.
**Shoo!** [reaction] (arcane, teleportation) **Trigger** An enemy within 25 feet damages the dragon; **Effect** The dragon teleports the creature up to 35 feet away. The destination must be on the ground and in a space with no hazards.
**Speed** 60 feet, fly 180 feet
**Melee** [one-action] jaws +34 (magical, reach 15 feet), **Damage** 3d12+16 piercing
**Melee** [one-action] claw +34 (agile, magical, reach 10 feet), **Damage** 3d8+16 slashing
**Melee** [one-action] tail +32 (magical, reach 20 feet), **Damage** 3d10+16 bludgeoning
**Arcane Innate Spells** DC 40; **8th** quandary; **7th** interplanar teleport, planar seal; **6th** teleport; **5th** translocate; **4th** flicker, planar tether, translocate (at will); **Cantrips (9th)** detect magic, read aura; **Constant (7th)** know the way
**Blinking Barrage** [three-actions] (arcane, concentrate, teleportation) The dragon channels all their teleportation prowess into a remarkable series of blows. The dragon teleports up to 60 feet to a space adjacent to a creature and makes a claw Strike against that creature. The dragon can do this up to four times, teleporting to a different creature each time. Each attack counts toward their multiple attack penalty, but the penalty does not increase until all attacks have been made. The dragon cannot take actions with the teleportation trait again until the end of their next turn.
**Dislocating Breath** [two-actions] (arcane, teleportation) As young phase dragon, but 50-foot cone, 17d6 force, DC 40, and teleports creatures 50 feet away.
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** Whenever they score a critical hit with a Strike, the dragon chooses to either recharge Dislocating Breath or regain an expended teleportation spell.
**Phase Jump** [one-action] (arcane, concentrate, teleportation) **Frequency** once per round; **Effect** The dragon teleports up to 90 feet. If they are airborne, they maintain their momentum, and do not fall at the end of their turn, even if they didn’t use an action to Fly.
**Portal Strike** [two-actions] (arcane, concentrate, manipulate, teleportation) The dragon momentarily opens a small portal and makes a claw Strike against a creature within 90 feet. The target is off-guard to the Strike.
#### enchanting-ritualist | NPC Core
Enchanting Ritualist
Creature 18
Uncommon Medium Human Humanoid
**Perception** +31
**Languages** Common, Diabolic, Empyreal, Fey
**Skills** Arcana +34, Diplomacy +31, Deception +35, Nature +34, Occultism +36, Religion +34
**Str** +4, **Dex** +3, **Con** +1, **Int** +6, **Wis** +6, **Cha** +8
**Items** +2 greater striking club, greater bands of force, ornate ritual book
**AC** 40; **Fort** +27, **Ref** +28, **Will** +33
**HP** 320; **Resistances** mental 20
**Aura of Contentment** (aura, emotion, incapacitation, mental, occult) 30 feet. A creature that enters or starts its turn in the aura must succeed at a DC 38 Will save or lose the desire to do anything except rest and relax. Hostile actions taken against creatures affected by the aura end the effect. If a creature in the aura succeeds on their Will save or is the subject of a hostile action, it’s temporarily immune to the aura of contentment for 24 hours. The enchanting ritualist can exempt creatures from the aura’s effects.
**Speed** 25 feet
**Melee** [one-action] club +30 (magical), **Damage** 3d6+12 bludgeoning plus 2d6 mental and fool’s feast
**Melee** [one-action] fist +28 (agile, magical, nonlethal, unarmed), **Damage** 1d4+12 bludgeoning plus 2d6 mental and fool’s feast
**Ranged** [one-action] enchanting wisps +30 (magical, mental, range 100 feet), **Damage** 9d6 mental plus fool’s feast
**Ranged** [one-action] club +28 (magical, thrown 10 feet), **Damage** 3d6+12 bludgeoning plus 2d6 mental and fool’s feast
**Occult Spontaneous Spells** DC 42, attack +34; **9th** (4 slots) foresight, overwhelming presence, synesthesia, telepathic demand; **8th** (4 slots) canticle of everlasting grief, quandary, spirit song, uncontrollable dance; **7th** (4 slots) mask of terror, project image, truespeech, wave of despair; **6th** (4 slots) mislead, repulsion, truesight, zealous conviction; **5th** (4 slots) dreaming potential, hallucination, scouting eye, sending; **4th** (4 slots) confusion, fly, honeyed words, translocate; **3rd** (4 slots) dream message, hypnotize, illusory disguise, levitate; **2nd** (4 slots) augury, darkvision, see the unseen, status; **1st** (4 slots) alarm, fear, ill omen, illusory object; **Cantrips (9th)** daze, detect magic, light, read aura, telekinetic hand
**Rituals** DC 44; astral projection, fantastic facade, fortifying brew, geas, heartbond, atone, call spirit, planar servitor, resurrect, binding circle, commune, collective memories, planar displacement, rest eternal
**Fool’s Feast** Recipients of the ritualist’s generosity pay dearly if the ritualist decides to turn against them. The ritualist gets a +4 circumstance bonus to attack rolls against any creature that has willingly participated in or benefited from one of their spells or rituals conducted in the last 12 hours. A creature that didn’t help conduct a ritual still qualifies if it benefited in other ways, such as drinking a serving of fortifying brew. When the enchanting ritualist damages such a creature with a Strike, the target is affected by a 9th-rank cursed metamorphosis spell (DC 42). If the Strike was a critical hit, the creature gets a degree of success one worse than it rolled. Once a creature succeeds at a save against this spell, it is temporarily immune for 24 hours.
#### magma-worm | Monster Core
Magma Worm
Creature 18
Rare Gargantuan Beast Fire
**Perception** +25; darkvision, tremorsense (imprecise) 100 feet
**Skills** Athletics +38
**Str** +10, **Dex** –1, **Con** +9, **Int** –3, **Wis** –1, **Cha** –1
**AC** 40; **Fort** +36, **Ref** +25, **Will** +27
**HP** 410, fire healing; **Immunities** fire; **Weaknesses** cold 15
**Fire Healing** As long as a magma worm is in contact with a fire or body of magma at least as large as itself, it gains fast healing 20. When struck by a magical fire effect from anything other than itself, a magma worm regains Hit Points equal to half the fire damage the effect would otherwise deal.
**Inexorable** As cave worm.
**Slough Skin** [reaction] As cave worm.
**Speed** 40 feet, burrow 40 feet, swim 20 feet
**Melee** [one-action] jaws +36 (deadly 3d10, fire, reach 20 feet), **Damage** 3d10+18 piercing plus 2d6 fire and Improved Grab
**Melee** [one-action] stinger +36 (agile, fire, poison, reach 20 feet), **Damage** 2d12+18 piercing plus 2d6 fire and magma worm venom
**Melee** [one-action] body +34 (fire, reach 15 feet), **Damage** 2d10+16 bludgeoning plus 2d6 fire
**Fast Swallow** [reaction] **Trigger** The worm Grabs a creature; **Effect** The worm uses Swallow Whole.
**Fire Breath** [two-actions] (fire, primal) The magma worm breathes a blast of flame in a 60-foot cone that deals 18d6 fire damage to all creatures in the area (DC 41 basic Reflex save). It can’t use Fire Breath again for 1d4 rounds.
**Magma Worm Venom** (poison) **Saving Throw** DC 41 Fortitude; **Maximum Duration** 6 rounds; **Stage 1** 1d6 poison damage and drained 1 (1 round); **Stage 2** 2d6 poison damage and drained 1 (1 round); **Stage 3** 2d6 poison damage and drained 2 (1 round)
**Rock Tunneler** As cave worm.
**Swallow Whole** [one-action] (attack) Huge, 3d10+10 bludgeoning plus 2d6 fire, Rupture 36
**Thrash** [two-actions] As cave worm.
#### ancient-cinder-dragon | Monster Core 2
Ancient Cinder Dragon
Creature 19
Uncommon Gargantuan Dragon Fire Primal
**Perception** +35; darkvision, scent (imprecise) 60 feet, smoke vision
**Languages** Common, Draconic, Pyric
**Skills** Acrobatics +30, Athletics +38, Diplomacy +35, Intimidation +37, Nature +36, Stealth +37
**Str** +10, **Dex** +4, **Con** +8, **Int** +5, **Wis** +6, **Cha** +7
**Smoke Vision** Smoke doesn’t impair a cinder dragon’s vision; they ignore the concealed condition from smoke.
**AC** 42; **Fort** +34, **Ref** +30, **Will** +32; +2 status to all saves vs. primal
**HP** 425; **Immunities** fire, paralyzed, sleep; **Weaknesses** cold 20
**Dragon Heat** (aura, fire, primal) 5 feet, 4d6 fire damage (DC 37 basic Reflex)
**Frightful Presence** (aura, emotion, fear, mental) 90 feet, DC 39
**Boiling Blood** [reaction] (fire) **Trigger** The dragon is critically hit with a melee attack; **Effect** The dragon’s superheated blood spills onto the attacker. The target takes 10d6 fire damage (DC 41 basic Reflex save).
**Reactive Strike** [reaction] Jaws only.
**Speed** 60 feet, fly 180 feet
**Melee** [one-action] jaws +36 (fire, magical, reach 20 feet), **Damage** 4d12+12 piercing plus 1d8 persistent fire
**Melee** [one-action] horn +34 (magical, reach 20 feet), **Damage** 3d12+16 piercing
**Melee** [one-action] claw +36 (agile, magical, reach 15 feet), **Damage** 4d10+12 slashing
**Melee** [one-action] tail +34 (magical, reach 25 feet), **Damage** 4d8+12 bludgeoning
**Melee** [one-action] wing +34 (agile, magical, reach 20 feet), **Damage** 4d8+12 slashing
**All Becomes Flame** [one-action] (curse, fire, primal) The dragon curses a creature within 60 feet to have its magic replaced with primordial flames. The creature must attempt a DC 39 Will save. Regardless of the result, the target becomes temporarily immune for 1 day.
**Critical Success** The creature is unaffected.
**Success** The creature is cursed for 1 round. While cursed, any damage the cursed creature would deal by any means becomes fire damage, regardless of the original damage type. The cursed creature can temporarily suppress the curse for 1 round as an action.
**Failure** As success, but the curse’s duration is 1 hour.
**Critical Failure** As success, but the curse’s duration is 1 day.
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one wing Strike in any order.
**Draconic Momentum** The dragon recharges their Pyre Breath whenever they score a critical hit with a Strike.
**Pyre Breath** [two-actions] (fire, primal) The dragon breathes a blast of flame that deals 18d6 fire damage in a 60-foot cone (DC 41 basic Reflex save). Creatures that critically fail their save catch fire, taking 2d6 persistent fire damage. The area then fills with black smoke for 1 minute. This has the effects of mist, except it fills the cone’s area. The dragon can’t use Pyre Breath again for 1d4 rounds.
**Stoke the Flames** [one-action] (fire, primal) The dragon intensifies nearby fires. Every foe within 60 feet that is taking persistent fire damage takes 5d6 fire damage.
#### ancient-rune-dragon | Monster Core 2
Ancient Rune Dragon
Creature 19
Uncommon Gargantuan Arcane Dragon
**Perception** +34; darkvision, magic sense (imprecise) 60 feet, scent (imprecise) 60 feet
**Languages** Common, Draconic, all common languages, 5 additional languages
**Skills** Acrobatics +34, Arcana +38, Athletics +36, Crafting +36, Diplomacy +34, Linguistics Lore +36, Performance +36, Rune Lore +38, Society +34, Survival +34
**Str** +8, **Dex** +8, **Con** +9, **Int** +10, **Wis** +8, **Cha** +5
**Items** 3 common runes of 14th level or lower etched upon their scales
**Magic Sense** (arcane) The rune dragon is aware of any active magical abilities and effects within the listed range. When the dragon Seeks, it gains the benefits of a 4th-rank detect magic spell within the listed range (in addition to the normal benefits of Seeking).
**Runic Scales** The rune dragon’s scales function as runestones. The rune dragon can’t use the effects or abilities of the runes etched on its scales, but they can transfer these runes to appropriate objects. Transferring a rune to or from an item in this way requires 1 minute, during which the dragon is off-guard. The process is automatic and doesn’t require a check, but if the dragon stops or is interrupted in this process, the rune is destroyed. A rune dragon can have any number of runes etched on its scales, though they typically have only a handful of runes etched on their scales at a time.
**AC** 43; **Fort** +32, **Ref** +30, **Will** +34; +2 status to all saves vs. arcane
**HP** 355; **Immunities** paralyzed, Shifting Runes, sleep
**Canceling Rune** [reaction] (arcane) **Trigger** The dragon is the target of a spell that requires a saving throw; **Effect** The dragon attempts to unmake the spell’s foundational runes. They attempt to counteract the spell (counteract rank 10th, counteract modifier +33). If successful, the dragon is unaffected by the spell; other subjects are affected by the spell normally. The dragon can’t use Canceling Rune again for 1d4 rounds.
**Retributive Rune** [reaction] **Trigger** A creature within 15 feet damages the rune dragon; **Effect** With a burst of runic magic, the rune dragon uses their detonating rune ability on the triggering creature and immediately causes the rune to detonate if it didn’t automatically do so.
**Speed** 80 feet, fly 180 feet
**Melee** [one-action] jaws +35 (magical, reach 20 feet), **Damage** 4d8+16 piercing plus detonating rune
**Melee** [one-action] claw +35 (agile, magical, reach 15 feet), **Damage** 4d6+16 slashing plus detonating rune
**Melee** [one-action] tail +33 (magical, reach 25 feet), **Damage** 4d10+16 bludgeoning plus Improved Push 15 feet
**Draconic Frenzy** [two-actions] The dragon makes two claw Strikes and one tail Strike in any order.
**Draconic Momentum** The dragon recharges their Runic Breath whenever they score a critical hit with a Strike.
**Detonating Rune** The rune dragon’s Strikes and abilities can leave a detonating rune on their targets. If a creature would receive a detonating rune while they already have one, instead of adding another rune, their current detonating rune activates, dealing 6d6 damage to the target and expending the rune. The detonating rune’s damage type matches the dragon’s current Shifting Rune. A creature can use an Interact action to remove the rune. Detonating runes fade after 1 minute if not detonated.
**Entangling Rune** [one-action] (arcane) The rune dragon creates a large trapping rune in a 10-foot burst within 60 feet. A creature other than the dragon that enters a trapped area or ends their turn in the trapped area activates the rune, causing it to entangle them. That creature must succeed at a DC 41 Reflex save or become immobilized for 1 minute or until it Escapes. The rune can trap only a single creature at a time. The rune vanishes either when a creature succeeds against the rune, when a creature successfully Escapes the rune, or after 1 minute. A creature adjacent to the rune can use an Interact action to remove the rune.
**Runic Breath** [two-actions] (arcane) The dragon launches hundreds of exploding runes that detonate upon impact, dealing 17d6 damage in a 50-foot cone (DC 41 basic Reflex save). The damage type of this ability is determined by Shifting Rune. Creatures who fail the save are also affected by detonating rune. The dragon can’t use Runic Breath again for 1d4 rounds.
**Shifting Runes** [one-action] The rune dragon chooses between acid, cold, electricity, fire, or sonic damage. The runes etched upon the dragon shift, forming runes of that energy on its scales. The dragon gains immunity to that damage type, and their detonating runes and Runic Breath deal that damage type. Anyone trained in Arcana can immediately recognize the energy type of the etched rune without a check.
**Trail of Runes** [two-actions] (arcane) The rune dragon Strides, leaving behind a collection of runes wherever it steps. The dragon chooses to leave behind either detonating runes or entangling runes. Every space that the dragon moves through, including spaces occupied by creatures, gains a rune. These runes automatically activate when a creature other than the rune dragon enters the space or ends its turn in the space. The runes can otherwise be removed or vanish like normal.
#### hesperid-queen | Monster Core 2
Hesperid Queen
Creature 19
Uncommon Medium Fey Light Nymph
**Perception** +34; low-light vision
**Languages** Common, Draconic, Empyrean, Fey, Utopian
**Skills** Acrobatics +32, Arcana +30, Athletics +28, Deception +37, Diplomacy +39, Intimidation +37, Nature +32, Performance +35, Society +30, Stealth +32
**Str** +5, **Dex** +9, **Con** +6, **Int** +7, **Wis** +7, **Cha** +10
**Tied to the Land** A hesperid queen is intrinsically tied to an isolated region such as an island or island chain, remote coast, or secluded valley. As long as the queen is healthy, the environment is exceptionally resilient, allowing the hesperid queen to automatically attempt to counteract spells and rituals that would harm the environment, such as blight, with a +37 counteract modifier and a counteract rank of 10. When the hesperid queen becomes physically or psychologically unhealthy, however, their warded region eventually becomes twisted or unhealthy as well. In that case, restoring the hesperid queen swiftly heals the entire region.
**AC** 44; **Fort** +31, **Ref** +36, **Will** +34
**HP** 305; **Weaknesses** cold iron 15
**Nymph’s Beauty** (aura, emotion, incapacitation, mental, primal, visual) 30 feet. Creatures that start their turn in the aura must succeed at a DC 38 Will save or become transfixed in awe by the hesperid queen’s unearthly beauty, causing them to be stunned for 1 round.
**Speed** 30 feet, fly 90 feet
**Melee** [one-action] sunset ribbon +36 (agile, finesse), **Damage** 4d10+13 slashing plus 1d6 fire and 1d6 vitality
**Ranged** [one-action] sunset ray +36 (magical, range increment 120 feet), **Damage** 4d12+13 fire plus 1d6 vitality
**Primal Prepared Spells** DC 44; **10th** manifestation; **9th** falling stars, sunburst, wrathful storm; **8th** migration, mountain resilience, punishing winds; **7th** energy aegis, regenerate, volcanic eruption; **6th** dispel magic, slow, truesight; **5th** breath of life, control water, mirage; **4th** resist energy, unfettered movement, vital beacon; **3rd** earthbind, haste, one with stone; **2nd** animal messenger, revealing light, water breathing; **1st** gentle landing, gust of wind, vanishing tracks; **Cantrips (10th)** detect magic, electric arc, guidance, prestidigitation, read aura
**Primal Innate Spells** DC 44, attack +36; **10th** heal, holy light, illusory disguise (x3), revealing light; **Cantrips (10th)** light
**Change Shape** [one-action] (polymorph, primal) Hesperid queens can transform between their original form, which looks much like a typical nymph of their kind, and any Small or Medium humanoid form, typically choosing a version of their natural form that more closely resembles a humanoid.
**Create Golden Apple** [two-actions] (primal) While the hesperid is within their bonded location, they can spin golden light around an object they’re holding or touching of up to 20 cubic feet in volume and up to 80 Bulk. Doing so condenses the object into a magic apple made of golden light with light Bulk. The golden apple reverts back to its original shape after a full day away from the hesperid’s bonded location or when the hesperid Dismisses the effect.
**Focus Beauty** [one-action] (emotion, incapacitation, mental, primal, visual) The hesperid queen focuses their beauty upon a target within their aura. The creature must attempt a DC 38 Will save. On a failure, a target that wasn’t already affected by the aura becomes overwhelmed with intense visions of bliss and beauty. The creature departs from the hesperid queen’s domain as quickly and efficiently as it can for 1 hour, after which time it forgets ever reaching the hesperid queen’s domain, how it did so, and everything that happened while it was within the domain.
**Inspiration** [three-actions] (emotion, mental, primal) A hesperid queen can inspire a single intelligent creature by giving that creature a token of their favor, typically a lock of their hair. As long as the creature carries the token and remains in good standing with the hesperid queen, the creature gains a +1 status bonus to all Crafting checks, Performance checks, and Will saves. If a hesperid queen grants their Inspiration to a bard and they’re that bard’s muse, the bard gains an additional benefit depending on their muse theme: for lore muse, the bard also gains a +1 status bonus to all Lore checks; for maestro muse, the status bonus to Performance checks increases to +2 for the purpose of determining the effects of compositions; for polymath muse, the bard gains a +4 status bonus to untrained skill checks; and for all other muses, the Will save bonus increases to +2 against fey.
#### obcisidaemon-obliteration-daemon | Monster Core 2
Obcisidaemon (Obliteration Daemon)
Creature 19
Gargantuan Daemon Fiend Unholy
**Perception** +35; darkvision, truesight
**Languages** Common, Daemonic; telepathy 100 feet
**Skills** Acrobatics +33, Athletics +39, Deception +34, Intimidation +36, Religion +32, Warfare Lore +36
**Str** +10, **Dex** +4, **Con** +8, **Int** +4, **Wis** +5, **Cha** +7
**Cloak of Souls** An obcisidaemon is shrouded at all times in a cloak of captured souls. It can hold seven souls, though more powerful obcisidaemons can have cloaks capable of holding more souls at the GM’s discretion. Destroying the daemon frees the souls, though this doesn’t return the deceased creatures to life. A creature whose soul is trapped within this cloak can’t be resurrected except by a 9th-rank resurrect ritual or similarly powerful magic.
**Items** +2 greater striking halberd
**AC** 43; **Fort** +35, **Ref** +29, **Will** +32; +1 status to all saves vs. magic
**HP** 425; **Immunities** death effects; **Weaknesses** holy 20
**Reactive Strike** [reaction]
**Scorched Earth** (aura, divine) 60 feet. Any creature that dies within the aura and isn’t drawn into the obcisidaemon’s cloak of souls via Inherit Soul must attempt a DC 38 Fortitude save. On a failure, the creature’s body (but not its gear) is immediately reduced to a fine smear of ashes.
**Speed** 25 feet, fly 50 feet
**Melee** [one-action] halberd +36 (magical, reach 20 feet, versatile S, unholy), **Damage** 3d10+23 piercing
**Melee** [one-action] jaws +34 (magical, reach 15 feet, unholy), **Damage** 4d6+20 piercing plus Grab
**Divine Innate Spells** DC 38, attack +30; **10th** massacre; **9th** disintegrate, falling stars; **7th** paralyze, spell riposte; **6th** toxic cloud; **5th** translocate; **4th** translocate (at will); **Constant (10th)** truesight
**Consume Soul** [two-actions] (divine) The obcisidaemon consumes a soul from their cloak to gain one of the following effects. A soul consumed in this way can’t be resurrected except by a wish ritual or a similarly powerful effect.
**Empower Spell** The obcisidaemon gains a +2 status bonus to their spell DCs and spell attack modifiers until the end of their next turn.
**Empower Weapon** The obcisidaemon’s weapon gains the effects of a greater flaming, greater frost, greater shock, or wounding rune until the end of their next turn.
**Healing** (healing, vitality) The daemon regains 8d8+64 Hit Points.
**Inherit Soul** [reaction] (divine, incapacitation) **Trigger** The obcisidaemon slays a creature; **Effect** The obcisidaemon attempts to draw the creature’s soul into their cloak of souls. The triggering creature must attempt a DC 38 Fortitude save. On a failure, its soul is consumed and added to the cloak of souls. If the obcisidaemon’s cloak can’t hold any more souls, the daemon can release one of the souls as a free action; otherwise, the soul isn’t absorbed.
#### tempest-incarnate | NPC Core
Tempest Incarnate
Creature 19
Rare Medium Human Humanoid
**Perception** +29
**Languages** Common, Sussuran, Thalassic
**Skills** Acrobatics +35, Intimidation +37, Nature +34, Stealth +35, Survival +31
**Str** +2, **Dex** +5, **Con** +3, **Int** +1, **Wis** +4, **Cha** +6
**Wind Rider** A tempest incarnate ignores penalties and difficult terrain from strong winds. When flying, they don’t need to Fly each round to avoid falling.
**Items** +2 greater resilient explorer’s clothing, +2 greater striking handwraps of mighty blows
**AC** 40; **Fort** +30, **Ref** +34, **Will** +31
**HP** 360; **Resistances** cold 15, electricity 20; **Weaknesses** earthbound vulnerability
**Hurricane Cloak** (air, aura, primal) 10 feet. A creature that enters the area must succeed at a DC 38 Athletics check (if on the ground) or Acrobatics check to Maneuver in Flight (if flying) or end its movement. A creature that critically fails is also knocked back 5 feet and falls prone. Creatures making ranged projectile and thrown attacks that pass through the area must succeed on a DC 5 flat check or the attack fails. Massive projectiles, such as thrown boulders, are not affected. A tempest incarnate can activate or deactivate this ability with a single action that has the concentrate trait.
**Earthbound Vulnerability** A tempest incarnate who is hit by or fails a saving throw against an effect that prevents them from flying (such as earthbind or Felling Strike) takes 20 mental damage in addition to the usual effects.
**Speed** 25 feet, fly 60 feet; swiftness
**Melee** [one-action] fist +32 (agile, finesse, magical, nonlethal, unarmed), **Damage** 3d4+8 bludgeoning plus 3d12 electricity and Push 10 feet
**Primal Spontaneous Spells** DC 44, attack +37; **10th** (1 slot) cataclysm; **9th** (4 slots) detonate magic (items that grant flight only), wrathful storm; **8th** (4 slots) arctic rift, chain lightning; **7th** (4 slots) fly, unfettered pack; **6th** (4 slots) field of life, truesight; **5th** (4 slots) control water, environmental endurance; **4th** (4 slots) hydraulic torrent, unfettered movement; **3rd** (4 slots) haste, wall of wind; **2nd** (4 slots) mist, water breathing; **1st** (4 slots) air bubble, gust of wind; **Cantrips (10th)** caustic blast, electric arc, frostbite, know the way, sigil
**Intimidating Storm** [one-action] (emotion, fear, mental) A creature that fails a saving throw against a cataclysm or wrathful storm spell cast by the tempest incarnate becomes frightened 2 (or frightened 3 on a critical failure). A creature can only be frightened once by each casting of wrathful storm.
**Swiftness** The tempest incarnate’s movement doesn’t trigger reactions.
#### ancient-requiem-dragon | Monster Core 2
Ancient Requiem Dragon
Creature 20
Uncommon Gargantuan Divine Dragon
**Perception** +36; darkvision, lifesense 120 feet, scent (imprecise) 60 feet, status sight
**Languages** Chthonian, Common, Daemonic, Draconic, Empyrean, Requian
**Skills** Acrobatics +32, Athletics +38, Diplomacy +34, Medicine +41, Religion +38, River of Souls Lore +34
**Str** +10, **Dex** +6, **Con** +7, **Int** +6, **Wis** +10, **Cha** +7
**Soul Journey** (divine, exploration) The dragon spends 1 hour traveling through planar channels to reach the afterlife, and then reaches any point in it. This has the effects of interplanar teleport, except that the dragon can arrive precisely where they like on any major plane.
**Status Sight** The requiem dragon automatically knows the Hit Points of all creatures they can see.
**AC** 44; **Fort** +33, **Ref** +30, **Will** +36
**HP** 370; **Immunities** death effects, paralyzed, sleep
**Soul Anchor** [reaction] (divine) **Trigger** A creature within 60 feet would drop to 0 Hit Points; **Effect** The dragon anchors the triggering creature’s soul to its body. The creature remains at 1 Hit Point, becomes doomed 2, and gains fast healing equal to the dragon’s level for 1 minute. The creature becomes temporarily immune to further Soul Anchor usages for 24 hours.
**Withhold Death** [reaction] (divine) **Trigger** The dragon is critically hit by an attack; **Effect** The dragon resists the loosening of its own soul, preventing some of the damage. The dragon gains resistance 20 to all damage against the triggering attack.
**Speed** 60 feet, fly 180 feet, swim 60 feet
**Melee** [one-action] horn +38 (magical, reach 20 feet), **Damage** 4d10+15 piercing plus 2d8 spirit
**Melee** [one-action] claw +38 (agile, magical, reach 15 feet), **Damage** 4d6+15 slashing plus 2d8 spirit and Grab
**Melee** [one-action] tail +36 (magical, reach 25 feet), **Damage** 4d8+15 bludgeoning plus 2d8 spirit
**Divine Innate Spells** DC 39; **10th** heal (x2); **9th** heal (x3); **Cantrips (10th)** stabilize
**Dooming Breath** [two-actions] (divine, spirit) Soul energy erupts from the dragon’s mouth, dealing 16d8 spirit damage in a 120-foot line (DC 42 basic Reflex save). Undead creatures who fail the save must also succeed at a DC 30 Will save or become doomed 1. If the target is already doomed, the doomed value increases by 1 (to a maximum of doomed 4). The dragon can’t use Dooming Breath again for 1d4 rounds.
**Draconic Frenzy** [two-actions] The dragon makes two claw strikes and one tail strike in any order.
**Draconic Momentum** The dragon recharges their Dooming Breath whenever they score a critical hit with a Strike.
**Redirect River** [one-action](concentrate, death, divine) The requiem dragon redirects a small portion of the afterlife, using their body as a spiritual connection. The river swells around them, filling the area in a 15-foot emanation for 1 round, becoming difficult terrain to all other creatures. Additionally, creatures that begin their turn in the emanation or enter it for the first time each round must succeed a DC 42 basic Fortitude save or become drained 1 and doomed 1. If the target is already drained or doomed, the value increases by 1 (to a maximum of 4). The dragon can Sustain the effect.
**Soul Shield** [two-actions] (concentrate, divine) **Frequency** once per day; **Effect** The requiem dragon uses their life essence to create a shield of spiritual energy around a creature within 60 feet. The shield creates a link between the dragon and the creature with the effects of share life except that the effect doesn’t end regardless of distance and remains for 1 hour. In addition, the creature gains resistance 10 to physical and spirit damage that applies to the half of damage it receives. The dragon can Dismiss the effect.
#### aeon-pleroma | Monster Core
Pleroma
Creature 20
Large Aeon Monitor
**Perception** +37; darkvision, lifesense 120 feet, truesight
**Languages** envisioning
**Skills** Acrobatics +33, Arcana +38, Deception +34, Diplomacy +34, Occultism +38, Religion +39, Stealth +35
**Str** +6, **Dex** +7, **Con** +6, **Int** +8, **Wis** +9, **Cha** +6
**Envisioning** (aura, divine, mental) 100 feet. A pleroma can communicate mentally with any creatures in the aura using wordless psychic projections. They don’t need to share a language, though the aeon’s meaning to non-aeons can be vague and is often mysterious. An aeon can use this ability to communicate flawlessly with any other aeon on the same plane as itself.
**AC** 45; **Fort** +32, **Ref** +31, **Will** +37; +1 status to all saves vs. magic
**HP** 335, regeneration 20 (deactivated by spirit); **Immunities** vitality, void; **Weaknesses** spirit 20
**Reality Twist** [reaction] **Trigger** The pleroma critically fails a saving throw; **Effect** The critical failure becomes a normal failure.
**Speed** fly 40 feet; unfettered movement
**Melee** [one-action] touch of creation +36 (agile, magical, vitality), **Damage** 5d8+16 vitality
**Melee** [one-action] touch of destruction +36 (agile, magical, void), **Damage** 5d8+16 void
**Divine Innate Spells** DC 47, attack +39; **10th** manifestation; **9th** banishment, blessed boundary, detonate magic, overwhelming presence; **8th** disintegrate (×2), unrelenting observation; **7th** interplanar teleport, retrocognition; **5th** creation (at will); **4th** create food (at will), shape stone (at will); **3rd** hypercognition (at will); **2nd** shape wood (at will); **1st** create water (at will); **Cantrips (10th)** vitality lash, void warp; **Constant (8th)** truesight; **Constant (4th)** unfettered movement
**Generate Sphere** [two-actions] (concentrate, divine) The pleroma manifests a 2-foot-diameter sphere of energy—either a white sphere of creation that hovers above their left hand or a black sphere of oblivion above their right. This action has the vitality trait for a sphere of creation or the void trait for a sphere of oblivion. A sphere vanishes after 1 minute, when it is more than 300 feet from the pleroma, or when the pleroma Generates a Sphere of that type again. A sphere of oblivion winks out of existence when it vanishes, but a sphere of creation explodes in blinding light—each creature in a 30-foot emanation must succeed at a DC 43 Fortitude save or be permanently blinded. This is a light effect.
**Propel Sphere** [one-action] (concentrate, divine) **Requirements** The pleroma has a sphere of creation or sphere of oblivion active; **Effect** The pleroma makes one of its spheres fly 10 feet in any direction, ignoring difficult terrain and greater difficult terrain. A sphere of creation creates new matter in its path, which the pleroma can have manifest as normal terrain, difficult terrain, greater difficult terrain, or a cube of solid mater (such as clay, wood, or stone). A sphere of oblivion destroys unattended objects it touches, though larger objects are destroyed at a rate of one 10-foot cube per round of contact. The sphere can enter the space of a creature; when it does, the creature takes 20d6 damage with a DC 43 Fortitude save. This is an incapacitation effect.
**Success** The creature takes no damage and is pushed out of the sphere to the nearest open space of the GM’s choice.
**Failure** The creature takes full damage; this is vitality damage for a sphere of creation or void damage for a sphere of oblivion, but it can damage any type of creature regardless of its normal immunities. The creature is then pushed out of the sphere as on a success. A creature reduced to 0 HP is slain instead of being pushed out, either merged with new matter for a sphere of creation or completely destroyed for a void of oblivion; the creature can be restored only via a wish ritual or similarly powerful effect. This is a death effect.
**Critical Failure** As failure, but the creature takes double damage.
#### vrolikai-death-demon | Monster Core
Vrolikai
Creature 20
Large Demon Fiend Unholy
**Perception** +34; darkvision, truesight
**Languages** Chthonian, Draconic, Empyrean, Necril; telepathy 100 feet
**Skills** Acrobatics +37, Arcana +33, Athletics +36, Deception +36, Intimidation +38, Religion +34, Stealth +34, Survival +34
**Str** +10, **Dex** +7, **Con** +9, **Int** +6, **Wis** +6, **Cha** +8
**AC** 45; **Fort** +35, **Ref** +33, **Will** +34; +1 to all saves vs. magic
**HP** 440; **Immunities** death effects; **Weaknesses** cold iron 15, holy 15
**Death-Stealing Gaze** (aura, divine, visual) 30 feet. When a non-demon ends its turn in the aura, it must attempt a DC 38 Fortitude save. If it fails, it becomes doomed 1.
**Speed** 35 feet, fly 50 feet
**Melee** [one-action] black flame knife +40 (agile, magical, unholy), **Damage** 3d4+18 piercing plus 2d6 void
**Melee** [one-action] jaws +38 (magical, reach 10 feet, unholy), **Damage** 4d12+18 piercing
**Melee** [one-action] stinger +38 (magical, reach 15 feet, unholy), **Damage** 4d8+18 piercing plus mindwarping
**Divine Innate Spells** DC 44; **10th** execute, paralyze, massacre, vampiric exsanguination; **7th** regenerate; **5th** translocate (at will); **Constant (6th)** truesight
**Rituals** DC 44; demonic pact
**Black Flame Knives** [one-action] (divine, unholy) The vrolikai manifests a dagger-shaped blade of what looks like crystallized black flame in each of their four hands. These weapons function as +2 greater striking daggers that deal an additional 2d6 void damage. They fade away into nothingness 1 minute after a vrolikai no longer carries them.
**Consume Death** [one-action] (concentrate, divine, visual) The vrolikai focuses their deathstealing gaze upon a single target they can see within 30 feet. The target must immediately attempt a Fortitude save against death-stealing gaze.
**Success** The creature is unaffected.
**Failure** The creature is affected by deathstealing gaze and becomes drained 1. If the creature was already drained 1 by the deathstealing gaze before attempting the save, a failed save increases the value of the drained condition by 1, to a maximum of drained 4. The vrolikai gains 10 temporary Hit Points, and the drained creature is temporarily immune until the start of the vrolikai’s next turn.
**Critical Failure** As failure, but the creature increases the amount of drain by 2.
**Focused Flames** [two-actions] The vrolikai attacks a single target with all of their black flame knives. The demon makes a black flame knife Strike with the following additional effects. This counts toward the vrolikai’s multiple attack penalty as a number of attacks equal to the number of back flame knives the vrolikai used.
**Critical Success** The target takes an additional 2d6 void damage for each knife beyond the first (typically 6d6 extra damage) and takes 4d6 persistent void damage.
**Success** The target takes an additional 2d6 void damage for each knife beyond the first.
**Failure** The vrolikai deals the damage their black flame knife Strike normally deals on a hit.
**Mindwarping** (emotion, mental) The sting of a vrolikai is mind-warping. A creature struck must attempt a DC 44 Will save.
**Critical Success** The creature is unaffected.
**Success** The creature becomes stupefied 1 for 1 minute.
**Failure** The creature becomes stupefied 1. If it’s already stupefied, its stupefied value increases by 1 instead (to a maximum of stupefied 4).
**Critical Failure** As failure, plus the creature is confused for 1 minute.
#### elysian-titan | Monster Core 2
Elysian Titan
Creature 21
Rare Gargantuan Humanoid Titan
**Perception** +36; darkvision, truesight
**Languages** Chthonian, Common, Empyrean; telepathy 100 feet
**Skills** Acrobatics +36, Athletics +43, Crafting +37, Diplomacy +37, Intimidation +35, Religion +37, Survival +37
**Str** +10, **Dex** +7, **Con** +8, **Int** +6, **Wis** +8, **Cha** +6
**Items** +2 greater resilient breastplate, +3 greater striking greatpick
**AC** 46; **Fort** +37, **Ref** +34, **Will** +35; +4 status to all saves vs. mental
**HP** 400; **Immunities** death effects, disease
**Impossible Stature** (aura, divine, illusion, mental) 100 feet. Titans warp perception and distance around them to seem even larger and more imposing. A creature that enters or begins its turn within the emanation must succeed at a DC 44 Will save or its movement toward the titan is movement over difficult terrain (greater difficult terrain on a critical failure) for 1 round.
**Speed** 40 feet, fly 40 feet
**Melee** [one-action] greatpick +41 (fatal d12, magical, reach 30 feet), **Damage** 4d10+20 piercing
**Melee** [one-action] fist +38 (agile, reach 30 feet), **Damage** 4d8+20 bludgeoning
**Ranged** [one-action] piercing flash +35 (agile, fire, light, magical, range increment 200 feet), **Damage** 3d12+10 piercing plus 2d10 fire
**Divine Innate Spells** DC 44; **10th** falling stars, revival; **8th** dispel magic (at will), unfettered movement (at will); **7th** interplanar teleport (at will); **6th** scrying (x3); **5th** sending (x3); **Constant (10th)** truesight
**Titanic Grasp** [one-action] The titan makes a fist Strike against a creature affected by their impossible stature, even if it’s outside of the titan’s normal reach. On a hit, the titan automatically Grabs the creature and, if out of their reach, pulls it within reach.
**Wide Cleave** [two-actions] The titan makes a melee weapon Strike against each foe within their reach. This counts as three attacks for the titan’s multiple attack penalty, but the penalty doesn’t increase until all attacks have been made.
#### ravener | Monster Core 2
Ravener
Creature 21
Rare Gargantuan Dragon Fire Primal Undead Unholy
**Perception** +37; darkvision, scent (imprecise) 60 feet, smoke vision, soulsense 60 feet
**Languages** Common, Draconic, Necril, Pyric
**Skills** Acrobatics +32, Athletics +39, Deception +38, Diplomacy +38, Intimidation +40, Nature +32, Stealth +35
**Str** +9, **Dex** +5, **Con** +9, **Int** +5, **Wis** +6, **Cha** +8
**Smoke Vision** Smoke doesn’t impair a cinder ravener’s vision; it ignores the concealed condition from smoke.
**AC** 47; **Fort** +38, **Ref** +34, **Will** +37; +2 status to all saves vs. primal
**HP** 500, void healing; **Immunities** bleed, death effects, disease, fire, paralyzed, poison, sleep; **Weaknesses** cold 20, holy 20
**Cowering Fear** (aura, emotion, fear, mental) 90 feet, DC 42. A ravener’s frightful presence causes creatures to cower in fear. As long as a creature is at least frightened 2 or more as a result of the ravener’s frightful presence, it’s also immobilized from the fear.
**Soul Ward** An intangible field of necromantic energy protects a ravener from total destruction. A soul ward has 200 maximum Hit Points. Whenever a ravener would be reduced below 1 Hit Point, all damage in excess of what would reduce them to 1 Hit Point is instead dealt to their soul ward. If this damage reduces the soul ward to fewer than 0 Hit Points, the ravener is destroyed. A soul ward’s Hit Points can be restored only via specific ravener abilities such as Consume Soul, Void Breath, or vicious criticals. A ravener who goes more than a week without successfully using Consume Soul to feed on a dying creature starves, and their soul ward loses 1d4 Hit Points each day until they feed. If the ravener’s soul ward loses all its Hit Points while the ravener still has more than 1 HP, they become a ravener husk.
**Reactive Strike** [reaction] Jaws only
**Discorporate** [free-action] **Trigger** The ravener takes excess damage to their soul ward but still has at least 51 Hit Points in their soul ward; **Effect** The ravener draws deeply into their soul ward, discorporating their body into soul energy to escape. They take 50 damage to their soul ward and their physical body vanishes, reappearing 1d4 hours later in a random location within 1 mile from the location where they used Discorporate.
**Speed** 60 feet, fly 180 feet
**Melee** [one-action] jaws +39 (fire, magical, reach 20 feet), **Damage** 4d12+13 piercing plus 2d6 persistent fire and 2d6 void
**Melee** [one-action] horn +37 (magical, reach 20 feet), **Damage** 4d12+17 slashing plus 2d6 void
**Melee** [one-action] claw +39 (agile, magical, reach 15 feet), **Damage** 4d10+13 slashing plus 2d6 void
**Melee** [one-action] tail +37 (magical, reach 25 feet), **Damage** 4d8+13 slashing plus 2d6 void
**Melee** [one-action] wing +37 (agile, magical, reach 20 feet), **Damage** 4d8+13 slashing plus 2d6 void
**All Becomes Flame** [one-action] (curse, fire, primal) The ravener curses a creature within 60 feet to have their magic replaced with primordial flames. The creature must attempt a DC 42 Will save. Regardless of the result, the target becomes temporarily immune for 1 day.
**Critical Success** The creature is unaffected.
**Success** The creature is cursed for 1 round. While cursed, any spells that the creature casts gain the fire trait and have their damage type changed to fire damage, regardless of the original damage type or types of the spell. Additionally, any magical items that the cursed target holds or wields are affected in the same manner, such as changing the cold damage of a frost rune to fire damage. The cursed creature can attempt to temporarily suppress the curse as an action, which has the concentrate trait. If the creature succeeds a DC 42 Will save, the curse is suppressed until the end of their turn.
**Failure** As success, but the curse’s duration is 1 hour.
**Critical Failure** As success, but the curse’s duration is 1 day, and the DC to suppress the curse increases to DC 44.
**Consume Soul** [free-action] (death, primal) DC 44
**Stoke the Flames** [one-action] (fire, primal) The ravener intensifies nearby fires. Every foe within 60 feet taking persistent fire damage takes 5d6 fire damage.
**Void Breath** [two-actions] (primal, void) The ravener breathes a blast of necrotic flame that deals 20d6 fire damage plus 4d6 persistent void damage (DC 44 basic Reflex save). A creature that fails its save is also drained 1 (or drained 2 on a critical failure). If a creature is drained by the ravener’s Void Breath, the ravener’s soul ward gains 5 HP. The ravener can’t use Void Breath again for 1d4 rounds.
**Vicious Criticals** The ravener treats an attack roll as a critical hit on a roll of 19 or 20, as long as the attack roll was a success. Additionally, whenever the ravener makes a critical hit with one of their Strikes, the target must succeed at a Fortitude save or gain the drained 1 condition. If the target already has a drained value of greater than 0, their drained value instead increases by 1, to a maximum of drained 4. Whenever the ravener applies drain to a creature in this way, their soul ward gains 5 Hit Points.
#### thanatotic-titan | Monster Core 2
Thanatotic Titan
Creature 22
Rare Gargantuan Humanoid Titan
**Perception** +36; darkvision, truesight
**Languages** Chthonian, Common, Empyrean; telepathy 100 feet
**Skills** Athletics +45, Crafting +41, Deception +36, Intimidation +38, Religion +38, Stealth +36
**Str** +10, **Dex** +4, **Con** +9, **Int** +8, **Wis** +6, **Cha** +8
**Items** +2 greater resilient full plate, +3 greater striking halberd
**AC** 46; **Fort** +37, **Ref** +34, **Will** +35; +4 status to all saves vs. mental or divine
**HP** 540; **Immunities** death effects, disease
**Impossible Stature** (aura, divine, illusion, mental) 100 feet. Titans warp perception and distance around them to seem even larger and more imposing. A creature that enters or begins its turn within the emanation must succeed at a DC 45 Will save or its movement toward the titan is movement over difficult terrain (greater difficult terrain on a critical failure) for 1 round.
**Reactive Strike** [reaction] The titan can use their Reactive Strike when a creature within their reach uses a concentrate action, in additional to its normal trigger. They disrupt actions on any hit, not just a critical hit—including triggering concentrate actions.
**Speed** 40 feet, fly 40 feet
**Melee** [one-action] halberd +42 (magical, reach 40 feet, versatile S), **Damage** 4d10+25 piercing
**Melee** [one-action] foot +39 (agile, reach 30 feet), **Damage** 4d8+20 bludgeoning
**Ranged** [one-action] void chunk +39 (brutal, range increment 200 feet, void), **Damage** 3d12+10 bludgeoning plus 2d10 void and void explosion
**Divine Innate Spells** DC 45; **10th** falling stars, massacre; **8th** dispel magic (at will), spiritual epidemic (at will), suggestion (at will); **7th** spell riposte; **6th** scrying (x3); **5th** sending; **Constant (10th)** truesight
**Divine Rituals** DC 45; planar servitor, resurrect
**Godslayer** [free-action] (divine) **Trigger** The titan damages a creature capable of using divine spells or abilities; **Effect** The creature must attempt a DC 45 Will save.
**Critical Success** The creature is unaffected.
**Success** The creature can’t use divine spells or abilities for 1 round and is frightened 2. Only powerful non-divine magic, such as manifestation, can undo this effect.
**Failure** As success, but the duration is 1 minute.
**Critical Failure** As success, but the duration is unlimited.
**Titanic Charge** [two-actions] The titan Strides twice and makes a melee Strike. If the Strike hits, the titan can cast earthquake centered on the target as a free action.
**Trample** [three-actions] Huge or smaller, foot, DC 45
**Void Explosion** If the titan’s void chunk Strike isn’t a critical failure, the chunk explodes, dealing 10d6 void damage to all creatures in a 20-foot burst (DC 45 basic Reflex save).
**Wide Cleave** [two-actions] The titan makes a melee weapon Strike against each foe within their reach. This counts as three attacks for the titan’s multiple attack penalty, but the penalty doesn’t increase until all attacks have been made.
#### green-man | Monster Core 2
Green Man
Creature 24
Rare Medium Leshy Plant
**Perception** +42; darkvision, plantsense 60 feet
**Languages** Arboreal, Fey, Wildsong; green tongue
**Skills** Acrobatics +39, Athletics +40, Deception +40, Diplomacy +40 (+44 vs. plants), Intimidation +40 (+44 vs. plants), Nature +48, Stealth +41, Survival +44
**Str** +12, **Dex** +9, **Con** +11, **Int** +7, **Wis** +10, **Cha** +8
**Green Tongue** A green man can communicate with plants, with the effects of speak with plants, and can use Diplomacy to Make an Impression on plants and Request things from plants.
**Plantsense** A green man can sense life force via plants. This allows them to observe a living or undead creature’s vital essence within 60 feet of the green man, but they can also use this precise sense to observe any living or undead creature within 60 feet of any plant matter within 120 feet of the green man. This allows the green man to see living things through solid plant matter, as well as seeing through other barriers if there are plants on the other side.
**AC** 51; **Fort** +43, **Ref** +39, **Will** +42
**HP** 525; **Weaknesses** axes 20, fire 20; **Resistances** bludgeoning 20, piercing 20
**Green Caress** (aura, incapacitation, plant, primal) 60 feet. Living creatures in the area other than plants slowly transform into non-creature plants. The green man can exclude creatures from this effect, but they must be aware of a creature’s presence and location to do so. A non-plant creature in the area must attempt a DC 45 Fortitude save immediately before the start of its turn.
**Critical Success** The creature is unaffected, or if it is slowed by green caress, it reduces its slowed value by 2.
**Success** The creature is unaffected, or if it is slowed by green caress, it reduces its slowed value by 1.
**Failure** The creature becomes slowed 1, or if it was already slowed by green caress, increases the slowed value by 1, as their body transforms more and more into a non-creature plant. If the creature ever becomes slowed to the point they have no actions left for their turn, they become an inanimate plant, a condition that can only be reversed by manifestation or similarly powerful magic.
**Critical Failure** As failure, except the creature becomes slowed 2 (or increases the condition value by 2).
**Root In Place** [reaction] **Trigger** A creature within the green man’s reach uses a move action or leaves a square during a move action it’s using; **Effect** The green man lashes out to hold the foe in place. The green man makes a vine Strike against the triggering creature. If the attack hits, the green man disrupts the action. If the creature was Flying when its action was disrupted, it falls.
**Speed** 40 feet, climb 40 feet
**Melee** [one-action] vine +46 (deadly 3d12, reach 30 feet, versatile P), **Damage** 4d10+27 bludgeoning plus Absorb Magic and Improved Grab
**Ranged** [one-action] thorn +43 (fatal d12, range increment 120 feet, reload 0), **Damage** 4d8+27 piercing plus embed
**Primal Innate Spells** DC 48; **10th** heal (x3), manifestation (x3), nature’s pathway (at will), regenerate (x3), truesight; **9th** energy aegis; **8th** fly, unfettered movement; **Cantrips (10th)** detect magic, read aura
**Rituals** DC 48; awaken animal, commune, control weather, plant growth, primal call; green rituals
**Absorb Magic** [one-action] The green man’s vines leach away magic and transform it into life essence for the green man. On a successful vine Strike, the green man attempts to counteract one spell active on the target (typically one vexing the green man, or determined randomly if they aren’t aware of specific effects), with a counteract rank of 10 and a modifier of +38. If the effect is counteracted, the green man gains 30 temporary Hit Points that last for 10 minutes.
**Embed** The green man’s thorns embed themselves into any creature they damage, taking root into the ground. A target damaged by a thorn has its Speeds halved, and it can’t Step, Fly, or otherwise leave the ground until the thorn is removed. Removing a thorn requires 3 Interact actions, which don’t have to be consecutive. If the creature performing the final action doesn’t succeed at a DC 45 Medicine check as part of that action, the target takes 10d6 piercing damage upon the thorn’s removal.
**Focus Vines** [two-actions] The green man focuses all their vines against a single vexing foe, making a single vine Strike. On a success, the target takes 5d10 additional bludgeoning damage and is affected by Absorb Magic three times. Even on a failure, the target takes the normal effects of a hit with a vine Strike, but on a critical failure, the vines miss completely.
**Green Grab** A green man can use their Improved Grab action against a creature of any size.
**Green Rituals** A green man can perform all their rituals without secondary casters, relying on their own primal ties to the vital essence in spirits of nature. A green man’s awaken animal and primal call rituals work on plants instead of their usual range of choices. Most green men also know the ritual to create various types of leshies and possibly even magic allowing the creation of arboreals or more powerful plant creatures.
**Vine Forest** [two-actions] The green man lashes out with all six vines to attack many opponents. They make up to six vine Strikes, each against a different target; this counts as one attack for their multiple attack penalty, increasing only after all the attacks are made.
#### hekatonkheires-titan | Monster Core 2
Hekatonkheires Titan
Creature 24
Rare Gargantuan Aberration Titan
**Perception** +43; darkvision, truesight
**Languages** Aklo, Chthonian, Common, Empyrean; telepathy 100 feet
**Skills** Acrobatics +42, Athletics +48, Intimidation +45, Occultism +41, Survival +39
**Str** +12, **Dex** +10, **Con** +12, **Int** +7, **Wis** +7, **Cha** +9
**AC** 52, all-around vision; **Fort** +44, **Ref** +40, **Will** +37; +4 status to all saves vs. mental or divine
**HP** 500; **Immunities** death effects, disease
**Impossible Stature** (aura, divine, illusion, mental) 100 feet. Titans warp perception and distance around them to seem even larger and more imposing. A creature that enters or begins its turn within the emanation must succeed at a DC 48 Will save or its movement toward the titan is movement over difficult terrain (greater difficult terrain on a critical failure) for 1 round.
**Reactive Strike** [reaction] The hekatonkheires gains 99 extra reactions on their turn that they can use only to make Reactive Strikes.
**Speed** 60 feet, fly 60 feet; unfettered movement
**Melee** [one-action] empty weapon +45 (magical, reach 50 feet, versatile P and S), **Damage** 4d12+18 bludgeoning plus 2d12 force
**Ranged** [one-action] empty weapon +43 (magical, thrown 200 feet, versatile P and S), **Damage** 4d12+18 bludgeoning plus 2d12 force
**Occult Innate Spells** DC 48; **9th** interplanar teleport, phantasmagoria, seize soul, translocate; **Constant (10th)** truesight, unfettered movement
**Demolish Veil** [free-action] **Frequency** once per month; **Trigger** The titan casts interplanar teleport; **Effect** The titan arrives in a storm of shattered planar barriers. This has the effects of a 10th-rank wrathful storm.
**Hundred-Dimension Grasp** [one-action] The titan reaches between realities to drag foes closer. They attempt an Athletics check and compare the result to the Fortitude Dcs of all foes within 120 feet. On a success, a foe is teleported to any square the titan chooses within 120 feet; on a critical success, it’s also paralyzed for 1 round. The titan can Grab any foe brought within 30 feet as a free action.
**Hundred-Handed Whirlwind** [two-actions] The titan overwhelms opponents with blows both conventional and interplanar. They make one empty weapon Strike against each foe within reach. Even on a failed attack (but not a critical failure), the titan deals 24 force damage to the target. This counts as three attacks for the titan’s multiple attack penalty, but the penalty doesn’t increase until all attacks have been made.
**Send Beyond** [one-action] **Requirements** The titan has a creature grabbed or restrained; **Effect** The titan thrusts the creature into a nightmare realm full of lightless hands and eyes. This has the effects of quandary (DC 48). The titan can’t use Send Beyond for 1d4 rounds.
**Shape Emptiness** [free-action] The titan molds a weapon from interstellar darkness. This empty weapon is a +3 major striking weapon in any form. The titan can’t be disarmed of this weapon and it deals an additional 2d12 force damage. If Released, an empty weapon vanishes.
`,Ie={Grab:"Захват",Knockdown:"Нокдаун","Reactive Strike":"Реагирующий удар",Ferocity:"Свирепость","Aquatic Ambush":"Водная засада",Buck:"Брыкаться",Rend:"Раздирать",Trample:"Растоптать","Frightful Presence":"Устрашающее присутствие","Improved Grab":"Улучшенный захват","Improved Knockdown":"Улучшенный нокдаун","Improved Push 5 feet":"Улучшенный толчок 5 футов","Improved Push 10 feet":"Улучшенный толчок 10 футов","Improved Push 15 feet":"Улучшенный толчок 15 футов","Push 10 feet":"Толчок 10 футов","Shield Block":"Блок щитом","Throw Rock":"Бросок камня","Troop Defenses":"Защита отряда","Troop Movement":"Перемещение отряда",Constrict:"Сдавливание","Swallow Whole":"Проглатывание",Push:"Толчок"},We=`35 футов
**Требования** Монстр прячется в воде, а существо, которое его не обнаружило, находится в пределах указанного числа футов.
**Эффект** Монстр перемещается к вызвавшему реакцию существу на расстояние до своей скорости плавания + 10 футов, по воде и по суше. Как только существо оказывается в досягаемости, монстр совершает по нему Удар. Против этого Удара существо {link:1|застигнуто врасплох}.`,oe=n=>`${n}
В строке «Раздирать» указан один из Ударов монстра.
**Требования** Монстр попал по одному врагу двумя Ударами указанного вида подряд в одном раунде.
**Эффект** Монстр автоматически ещё раз наносит этому врагу урон этого Удара.`,Re={"zombie-shambler":{name:"Зомби-шатун",f:{slow:{n:"Медлительность",t:"Зомби постоянно {link:1|замедлен 1} и не может использовать реакции."},"zombie-bite":{n:"Укус зомби",rq:"Зомби держит существо {link:1|схваченным} или {link:2|обездвиженным}",t:"Зомби совершает по этому существу безоружный рукопашный Удар челюстями с модификатором атаки +7, наносящий {damage:1} колющего урона."}}},brownie:{name:"Брауни",f:{"baffling-bluff":{n:"Сбивающая с толку уловка",t:`Проделки брауни сбивают существо с толку. Брауни выбирает одно существо в пределах 30 футов; оно должно совершить спасбросок Воли КС {check:1}. Цель получает временный иммунитет к Сбивающей с толку уловке на 1 минуту.
**Критический успех** Цель не затронута.
**Успех** Цель на мгновение обманута и {link:1|застигнута врасплох} против следующего рукопашного Удара брауни по ней до конца следующего хода брауни.
**Провал** Цель в {link:2|замешательстве} на 1 раунд.
**Критический провал** Цель в {link:3|замешательстве} на 1 минуту. В конце каждого своего хода она может совершить новый спасбросок, чтобы избавиться от {link:4|замешательства}.`}}},wolf:{name:"Волк",f:{"pack-attack":{n:"Атака стаей",t:"Удары волка наносят {damage:1} дополнительного урона существам, находящимся в досягаемости как минимум двух союзников волка."}}},guard:{name:"Стражник",f:{}},cultist:{name:"Культист",f:{"fanatical-frenzy":{n:"Фанатичное исступление",rq:"Культист получил урон и не {link:1|утомлён} и уже не в исступлении",t:"Культист впадает в исступление на 1 минуту. В исступлении культист получает бонус состояния +1 к броскам атаки и бонус состояния +2 к броскам урона, а также штраф −2 к КБ. Культист не может прекратить исступление по своей воле. После исступления культист {link:2|утомлён}."}}},boar:{name:"Кабан",f:{"boar-charge":{n:"Атака кабана",t:"Кабан дважды Перемещается, а затем совершает Удар клыком. Если он переместился хотя бы на 20 футов, он получает бонус обстоятельства +2 к броску атаки."}}},crocodile:{name:"Крокодил",f:{"deep-breath":{n:"Глубокий вдох",t:"Крокодил может задерживать дыхание примерно на 2 часа."},"aquatic-ambush":{n:"Водная засада",t:We},"death-roll":{n:"Смертельное вращение",rq:"Крокодил держит существо {link:1|схваченным}",t:"Крокодил поджимает лапы и быстро вращается, выкручивая жертву. Он совершает Удар челюстями с бонусом обстоятельства +2 к броску атаки по {link:2|схваченному} существу. При попадании он также сбивает существо с ног — оно оказывается {link:3|ничком}. При неудаче он отпускает существо."}}},"kobold-trapper":{name:"Кобольд-ловушечник",f:{"booby-trapped":{n:"С сюрпризом",t:"Кобольд-ловушечник защищает вещи в рюкзаке ловушкой. Чтобы её заметить, нужна успешная проверка Восприятия КС {check:1}, а чтобы обезвредить — две успешные проверки Воровства КС {check:2}. Если открыть рюкзак, не обезвредив ловушку, его содержимое уничтожается, а щепки разлетаются взрывом радиусом 10 футов с центром на рюкзаке, нанося {damage:1} колющего урона (простой спасбросок Рефлекса КС {check:3})."},"construct-trap":{n:"Собрать ловушку",t:"Кобольд-ловушечник сооружает примитивную ловушку на поверхности соседней клетки. Ловушка срабатывает, когда существо в следующий раз оказывается рядом с ней. Существо получает {damage:1} дробящего, колющего или рубящего урона (вид выбирает ловушечник, когда собирает ловушку), простой спасбросок Рефлекса КС {check:1}. При провале существо также получает штраф состояния −5 ко всем скоростям на 1 минуту. Ловушка разрушается, когда срабатывает, или через 8 часов — что наступит раньше. Обычно ловушечник носит с собой материалов на шесть ловушек в день."}}},"bugbear-prowler":{name:"Багбир-лазутчик",f:{bushwhack:{n:"Нападение из засады",t:"Багбир-лазутчик Перемещается на расстояние до 10 футов и пытается Захватить существо, для которого он {link:1|необнаружен}. При успехе он также наносит этому существу урон кулака."},mauler:{n:"Терзатель",t:"Багбир-лазутчик получает бонус обстоятельства +3 к броскам урона по существам, которых он держит {link:1|схваченными}."}}},"gang-leader":{name:"Главарь банды",f:{"deny-advantage":{n:"Не дать преимущества",t:"Главарь банды не {link:1|застигнут врасплох} существами 7-го уровня и ниже, которые спрятались, {link:2|не обнаружены}, берут его в клещи или нападают внезапно."},"evasive-reflexes":{n:"Увёртливость",t:"Когда главарь банды получает успех в спасброске Рефлекса, вместо этого он получает критический успех."},"nimble-dodge":{n:"Проворное уклонение",tr:"Главаря банды выбирает целью атаки атакующий, которого он видит",t:"Главарь банды получает бонус обстоятельства +2 к КБ против вызвавшей реакцию атаки."},"brutal-rally":{n:"Жестокий клич",tr:"Главарь банды совершает критическое попадание по существу",t:"Все союзники, видящие главаря банды, получают бонус обстоятельства +1 к броскам атаки до начала следующего хода главаря."},"gang-up":{n:"Всей толпой",t:"Любой враг {link:1|застигнут врасплох} против рукопашных атак главаря банды из-за взятия в клещи, пока он в рукопашной досягаемости и главаря, и одного из его союзников."},"quick-draw":{n:"Быстрое выхватывание",t:"Главарь банды Взаимодействует, чтобы выхватить оружие, а затем совершает этим оружием Удар."},"sneak-attack":{n:"Внезапная атака",t:"Главарь банды наносит {link:1|застигнутым врасплох} существам дополнительно {damage:1} точного урона."},"surprise-attacker":{n:"Внезапный налёт",t:"В первом раунде боя существа, которые ещё не действовали, {link:1|застигнуты врасплох} главарём банды."}}},"bear-grizzly":{name:"Медведь гризли",f:{mauler:{n:"Терзатель",t:"Медведь гризли получает бонус обстоятельства +2 к броскам урона по существам, которых он держит {link:1|схваченными}."},rush:{n:"Рывок",t:"Медведь гризли Перемещается и в конце движения совершает Удар. Во время этого Перемещения медведь получает бонус обстоятельства +10 футов к скорости."}}},"wolf-dire":{name:"Лютый волк",f:{buck:{n:"Брыкаться",t:`КС {check:1}
Большинство монстров, на которых ездят верхом, могут попытаться сбросить нежеланного или надоедливого всадника, но обычно не делают этого с тем, кому доверяют, если их не напугали и с ними не обращались дурно.
**Триггер** Существо садится на монстра (Оседлать) или, сидя на нём, использует действие «Команда животному».
**Эффект** Вызвавшее реакцию существо должно преуспеть в спасброске Рефлекса против указанного КС, иначе падает с монстра и оказывается {link:1|ничком}. При критическом провале оно также получает {damage:1|дробящего урона} вдобавок к обычному урону от падения.`},"pack-attack":{n:"Атака стаей",t:"Удары лютого волка наносят {damage:1} дополнительного урона существам, находящимся в досягаемости как минимум двух союзников волка."},worry:{n:"Трепать",rq:"Лютый волк держит в челюстях {link:1|схваченное} или {link:2|обездвиженное} существо",t:"Лютый волк яростно треплет существо зубами, нанося {damage:1} урона, простой спасбросок Стойкости КС {check:1}."}}},cockatrice:{name:"Кокатрикс",f:{calcification:{n:"Окаменение плоти",t:"Клевок кокатрикса делает плоть поражённого существа твёрдой. Цель должна преуспеть в спасброске Стойкости КС {check:1}, иначе становится {link:1|замедленной 1} ({link:2|замедленной 2} при критическом провале). Каждый следующий проваленный спасбросок против окаменения плоти увеличивает значение состояния {link:3|замедлен}. Когда окаменение плоти сводит число действий существа к 0, существо становится {link:4|окаменевшим}. Если существо не {link:5|окаменело}, состояние {link:6|замедлен} проходит, когда минует 1 минута без проваленных спасбросков против окаменения плоти. Каждые 24 часа после того, как жертва стала {link:7|окаменевшей}, она может совершить спасбросок Стойкости КС {check:2}, чтобы прийти в себя. При успехе она снова становится плотью, но следующие 24 часа {link:8|замедлена 1}. При критическом успехе существо восстанавливается и не {link:9|замедлено}. При провале существо остаётся {link:10|окаменевшим}, но может попробовать снова через 24 часа. При критическом провале окаменение навсегда, и больше пытаться нельзя."}}},wight:{name:"Умертвие",f:{"grave-weapon":{n:"Могильное оружие",t:"Умертвие связано с кинжалом, с которым его похоронили. Другие умертвия могут быть связаны с другим оружием."},"final-spite":{n:"Последняя злоба",tr:"ОЗ умертвия опускаются до 0",t:"Умертвие совершает Удар, прежде чем будет уничтожено. Этот Удар может наложить разлагающую злобу, но подпитка злобой не действует."},"fueled-by-spite":{n:"Подпитка злобой",t:"Каждый раз, когда существо теряет ОЗ из-за проклятия разлагающей злобы, наложенного умертвием, умертвие получает 3 временных ОЗ."},"corrupting-spite":{n:"Разлагающая злоба",t:"Безоружные атаки умертвия и связанное с ним оружие накладывают проклятие, от которого существо слабеет и озлобляется. Если умертвие накладывает разлагающую злобу на существо, уже поражённое ею, жертва совершает новый спасбросок, а результат лучше провала не учитывается. Живой гуманоид, умерший под действием проклятия, через 1d4 раунда встаёт умертвием под властью умертвия, убившего его. Порождённое умертвие не может накладывать разлагающую злобу и {link:1|неуклюже 2}. Если его создатель погибнет или примерно через месяц существования, новое умертвие обретает самостоятельность и становится обычным умертвием; **Спасбросок** Стойкость КС {check:1}; **Стадия 1** {link:2|истощён 1} (1 раунд); **Стадия 2** {link:3|истощён 2} и не считает союзниками никаких существ (1 раунд); **Стадия 3** как стадия 2, но {link:4|истощён 3} (1 раунд); **Стадия 4** как стадия 2, но {link:5|истощён 4} (1 раунд)."}}},"great-cat-tiger":{name:"Тигр",f:{pounce:{n:"Прыжок на добычу",t:"Тигр Перемещается и в конце движения совершает Удар. Если в начале этого действия тигр прятался, он остаётся спрятанным до окончания Удара этой способности."},"sneak-attack":{n:"Внезапная атака",t:"Тигр наносит {link:1|застигнутым врасплох} существам дополнительно {damage:1} точного урона."},wrestle:{n:"Борьба",t:"Тигр совершает Удар когтем по существу, которое он держит. При попадании это существо сбито с ног и оказывается {link:1|ничком}."}}},kelpie:{name:"Келпи",f:{"captivating-lure":{n:"Пленительная приманка",t:`Келпи внушает одному существу в пределах 60 футов непреодолимое влечение к себе. Цель видит в келпи желанного человека (если келпи в облике гуманоида) или великолепного скакуна (если келпи в облике коня) и должна совершить спасбросок Воли КС {check:1}.
**Критический успех** Существо не затронуто и получает временный иммунитет к Пленительной приманке на 24 часа.
**Успех** Существо {link:1|одурманено 1} на 1 раунд, затем получает временный иммунитет к Пленительной приманке на 24 часа.
**Провал** Существо {link:2|заворожено} и должно тратить все свои действия на то, чтобы как можно быстрее приблизиться к келпи, обходя явные опасности. Если пленённое существо находится рядом с келпи, оно пытается сесть на келпи верхом (если келпи в облике коня) или стоит на месте и ничего не делает. Если келпи атакует существо или если существо, не умеющее дышать под водой, входит в воду, оно освобождается от пленения в конце хода келпи.
**Критический провал** Как провал, но цель не считает воду опасностью и войдёт в воду, даже если не умеет плавать или дышать под водой. Если келпи атакует её или она начинает тонуть, в начале своего следующего хода она может совершить новый спасбросок, но автоматически не освобождается.`},"change-shape":{n:"Изменение формы",t:"Келпи может принять облик любого Среднего или Большого животного конской породы (например, лошади, гиппокампа или пони) или любого Маленького или Среднего гуманоида. Это не меняет её скоростей, а также модификаторов атаки и урона её Ударов."}}},"ice-troll":{name:"Ледяной тролль",f:{"easily-misled":{n:"Легко обмануть",t:"Ледяной тролль получает штраф обстоятельства −4 к КС Восприятия против проверок Обмана."},"furious-carve":{n:"Яростная рубка",tr:"Ледяной тролль получает урон огнём или звуком",t:"Тролль совершает Удар топориком или когтем по случайному существу в досягаемости. Если ледяной тролль получает продолжительный урон огнём, он совершает чистую проверку КС 15, чтобы избавиться от него."},"brutal-sweep":{n:"Жестокий взмах",rq:"Ледяной тролль держит топорик",t:"Тролль описывает топориком широкую дугу, нанося {damage:1} рубящего урона всем существам в эманации 5 футов (простой спасбросок Рефлекса КС {check:1})."},"ice-passage":{n:"Ледяной путь",t:"Ледяному троллю не мешает трудная местность из снега или льда, и ему не нужны проверки Акробатики, чтобы не упасть на скользком льду."},rend:{n:"Раздирать",t:oe("коготь")}}},"goblin-scavenger":{name:"Гоблин-старьёвщик",f:{"big-boom-gun":{n:"Большая бабахалка",t:"Ружьё старьёвщика — до смешного огромная ручная пушка с трейтом «фатальное d12» и шагом дистанции 20 футов. Если Удар ею — критический провал, оружие даёт осечку и взрывается, нанося владельцу {damage:1} урона огнём. Это воинское одноручное оружие, нагрузка 2, цена 10 зм. У него трейты «необычное», «сварганенное» и «гоблин». Трейт «сварганенное» означает, что при проваленном броске атаки этим ружьём владелец должен преуспеть в чистой проверке КС 5, иначе оружие даёт осечку."},"finders-keepers":{n:"Что упало, то пропало",tr:"Существо в пределах 15 футов роняет предмет",rq:"У гоблина-старьёвщика свободна рука",t:"Гоблин-старьёвщик Перемещается на расстояние до своей скорости в соседнюю с предметом клетку и Взаимодействует, чтобы его поднять. Движение, как обычно, вызывает реакции, а действие Взаимодействовать, чтобы поднять предмет, — нет."},"fireworks-barrage":{n:"Шквал фейерверков",rq:"У гоблина-старьёвщика свободна рука",t:`Гоблин-старьёвщик достаёт связку фейерверков и запускает её в точку в пределах 60 футов, где они взрываются, нанося {damage:1} урона огнём и {damage:2} урона звуком во взрыве радиусом 10 футов. Каждое существо в области должно совершить спасбросок Рефлекса КС {check:1}.
**Критический успех** Существо не затронуто. Гоблин-старьёвщик понимает, что это потому, что один фейерверк упал ему под ноги, и получает {damage:3} урона огнём, когда тот взрывается у него перед носом.
**Успех** Существо получает половину урона.
**Провал** Существо получает полный урон и на 1 раунд {link:1|ослеплено светом} и {link:2|оглохло}.
**Критический провал** Как провал, но существо также {link:3|ошеломлено 1}.`},"one-person-s-junk":{n:"Кому хлам, а кому клад",t:"Гоблин-старьёвщик чутьём знает, как пустить хлам в дело. Когда он использует оружие с трейтом «гоблин» или импровизированное оружие, он наносит урон ещё одной костью (уже учтено в Ударах выше)."}}},"orc-gamekeeper":{name:"Орк-егерь",f:{"insistent-command":{n:"Настойчивая команда",t:"Когда егерь получает успех в «Команде животному», вместо этого он получает критический успех; если он получает критический провал — вместо этого провал."},"play-chicken":{n:"Кто первый моргнёт",tr:"Соседний враг промахивается по егерю рукопашной атакой",t:"Егерь пытается поймать зарвавшегося противника и пытается его Захватить."},"animal-tandem":{n:"В паре со зверем",t:"Орк-егерь совершает Удар по существу, соседнему с одним из животных-союзников егеря. При попадании животное-союзник наносит цели урон одной костью — самой большой костью урона среди своих безоружных атак."}}},basilisk:{name:"Василиск",f:{"petrifying-glance":{n:"Каменящий взгляд",tr:"Существо в пределах 30 футов, которое видит василиск, начинает свой ход",t:"Цель должна совершить спасбросок Стойкости КС {check:1}. При провале она {link:1|замедлена 1} на 1 минуту: её тело медленно цепенеет."},"petrifying-gaze":{n:"Каменящий взор",t:"Василиск пристально смотрит на существо, которое видит, в пределах 30 футов. Это существо должно совершить спасбросок Стойкости КС {check:1}. Если оно проваливает спасбросок и ещё не было {link:1|замедлено} Каменящим взглядом или этой способностью, оно становится {link:2|замедленным 1}. Если существо уже было {link:3|замедлено} этой способностью или Каменящим взглядом, проваленный спасбросок делает его {link:4|окаменевшим} навсегда. Существо, {link:5|окаменевшее} таким образом, мгновенно снова становится плотью, если его облить (а не просто обрызгать) свежей кровью василиска не старше 1 часа. Крови одного василиска хватает, чтобы облить 1d4 Средних существ."}}},yeti:{name:"Йети",f:{snowblind:{n:"Снежная слепота",t:"Когда йети Прячется, любой снегопад делает его скрытым, даже если снег недостаточно густой, чтобы скрыть других существ."},"nightmare-guardian":{n:"Страж от кошмаров",t:"Йети получают бонус состояния +4 к спасброскам против страха, а также заклинаний и способностей, влияющих на сны. Йети, ставший жертвой сверхъестественного кошмара, теряет эту способность и навсегда приходит в ярость, получая бонус состояния +1 к броскам атаки и урона и штраф состояния −1 к КБ."},vanish:{n:"Исчезнуть",tr:"Вне боя йети прячется или {link:1|не обнаружен}, а существо вот-вот его заметит",t:"Йети Перемещается или Карабкается на расстояние до половины своей скорости туда, где может Спрятаться, а затем Прячется. Если результат его новой проверки Скрытности не ниже КС Восприятия вызвавшего реакцию существа, йети остаётся спрятанным."},"arctic-passage":{n:"Арктический путь",t:"Йети не замечает трудной местности из льда или снега."},"grisly-arrival":{n:"Жуткое появление",tr:"Йети попадает по существу в первом раунде боя, а в начале боя йети был спрятан от этого существа",t:"Каждый враг в пределах 30 футов, видевший атаку (включая её цель), должен совершить спасбросок Воли КС {check:1}. При провале существо {link:1|напугано 2}, при критическом провале — {link:2|напугано 4}."},rend:{n:"Раздирать",t:oe("коготь")}}},necromancer:{name:"Некромант",f:{"stench-of-decay":{n:"Смрад тления",t:"От некроманта исходит запах гнили в эманации 5 футов. Живое существо, которое входит в ауру или начинает в ней ход, получает {link:1|тошноту 1}."},"undead-arise":{n:"Нежить, восстань!",t:"Некромант призывает две Средние сущности нежити в разные свободные клетки на расстоянии до 30 футов. По выбору некроманта сущности выглядят как зомби, скелеты или призраки. Сущности преграждают путь, как существа, и их можно атаковать. У каждой сущности 1 ОЗ, а КБ и спасброски — как у некроманта. Своих действий у них нет, и они распадаются, если ОЗ некроманта опускаются до 0. Одновременно у некроманта может быть до четырёх сущностей нежити. Если он призывает ещё одну, самая старая распадается."},"undead-attack":{n:"Нежить, в атаку!",rq:"У некроманта есть хотя бы одна активная сущность нежити",t:"Некромант приказывает всем своим сущностям нежити атаковать. Каждая сущность может Переместиться на расстояние до 20 футов в свободную клетку и совершить Удар. У Удара модификатор атаки +15, он наносит {damage:1} дробящего урона (или духовного, если сущность — дух). У Удара трейт «магический», и штраф за множественную атаку к нему не применяется."},"wave-of-death":{n:"Волна смерти",rq:"Некромант не истощён, и у него есть хотя бы одна активная сущность нежити",t:"Некромант переполняет свои сущности нежити энергией пустоты, и все они взрываются. Каждая сущность уничтожается, нанося {damage:1} урона пустотой каждому существу в эманации 10 футов, простой спасбросок Стойкости КС {check:1}. Существо, попавшее в несколько взрывов, получает урон только один раз. Некромант становится {link:1|истощённым 1}."}}},watchmage:{name:"Маг-дозорный",f:{"arcane-watch":{n:"Магический дозор",t:"Маг-дозорный может Исследовать или Искать, одновременно используя исследовательское действие «Обнаружение магии»."},"counter-escape":{n:"Пресечь побег",tr:"Существо Сотворяет заклинание с трейтом «телепортация» или как реакцию",t:"Маг-дозорный тратит ячейку заклинания того же или более высокого ранга, что и заклинание вызвавшего реакцию существа, и пытается противодействовать этому заклинанию (модификатор противодействия +11)."},"eldritch-arms":{n:"Колдовское оружие",t:"За короткий ритуал длиной 10 минут маг-дозорный выбирает одно оружие или безоружную атаку, через которые может направлять свою магию. Удары мага этим оружием магические и наносят дополнительно {damage:1} урона силой."},"spellbound-strike":{n:"Зачарованный удар",rq:"Маг-дозорный держит оружие, выбранное Колдовским оружием",t:"Маг-дозорный Сотворяет заклинание в 1 или 2 действия, вкладывая его в оружие, и совершает этим оружием Удар. Для штрафа за множественную атаку это считается двумя атаками. При попадании на цель также действует заклинание, но цель получает все обычные защиты от него. Если у заклинания есть цели, его целью становится существо, по которому пришёлся удар, и больше никто. Если заклинание действует на область, цель должна оказаться в области. Взрыв центрируется на углу клетки цели, если она Средняя или меньше, или на углу клетки, ближайшем к центру существа, если оно Большое или больше. Конус или линия исходят из выбранной магом клетки, соседней с целью."}}},"will-o-wisp":{name:"Блуждающий огонёк",f:{glow:{n:"Свечение",t:"20 футов. Блуждающий огонёк по природе невидим, но светится цветным светом, давая яркий свет в ауре, и потому виден."},"magic-immunity":{n:"Иммунитет к магии",t:"Блуждающий огонёк невосприимчив ко всем заклинаниям, кроме шквала силы, загадки и разоблачающего света."},"feed-on-fear":{n:"Питаться страхом",fq:"раз в раунд",rq:"Враг в пределах 15 футов находится под действием эффекта страха или при смерти",t:"Блуждающий огонёк питается ужасом существа. Он восстанавливает 2d4 ОЗ, а если он Погас, его свечение вспыхивает снова."},"go-dark":{n:"Погаснуть",t:"Блуждающий огонёк гасит своё свечение и становится невидимым. Он может прекратить этот эффект, снова использовав это действие. Если он невидимым использует атаку разрядом, дуга электричества выдаёт его место любому наблюдателю, и до своего перемещения блуждающий огонёк для всех наблюдателей лишь спрятан."}}},wraith:{name:"Рэйф",f:{"sunlight-powerlessness":{n:"Бессилие на солнце",t:"На солнечном свету рэйф {link:1|ослеплён} и {link:2|замедлен 2}."},"grip-of-fear":{n:"Хватка страха",t:"Рэйф проникает в грудь соседнего существа и сжимает его сердце. Цель получает {damage:1} ментального урона, простой спасбросок Воли КС {check:1}. При критическом провале существо также {link:1|парализовано} до начала следующего хода рэйфа."},"robes-of-welcome":{n:"Объятия мантии",fq:"раз в раунд",t:"Рэйф окутывает мантией соседнее живое существо, подвергая его объятиям пустоты. Если какое-либо существо уже проклято объятиями пустоты этого рэйфа, рэйф не может наложить их на другое существо."},"void-s-embrace":{n:"Объятия пустоты",t:"Если жертва преуспевает в спасброске против этого проклятия на солнечном свету, проклятие заканчивается. Пока на вас это проклятие, вы преодолеваете сопротивление проклявшего вас рэйфа; **Спасбросок** Воля КС {check:1}; **Стадия 1** при любом освещении жертва {link:1|ослеплена светом} (1 час); **Стадия 2** жертва получает чувство жизни 30 футов, но при любом освещении {link:2|ослеплена} (1 час); **Стадия 3** как стадия 2, но у существа также исцеление пустотой (1 час); **Стадия 4** жертва {link:3|без сознания} и не может очнуться (1 день); **Стадия 5** существо умирает и становится рэйфом, а его тело рассыпается пеплом"}}},"cave-giant":{name:"Пещерный великан",f:{"forceful-fracture":{n:"Сокрушительный раскол",rq:"В досягаемости пещерного великана есть камень любого рода",t:"Пещерный великан бьёт кулаком по камню рядом, раскалывая его на куски, чтобы метать в других существ. Затем великан совершает два дистанционных Удара камнем, каждый — по другому существу. Обе атаки учитываются в штрафе за множественную атаку, но штраф не растёт, пока он не совершит обе."},smear:{n:"Размазать",rq:"В досягаемости пещерного великана есть существо, стоящее рядом со стеной или другой твёрдой вертикальной поверхностью",t:"Пещерный великан хватает существо и бьёт его о стену. Великан совершает проверку Атлетики против КС Рефлекса цели. При успехе пещерный великан Захватывает существо и размазывает его по стене, нанося {damage:1} дробящего урона. При критическом успехе урон удваивается."}}},"big-boss-goblin":{name:"Большой босс гоблинов",f:{"not-me":{n:"Только не я!",tr:"Большого босса гоблинов выбирают целью атаки, а рядом с ним стоит гоблин",t:"Большой босс гоблинов дёргает гоблина под атаку, чтобы тот ответил за всё вместо него. Босс получает бонус обстоятельства +2 к КБ против вызвавшей реакцию атаки. При попадании большой босс гоблинов получает половину урона, а другой гоблин — остальное."},"no-fight-fair":{n:"Без честных боёв",t:"Большой босс гоблинов дерётся грязно, подрубая врагам сухожилия. Каждый раз, когда босс попадает по {link:1|застигнутому врасплох} врагу, существо получает штраф состояния −5 футов к скорости (−10 футов при критическом попадании), пока не восстановит хоть сколько-нибудь ОЗ. Как и любые штрафы к скорости, этот не может опустить скорость существа ниже 5 футов."},"stab-it-stab-it-stab-it":{n:"Коли! Коли! Коли!",t:"Большой босс гоблинов выбирает видимую цель в пределах 30 футов и приказывает союзным гоблинам атаковать. Один гоблин ниже уровнем, чем большой босс, стоящий рядом с целью, может сразу использовать реакцию, чтобы совершить Удар по цели. Кроме того, до начала следующего хода большого босса гоблинов, пока он ведёт их, их атаки по этой цели наносят {damage:1} дополнительных костей урона."}}},"graveknight-captain":{name:"Рыцарь могилы, капитан",f:{"graveknight-s-shield":{n:"Щит рыцаря могилы",t:"Проклятие рыцаря могилы распространяется и на его щит — или его доспех выделяет часть себя, чтобы создать щит. У рыцаря могилы есть щит с характеристиками прочного щита уровня не выше уровня рыцаря − 1. Щит отчасти самостоятелен и сам защищает рыцаря. Когда щит поднят, он сам использует Блок щитом, чтобы уменьшить урон от первой атаки по рыцарю в каждом раунде, и рыцарю не нужно тратить на это реакцию. Щит сам возрождается вместе с рыцарем, и уничтожить его нужно так же, как доспех рыцаря могилы."},"devastating-blast":{n:"Опустошительный выброс",t:"Рыцарь могилы выпускает конус энергии длиной 30 футов. Существа в области получают {damage:1} урона кислотой по области, простой спасбросок Рефлекса КС {check:1}. Рыцарь могилы может использовать эту способность раз в 1d4 раунда."},"graveknight-s-curse":{n:"Проклятие рыцаря могилы",t:`Носить доспех рыцаря могилы очень опасно: сущность рыцаря неизбежно убивает носителя, превращая его плоть в новое тело рыцаря. Снятие проклятия позволяет снять доспех, но если снова его надеть, проклятие вернётся. Если носитель умирает от другой причины, пока на нём доспех, или если возрождение рыцаря завершается раньше, чем носитель умрёт от проклятия, носитель сразу переходит к стадии 3.
Проклятие действует на любого, кто носит доспех рыцаря могилы хотя бы 1 час; **Спасбросок** Воля КС {check:1}; **Начало** 1 час; **Стадия 1** {link:1|обречён 1} и не может снять доспех (1 день); **Стадия 2** {link:2|обречён 2}, штраф состояния −10 футов к скоростям, не может снять доспех (1 день); **Стадия 3** умирает и превращается в рыцаря могилы этого доспеха.`},"ruinous-weapons":{n:"Губительное оружие",t:"Любое оружие и любая безоружная атака рыцаря могилы получает эффекты оружия +1 разящего и руны едкого оружия."}}},"young-whisper-dragon":{name:"Молодой шепчущий дракон",f:{"information-network":{n:"Сеть осведомителей",t:"Дракон может совершить проверку Общества, чтобы Вспомнить информацию, вместо проверки, чтобы Собрать информацию: он припоминает сведения от прежних осведомителей."},"diplomatic-solution":{n:"Дипломатическое решение",tr:"Дракон бросает инициативу",t:"Дракон выбирает целью всех видимых врагов в пределах 60 футов заклинанием «спокойствие», усиленным до ранга, равного половине уровня дракона с округлением вверх (спасбросок Воли КС {check:1}). Дракону не нужно Поддерживать этот эффект, но если он совершит враждебное действие против затронутых, эффект прерывается для всех существ."},"distracting-whisper":{n:"Отвлекающий шёпот",tr:"Дракона выбирают целью атаки",t:"Таинственный голос шепчет на ухо вызвавшему реакцию существу что-то тревожное: вызвавшая реакцию атака получает штраф обстоятельства −2."},"cogitation-breath":{n:"Дыхание раздумий",t:"Дракон выдыхает сбивающие с толку миазмы, нанося {damage:1} ментального урона в конусе 30 футов (простой спасбросок Воли КС {check:1}). Существо, проваливающее спасбросок, {link:1|одурманено 1} ({link:2|одурманено 2} при критическом провале) на 1 минуту. Дракон не может снова использовать Дыхание раздумий 1d4 раунда."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Дыхание раздумий каждый раз, когда совершает критическое попадание Ударом."},"steal-knowledge":{n:"Похитить знание",t:`Дракон вырывает обрывок знаний из разума существа в пределах 60 футов, выбирая навык. Существо должно совершить спасбросок Воли КС {check:1}.
**Успех** Существо не затронуто.
**Провал** В течение следующей минуты существо получает штраф состояния −1 к проверкам этого навыка, а дракон — бонус состояния +1 к использованию этого навыка.
**Критический провал** Как провал, но штраф −2, а бонус +2.`}}},chimera:{name:"Химера",f:{"multiple-reactions":{n:"Несколько реакций",t:"Химера получает в каждом раунде 2 дополнительные реакции, которые может использовать только для Реагирующих ударов. Для каждой реакции она должна использовать разную голову и не может использовать больше одной на одно и то же вызвавшее реакцию действие. Если она теряет одну из голов, она теряет и одну из этих дополнительных реакций."},"three-headed":{n:"Трёхголовая",t:"Любая способность, которая отсекла бы химере голову (например, критическое попадание оружием-головорубом), отсекает одну голову наугад. Потеря головы не убивает химеру (пока у неё остаётся хотя бы одна голова), но она не может совершать Удары потерянной головой и использовать её Драконье дыхание."},"draconic-bite":{n:"Драконий укус",t:"Драконья голова химеры наносит дополнительно {damage:1} урона того типа, что наносит её Драконье дыхание."},"dragon-breath":{n:"Драконье дыхание",t:`Химера выдыхает конус или линию, нанося {damage:1} урона всем существам в области (простой спасбросок КС {check:1}, вид спасброска — ниже). Драконья голова химеры связана с одной из традиций магии; от неё зависят область Драконьего дыхания, тип урона и спасбросок против него. Способность получает соответствующие трейты. Химера не может снова использовать Драконье дыхание 1d4 раунда.
Арканная: линия 60 футов, сила (Рефлекс)
Сакральная: линия 60 футов, духовный урон (Рефлекс); у способности может быть также трейт «святой» или «нечестивый»
Оккультная: конус 30 футов, ментальный урон (Воля)
Природная: конус 30 футов, кислота, холод, электричество, огонь или звук (Рефлекс) либо яд (Стойкость)`},"three-headed-strike":{n:"Удар тремя головами",t:"Химера совершает Удар драконьими челюстями, львиными челюстями и козлиными рогами, каждый со штрафом −2 и по разным существам. Для штрафа за множественную атаку эти Удары считаются одной атакой, и штраф не растёт, пока она не совершит все три атаки."}}},"two-headed-troll":{name:"Двухголовый тролль",f:{"easily-misled":{n:"Легко обмануть",t:"Двухголовый тролль получает штраф обстоятельства −4 к КС Восприятия против проверок Обмана."},"independent-brains":{n:"Два мозга",t:"Каждая голова двухголового тролля бросает свою инициативу и ходит в свой ход. Ни одна голова не может Выждать. В начале хода головы она получает 2 действия и 1 реакцию. Каждый мозг управляет одной рукой, но ногами могут двигать оба. Способность или предмет, отсекающие двухголовому троллю голову (например, оружие-головоруб), не убивают его, пока у него остаётся другая голова, но он теряет ходы, действия и реакции отсечённой головы. Ментальные эффекты, нацеленные на одно существо, действуют только на одну из голов тролля."},"head-regrowth":{n:"Отращивание головы",t:"Регенерация двухголового тролля может отрастить отсечённую голову. Восстановив ОЗ регенерацией, двухголовый тролль совершает чистую проверку КС 10. При успехе недостающая голова полностью восстанавливается. Если двухголовый тролль теряет последнюю голову, он сразу умирает."},"collaborative-chomp":{n:"Совместный укус",t:"Тролль совершает Удар когтем и Захватывает одну цель. Если и то и другое успешно, другая голова может использовать реакцию, чтобы совершить по этому существу Удар челюстями."}}},"nosferatu-malefactor":{name:"Носферату-злодей",f:{"nosferatu-vulnerabilities":{n:"Уязвимости носферату",t:"У носферату есть следующие уязвимости."},revulsion:{n:"Отвращение",t:"Носферату не может по своей воле приблизиться на 10 футов к выставленному напоказ чесноку или выставленному напоказ религиозному символу божества, допускающего святое освящение. Чтобы выставить напоказ чеснок или религиозный символ, существо должно 1 раунд Взаимодействовать (как при Поднятии щита). Если носферату невольно оказывается в пределах 10 футов от предмета отвращения, он получает состояние {link:1|бегущий} и бежит от предмета, пока не закончит действие дальше 10 футов от него. После 1 раунда рядом с предметом отвращения носферату может одним действием с трейтом «концентрация» совершить спасбросок Воли КС {check:1}. При успехе он преодолевает отвращение на 1d6 раундов (на 1 час при критическом успехе)."},stake:{n:"Кол",t:"Магический деревянный кол (например, с руной мощи оружия, под заклинанием «рунное оружие» или подобной магией), вбитый в сердце носферату, опускает его ОЗ до 0 и не даёт ему лечиться выше 0 ОЗ, даже в своём гробу. Чтобы вбить кол, нужно 3 действия, и это работает, только если носферату {link:1|без сознания}. Если кол вынуть, носферату снова может лечиться выше 0 ОЗ, а если он в гробу, отдых длиной 1 час начинается, когда кол вынут. Если, пока кол на месте, отсечь носферату голову и помазать её святой водой, носферату уничтожен."},sunlight:{n:"Солнечный свет",t:"Под прямым солнечным светом носферату сразу становится {link:1|замедленным 1}. Значение состояния {link:2|замедлен} растёт на 1 каждый раз, когда носферату заканчивает ход на солнце, а состояние проходит, когда он уходит с солнца. Если носферату так теряет все действия, он уничтожен."},"change-shape":{n:"Изменение формы",t:"Носферату превращается в рой бледно-серых крыс. Он получает скорость по земле 30 футов и скорость лазания 10 футов и становится Большим. В облике роя носферату может одним действием нанести каждому врагу в пространстве роя {damage:1} колющего урона, простой спасбросок Рефлекса КС {check:1}. Существо, проваливающее спасбросок, также подвергается чуме древних."},"command-thrall":{n:"Приказ рабу",rq:"Один из рабов носферату рядом и может его слышать",t:"Носферату даёт одному из своих рабов один приказ, который раб в свой следующий ход выполняет, как может."},dominate:{n:"Подчинение",t:"Носферату может по желанию сотворять «подчинение» как врождённое сакральное заклинание. Для этого нужно смотреть цели в глаза, и заклинание получает трейт «визуальный». КС спасброска {check:1}; существо, которое преуспевает, получает временный иммунитет к Подчинению этого носферату на 24 часа. Полное уничтожение носферату прекращает подчинение, но если лишь опустить его ОЗ до 0, заклинание не прервётся."},"drink-blood":{n:"Пить кровь",rq:"Последним действием носферату был успешный Удар клыками",t:"Носферату вонзает клыки в существо-цель, чтобы пить его кровь. Для этого нужна проверка Атлетики против КС Стойкости существа. При успехе существо становится {link:1|истощённым 1}, а носферату восстанавливает 13 ОЗ; лишние ОЗ становятся временными. Если Пить кровь у уже истощённого существа, носферату не восстанавливает ОЗ, но значение истощения существа растёт на 1, и жертва умирает, когда становится {link:2|истощённой 5}. Носферату может пить и кровь, слитую в сосуд, чтобы насытиться, но ОЗ от этого не получает. Значение истощения существа-цели уменьшается на 1 в неделю. Переливание крови — нужна успешная проверка Медицины КС {check:1} и достаточно крови или донор — через 10 минут уменьшает значение истощения на 1."},"plague-of-ancients":{n:"Чума древних",t:"**Спасбросок** Стойкость КС {check:1}; **Начало** 1 день; **Стадия 1** {link:1|истощён 1} (1 день); **Стадия 2** {link:2|истощён 2} и {link:3|ослаблен 2} (1 день); **Стадия 3** {link:4|обречён 1}, {link:5|истощён 3} и {link:6|ослаблен 3} (1 день); **Стадия 4** {link:7|обречён 2}, {link:8|истощён 3} и {link:9|ослаблен 3} (1 день); **Стадия 5** {link:10|без сознания} (1 день); **Стадия 6** смерть"}}},"orc-veteran-master":{name:"Орк-мастер-ветеран",f:{"fly-through-battle":{n:"Сквозь битву",t:"Мастер-ветеран получает в каждом раунде дополнительную реакцию, которую может использовать только для Реагирующей погони."},"reactive-pursuit":{n:"Реагирующая погоня",tr:"Враг в досягаемости пытается отойти",t:"Мастер-ветеран Перемещается на расстояние до своей скорости, следуя за врагом и держа его в досягаемости на протяжении всего движения, пока тот не остановится или мастер не пройдёт всю свою скорость."},"staff-swipe":{n:"Размах посохом",t:"Мастер-ветеран увеличивает досягаемость, чтобы сокрушить посохом бо сразу нескольких существ. Он совершает Удар посохом бо по каждому врагу в конусе 15 футов. Для штрафа за множественную атаку это считается двумя атаками, но штраф не растёт, пока он не совершит все атаки."},"reshape-the-battle":{n:"Изменить ход боя",t:"Мастер-ветеран совершает Удар посохом бо. Если он попадает по существу своего размера или меньше, мастер может автоматически Переставить его в любое место в досягаемости посоха бо."}}},"skeletal-titan":{name:"Скелет-титан",f:{"bone-debris":{n:"Груды костей",t:"Кости, которые метает скелет-титан, так велики, что загромождают поле боя. Когда титан попадает по существу атакой костью, снаряд превращает клетку, где стоит существо, в трудную местность (если существо занимает несколько клеток — одну из них по выбору титана). Если титан промахивается атакой костью, трудной местностью вместо этого становится случайная клетка рядом с существом."},"mountain-slam":{n:"Горный удар",t:"Скелет-титан с размаху бьёт горным мечом о землю. Ударная волна наносит {damage:1} дробящего урона всем существам на линии 20 футов (простой спасбросок Рефлекса КС {check:1}). Существо, проваливающее спасбросок, также сбито с ног и оказывается {link:1|ничком}."},trample:{n:"Растоптать",t:`Огромные или меньше, нога, КС {check:1}
Монстр Перемещается на расстояние до удвоенной скорости и может проходить через клетки существ указанного размера, растаптывая каждое существо, в чью клетку входит. За одно использование монстр может растоптать одно и то же существо только один раз. Монстр наносит урон указанного Удара, но растоптанные существа могут совершить простой спасбросок Рефлекса против указанного КС (без урона при критическом успехе, половина урона при успехе, двойной урон при критическом провале).`}}},"ancient-cinder-dragon":{name:"Древний пепельный дракон",f:{"smoke-vision":{n:"Зрение сквозь дым",t:"Дым не мешает пепельному дракону видеть: он не замечает состояния «скрыт» из-за дыма."},"dragon-heat":{n:"Драконий жар",t:"5 футов, {damage:1} урона огнём (простой спасбросок Рефлекса КС {check:1})"},"frightful-presence":{n:"Устрашающее присутствие",t:`90 футов, КС {check:1}
Существо, впервые оказавшееся в области, должно совершить спасбросок Воли.
При любом результате спасброска существо получает временный иммунитет к Устрашающему присутствию этого монстра на 1 минуту.
**Критический успех** Присутствие на существо не действует.
**Успех** Существо {link:1|напугано 1}.
**Провал** Существо {link:2|напугано 2}.
**Критический провал** Существо {link:3|напугано 4}.`},"boiling-blood":{n:"Кипящая кровь",tr:"По дракону совершают критическое попадание рукопашной атакой",t:"Раскалённая кровь дракона выплёскивается на атакующего. Цель получает {damage:1} урона огнём (простой спасбросок Рефлекса КС {check:1})."},"reactive-strike":{n:"Реагирующий удар",t:`Только челюстями.
**Триггер** Существо в досягаемости монстра использует действие воздействия или передвижения, совершает дистанционную атаку или покидает клетку во время действия передвижения.
**Эффект** Монстр совершает рукопашный Удар по вызвавшему реакцию существу. Если это критическое попадание, а триггером было действие воздействия, монстр срывает это действие. Этот Удар не увеличивает штраф за множественную атаку монстра, и штраф к нему не применяется.`},"all-becomes-flame":{n:"Всё станет пламенем",t:`Дракон проклинает существо в пределах 60 футов: его магия сменяется первородным пламенем. Существо должно совершить спасбросок Воли КС {check:1}. При любом результате цель получает временный иммунитет на 1 день.
**Критический успех** Существо не затронуто.
**Успех** Существо проклято на 1 раунд. Пока оно проклято, любой урон, который оно нанесло бы любым способом, становится уроном огнём, каким бы ни был исходный тип урона. Проклятое существо может одним действием подавить проклятие на 1 раунд.
**Провал** Как успех, но проклятие длится 1 час.
**Критический провал** Как успех, но проклятие длится 1 день.`},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар крылом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Погребальное дыхание каждый раз, когда совершает критическое попадание Ударом."},"pyre-breath":{n:"Погребальное дыхание",t:"Дракон выдыхает поток пламени, нанося {damage:1} урона огнём в конусе 60 футов (простой спасбросок Рефлекса КС {check:1}). Существа, критически проваливающие спасбросок, загораются и получают {damage:2} продолжительного урона огнём. Затем на 1 минуту область заполняет чёрный дым. Это действует как заклинание «туман», но заполняет область конуса. Дракон не может снова использовать Погребальное дыхание 1d4 раунда."},"stoke-the-flames":{n:"Раздуть пламя",t:"Дракон раздувает огонь вокруг. Каждый враг в пределах 60 футов, получающий продолжительный урон огнём, получает {damage:1} урона огнём."}}},"animated-broom":{name:"Оживлённая метла",f:{"construct-armor":{n:"Броня конструкта",t:"Как у обычных предметов, у оживлённой метлы есть твёрдость. Твёрдость уменьшает любой получаемый метлой урон на своё значение. Когда ОЗ оживлённой метлы опускаются ниже половины или сразу, когда она получает урон от критического попадания, её броня конструкта ломается: твёрдость пропадает, а КБ снижается до 14."},dust:{n:"Пыль",t:"Существо, по которому попала щетина оживлённой метлы, должно преуспеть в спасброске Стойкости КС {check:1}, иначе потратит следующее действие на кашель. Даже после нескольких попаданий пылью существу достаточно потратить 1 действие на кашель, чтобы прочистить горло. Существа, которые не дышат, невосприимчивы к этому эффекту."}}},commoner:{name:"Простолюдин",f:{"power-of-the-mob":{n:"Сила толпы",t:"Когда три или больше простолюдинов стоят вплотную друг к другу, каждый получает бонус обстоятельства +1 к проверкам Атлетики, чтобы Оттолкнуть, к броскам атаки и броскам урона."}}},"crawling-hand":{name:"Ползучая рука",f:{"mark-quarry":{n:"Отметить добычу",t:"Ползучей руке можно назначить добычу, помазав её каплей крови намеченной жертвы. Если у руки нет добычи, её добычей автоматически становится следующее существо, которому она нанесёт урон. Рука получает бонус обстоятельства +1 к проверкам Восприятия, когда Ищет свою добычу, к проверкам Выживания, когда Выслеживает её, и к броскам урона, когда наносит ей Удары."},"throat-grab":{n:"Хватка за горло",t:"Действует как Захват, но ползучая рука хватает за горло существо Среднего или меньшего размера. Существу, {link:1|схваченному} или {link:2|обездвиженному} так, трудно говорить: на любое действие, требующее речи, включая сотворение заклинаний, оно тратит лишнее действие."}}},"centipede-giant":{name:"Гигантская сколопендра",f:{"giant-centipede-venom":{n:"Яд гигантской сколопендры",t:"**Спасбросок** Стойкость КС {check:1}; **Наибольшая длительность** 6 раундов; **Стадия 1** {damage:1} урона ядом (1 раунд); **Стадия 2** {damage:2} урона ядом и {link:1|застигнут врасплох} (1 раунд) **Стадия 3** {damage:3} урона ядом, {link:2|неуклюж 1} и {link:3|утомлён} (1 раунд)"}}},"gutter-ooze":{name:"Сточная слизь",f:{"motion-sense":{n:"Чувство движения",t:"Сточная слизь чувствует существа поблизости по вибрации и движению воздуха или воды."},"slip-up":{n:"Поскользнуться",tr:"Соседнее существо наносит сточной слизи урон рукопашным Ударом",t:"Часть водянистой протоплазмы сточной слизи выплёскивается под ноги существу, вызвавшему реакцию. Оно должно преуспеть в спасброске Рефлекса КС {check:1}, иначе упадёт {link:1|ничком}."},detritus:{n:"Мусор",t:"Из-за всякого хлама, скапливающегося в городских стоках, тип урона каждого Удара ложноножкой сточной слизи выбирается случайно: дробящий, рубящий или колющий."},"weak-acid":{n:"Слабая кислота",t:"Кислота сточной слизи повреждает только органику — не металл, камень и другие неорганические вещества."}}},badger:{name:"Барсук",f:{}},"fire-wisp":{name:"Огненный огонёк",f:{"smoke-vision":{n:"Зрение сквозь дым",t:"Огненный огонёк не получает состояние «скрыт» из-за дыма."},resonance:{n:"Резонанс",t:"30 футов. Все огоньки вибрируют на частоте своей стихии, резонируя со всеми существами и эффектами с тем же трейтом и усиливая их. Существа в области получают бонус состояния +1 к броскам атаки и урона эффектов с трейтом огня; существо с трейтами стихийного и огня получает этот бонус ко всем броскам атаки и урона."},"accord-essence":{n:"Отдать суть",tr:"Союзник в пределах 30 футов, получавший резонанс огонька в последний час, становится целью атаки",t:"Огонёк взрывается стихийным взрывом. Союзники в пределах 30 футов, получавшие резонанс огонька в последний час, получают временные ОЗ, равные половине текущих ОЗ огонька. Временные ОЗ держатся 1 час."},"in-concert":{n:"Слаженно",t:"Когда огненный огонёк выбрасывает критический провал проверки, чтобы Помочь, он получает провал, а при успехе — критический успех."}}},torchbearer:{name:"Факельщик",f:{"torch-combatant":{n:"Бой с факелом",t:"Факельщик умело дерётся факелом и наносит {damage:1} стойкого урона огнём, когда критически попадает факелом по существу."}}},"wolf-skeleton":{name:"Скелет волка",f:{"surge-of-speed":{n:"Порыв скорости",t:"Скелет волка Перемещается трижды, но до начала своего следующего хода {link:1|застигнут врасплох}."}}},bodyguard:{name:"Телохранитель",f:{"bodyguard-s-reprisal":{n:"Ответ телохранителя",tr:"Существо атакует того, кого защищает телохранитель",t:"Телохранитель наносит Удар по существу, вызвавшему реакцию."},"bodyguard-s-defense":{n:"Защита телохранителя",t:"Телохранитель даёт соседнему союзнику бонус обстоятельства +2 к КБ до начала своего следующего хода или пока союзник не перестанет быть рядом — что наступит раньше."}}},"boggard-scout":{name:"Боггард-разведчик",f:{"swamp-passage":{n:"Болотный путь",t:"Боггард-разведчик не замечает сложной местности, созданной болотом."},"terrifying-croak":{n:"Пугающее кваканье",t:"Боггард-разведчик издаёт пугающее кваканье. Каждый не-боггард в пределах 30 футов становится {link:1|напуган 1}, если не преуспеет в спасброске Воли КС {check:1}; кто критически преуспел, получает временный иммунитет на 1 минуту."},"tongue-grab":{n:"Хватка языком",t:"Если боггард-разведчик попадает по существу языком, существо становится {link:1|схваченным} боггардом. В отличие от обычного Захвата, существо не {link:2|неподвижно}, но не может уйти за пределы досягаемости языка боггарда. Язык можно отрубить, попав по КБ 13 и нанеся хотя бы {damage:1} рубящего урона. Боггарду это урона не наносит, но он не может наносить Удары языком, пока язык не отрастёт, а на это уходит неделя."}}},"house-drake":{name:"Домашний дрейк",f:{"ferocious-will":{n:"Свирепая воля",tr:"Домашний дрейк преуспевает в спасброске против магического ментального эффекта",t:"Домашний дрейк отправляет в источник эффекта волну магической отдачи, нанося этому существу {damage:1} ментального урона (простой спасбросок Воли КС {check:1}). При провале существо также {link:1|замедлено 1} на 1 раунд."},"silver-breath":{n:"Серебряное дыхание",t:"Домашний дрейк выдыхает 10-футовый конус серебристого тумана. Каждое существо в тумане должно преуспеть в спасброске Воли КС {check:1}, иначе станет {link:1|одурманено 2} на 1 раунд. Домашний дрейк не может снова использовать Серебряное дыхание 1d4 раунда."},"silver-strike":{n:"Серебряный удар",t:"Домашние дрейки точат челюсти о серебряные украшения, пока в зубах не застрянут кусочки серебра. Их Удар челюстями считается серебряным."}}},"zombie-plague":{name:"Чумной зомби",f:{slow:{n:"Медлительность",t:"Как у зомби-шатуна."},"zombie-bite":{n:"Укус зомби",rq:"Зомби держит существо {link:1|схваченным} или {link:2|обездвиженным}",t:"Зомби совершает по этому существу безоружный рукопашный Удар челюстями с модификатором атаки +9, наносящий {damage:1} колющего урона и подвергающий существо зомби-гнили."},"zombie-rot":{n:"Зомби-гниль",t:"Заражённое существо не может исцелить урон от зомби-гнили, пока не излечится от болезни; **Спасбросок** Стойкость КС {check:1}; **Стадия 1** носитель без вредных последствий (1 день); **Стадия 2** {damage:1} урона пустотой (1 день); **Стадия 3** {damage:2} урона пустотой (1 день); **Стадия 4** {damage:3} урона пустотой (1 день); **Стадия 5** смерть, существо сразу встаёт чумным зомби"}}},"bat-swarm-vampire":{name:"Рой летучих мышей-вампиров",f:{echolocation:{n:"Эхолокация",t:"Рой летучих мышей использует слух как точное чувство на указанном расстоянии."},"blood-feast":{n:"Кровавый пир",t:"Каждый враг в пространстве роя получает {damage:1} колющего урона (простой спасбросок Рефлекса КС {check:1}). Существа, проваливающие спасбросок, также получают {damage:2} стойкого урона кровотечением."}}},"animated-armor":{name:"Оживлённый доспех",f:{"construct-armor":{n:"Броня конструкта",t:"Как у оживлённой метлы, но сломанная броня снижает КБ до 13."}}},bandit:{name:"Бандит",f:{"bandit-s-ambush":{n:"Засада бандита",t:"Когда бандит бросает инициативу Обманом или Скрытностью, он может свободным действием попытаться Деморализовать одно существо."},"dread-striker":{n:"Пугающий удар",t:"{link:1|Напуганные} существа {link:2|застигнуты врасплох} бандитом."},"forest-passage":{n:"Лесной путь",t:"Бандит не замечает сложной местности, созданной растениями: кустами, лозами, подлеском."}}},draugr:{name:"Драугр",f:{"the-sea-s-revenge":{n:"Месть моря",t:"На существо, убившее драугра, накладывается заклинание «Проклятие морехода» с КС {check:1}. Проклятие заканчивается, если драугра похоронят в спокойном море, или через 1 неделю."},"grotesque-gift":{n:"Мерзкий дар",t:"Атаки драугра забрызгивают цели гнилой плотью и тухлыми водорослями. Существо, получившее урон от Удара драугра, должно преуспеть в спасброске Стойкости КС {check:1}, иначе его {link:1|тошнит 1} ({link:2|тошнит 2} при критическом провале)."},swipe:{n:"Размах",t:"Драугр вкладывает ненависть в атаку по как можно большему числу врагов. Он совершает рукопашный Удар и сравнивает результат броска атаки с КБ не более чем двух врагов, которые должны быть в пределах его рукопашной досягаемости и рядом друг с другом. Урон бросается один раз и применяется к каждому, по кому пришлось попадание. Размах считается двумя атаками для штрафа за множественную атаку драугра."}}},"flaming-skull":{name:"Пылающий череп",f:{"fiery-explosion":{n:"Огненный взрыв",t:"Уничтоженный пылающий череп взрывается вспышкой огня и костей, нанося каждому соседнему существу {damage:1} колющего урона плюс {damage:2} урона огнём (простой спасбросок Рефлекса КС {check:1})."},"flaming-shroud":{n:"Пламенный покров",t:"Пылающий череп окутан жутким пламенем. Он наносит {damage:1} урона огнём любому бесхозному предмету, которого касается, и Ударом лбом. Когда пылающий череп критически попадает Ударом с уроном огнём, цель загорается и получает {damage:2} стойкого урона огнём."}}},"lycanthrope-wererat":{name:"Крыса-оборотень",f:{"rat-empathy":{n:"Крысиная эмпатия",t:"Крыса-оборотень может общаться с грызунами."},"nimble-dodge":{n:"Проворное уклонение",tr:"Существо выбирает крысу-оборотня целью атаки, и та видит атакующего",t:"Крыса-оборотень получает бонус обстоятельства +2 к КБ против этой атаки."},"change-shape":{n:"Изменение формы",t:"Человек с кулаком +10, урон {damage:1} дробящий, или Маленькая крыса со Скоростью 30 футов и лазанием 10 футов."},"curse-of-the-wererat":{n:"Проклятие крысы-оборотня",t:"Это проклятие действует только на гуманоидов. **Спасбросок** Стойкость КС {check:1}. В каждое полнолуние проклятое существо должно снова преуспеть в спасброске Стойкости, иначе до рассвета превращается в такого же оборотня. Существо под контролем Мастера и полночи буйствует, а затем до рассвета лежит {link:1|без сознания}."},"moon-frenzy":{n:"Лунное безумие",t:"Когда в ночном небе появляется полная луна, оборотень обязан принять гибридный облик и больше не может Изменять форму, становится на один размер больше, его досягаемость увеличивается на 5 футов, а урон челюстей — на 2. Когда луна заходит или восходит солнце, оборотень возвращается в облик гуманоида и {link:1|утомлён} 2d4 часа."},"sneak-attack":{n:"Внезапная атака",t:"Крыса-оборотень наносит {damage:1} дополнительного точного урона существам, {link:1|застигнутым врасплох}."}}},"zombie-brute":{name:"Зомби-громила",f:{slow:{n:"Медлительность",t:"Как у зомби-шатуна."}}},"animated-statue":{name:"Оживлённая статуя",f:{"construct-armor":{n:"Броня конструкта",t:"Как у оживлённой метлы, но сломанная броня снижает КБ до 15."}}},chupacabra:{name:"Чупакабра",f:{pounce:{n:"Прыжок на добычу",t:"Чупакабра Перемещается и в конце перемещения наносит Удар. Если чупакабра начала это действие спрятанной, она остаётся спрятанной до окончания Удара этой способности."},"suck-blood":{n:"Высасывание крови",rq:"Чупакабра держит существо {link:1|схваченным}",t:"Чупакабра высасывает кровь из {link:2|схваченного} существа. Чупакабра на 1 минуту получает состояние {link:3|ускорен} и может использовать лишнее действие только на Удар и Перемещение. Чупакабра не может снова Высасывать кровь, пока так {link:4|ускорена}. Существо, у которого чупакабра высосала кровь, {link:5|истощено 1}, пока не получит исцеление (любое и в любом количестве)."}}},"mage-for-hire":{name:"Наёмный маг",f:{}},"watch-officer":{name:"Офицер стражи",f:{"air-of-authority":{n:"Властный вид",t:"10 футов. Существа в ауре, чей уровень не выше уровня офицера стражи, получают штраф состояния –2 к КС Воли против его попыток Принудить или Деморализовать их."},bravery:{n:"Храбрость",t:"Когда офицер стражи выбрасывает успех спасброска Воли против эффекта страха, он получает критический успех. Кроме того, каждый раз, получая состояние {link:1|напуган}, он уменьшает его значение на 1."},"sudden-charge":{n:"Внезапный рывок",t:"Офицер стражи Перемещается дважды. Если он заканчивает перемещение в пределах рукопашной досягаемости хотя бы одного врага, он может нанести этому врагу рукопашный Удар."}}},"lycanthrope-werewolf":{name:"Волк-оборотень",f:{"wolf-empathy":{n:"Волчья эмпатия",t:"Волк-оборотень может общаться с псовыми."},"change-shape":{n:"Изменение формы",t:"Человек с кулаком +11, урон {damage:1} дробящий, или волк со Скоростью 40 футов и челюстями с Нокдауном."},"curse-of-the-werewolf":{n:"Проклятие волка-оборотня",t:"Это проклятие действует только на гуманоидов. **Спасбросок** Стойкость КС {check:1}. В каждое полнолуние проклятое существо должно снова преуспеть в спасброске Стойкости, иначе до рассвета превращается в такого же оборотня. Существо под контролем Мастера и полночи буйствует, а затем до рассвета лежит {link:1|без сознания}."},"moon-frenzy":{n:"Лунное безумие",t:"Когда в ночном небе появляется полная луна, оборотень обязан принять гибридный облик и больше не может Изменять форму, становится на один размер больше, его досягаемость увеличивается на 5 футов, а урон челюстей — на 2. Когда луна заходит или восходит солнце, оборотень возвращается в облик гуманоида и {link:1|утомлён} 2d4 часа."},"pack-attack":{n:"Атака стаей",t:"Удары волка-оборотня наносят {damage:1} дополнительного урона существам, находящимся в досягаемости как минимум двух его союзников."}}},barghest:{name:"Баргест",f:{"primal-hunt":{n:"Первобытная охота",tr:"Существо в досягаемости баргеста совершает действие передвижения или телепортации",t:"После этого действия баргест может телепортироваться на расстояние до 60 футов в пространство рядом с этим существом."},"change-shape":{n:"Изменение формы",t:"Баргест принимает облик гуманоида, собаки или свой истинный облик. Его размер меняется под новый облик. В облике гуманоида Удар когтем баргеста наносит дробящий урон, а Удара челюстями нет. В облике собаки Скорость баргеста становится 35 футов. У каждого баргеста лишь один облик гуманоида и один облик собаки."},"unhealing-wound":{n:"Незаживающая рана",t:"Существо, получившее урон от когтей баргеста, должно преуспеть в спасброске Стойкости КС {check:1}, иначе станет проклятым. Проклятое существо не может восстанавливать ОЗ иначе как магией, пока не вернётся к максимуму ОЗ. Каждые 24 часа существо может снова пытаться пройти спасбросок против проклятия."}}},"bounty-hunter":{name:"Охотник за головами",f:{"hunt-prey":{n:"Выследить добычу",t:"Охотник за головами назначает своей добычей одно существо, которое видит и слышит, или которое Выслеживает или о котором Собирает сведения. Он получает бонус обстоятельства +2 к проверкам Восприятия, чтобы Искать добычу, к проверкам Выживания, чтобы Выслеживать её, и к проверкам Дипломатии, чтобы Собирать сведения о ней. Эффект длится, пока он снова не использует Выследить добычу."},"running-reload":{n:"Перезарядка на бегу",t:"Охотник за головами Перемещается, делает Шаг или Крадётся, а затем Взаимодействует, чтобы перезарядить оружие."},"precision-edge":{n:"Точный удар",t:"Первый раз за раунд попадая по выслеживаемой добыче, охотник за головами наносит {damage:1} дополнительного точного урона."},"posse-s-edge":{n:"Преимущество погони",t:"Охотник за головами и его союзники получают бонус обстоятельства +1 к броскам инициативы, если среди противников есть его выслеживаемая добыча."}}},burglar:{name:"Взломщик",f:{"deny-advantage":{n:"Не дать преимущества",t:"Взломщик не {link:1|застигнут врасплох} существами 4-го уровня и ниже, которые спрятаны, {link:2|не обнаружены}, окружают его или атакуют внезапно."},"nimble-dodge":{n:"Проворное уклонение",tr:"Взломщик становится целью рукопашной или дистанционной атаки атакующего, которого видит",t:"Взломщик получает бонус обстоятельства +2 к КБ против этой атаки."},mobility:{n:"Подвижность",t:"Когда взломщик Перемещается не больше чем на половину Скорости, это перемещение не вызывает реакций."},"sneak-attack":{n:"Внезапная атака",t:"Взломщик наносит {damage:1} дополнительного точного урона существам, {link:1|застигнутым врасплох}."},"surprise-attack":{n:"Внезапный налёт",t:"В первый раунд боя существа, которые ещё не действовали, {link:1|застигнуты врасплох} взломщиком."}}},"daeodon-dire-boar":{name:"Даэодон",f:{"daeodon-charge":{n:"Натиск даэодона",t:"Даэодон дважды Перемещается, а затем наносит Удар клыком. Если он прошёл хотя бы 20 футов, он получает бонус обстоятельства +2 к броску атаки. Существо Среднего или меньшего размера, по которому пришёлся удар, должно преуспеть в спасброске Рефлекса КС {check:1}, иначе падает {link:1|ничком}."}}},"lycanthrope-werebear":{name:"Медведь-оборотень",f:{"bear-empathy":{n:"Медвежья эмпатия",t:"Медведь-оборотень может общаться с медведями."},"change-shape":{n:"Изменение формы",t:"Средний человек с кулаком +13, урон {damage:1} дробящий, или медведь-гризли со Скоростью 35 футов."},"curse-of-the-werebear":{n:"Проклятие медведя-оборотня",t:"Это проклятие действует только на гуманоидов. **Спасбросок** Стойкость КС {check:1}. В каждое полнолуние проклятое существо должно снова преуспеть в спасброске Стойкости, иначе до рассвета превращается в такого же оборотня. Существо под контролем Мастера и полночи буйствует, а затем до рассвета лежит {link:1|без сознания}."},"hunt-prey":{n:"Выследить добычу",t:"Медведь-оборотень назначает своей добычей одно существо, которое видит и слышит, или которое Выслеживает. Он получает бонус обстоятельства +2 к проверкам Восприятия, когда Ищет добычу, и к проверкам Выживания, когда Выслеживает её. Первый раз за раунд попадая по добыче, он наносит {damage:1} дополнительного точного урона. Эффекты длятся, пока он снова не использует Выследить добычу."},mauler:{n:"Терзатель",t:"Медведь-оборотень получает бонус обстоятельства +2 к броскам урона по существам, которых держит {link:1|схваченными}."},"moon-frenzy":{n:"Лунное безумие",t:"Когда в ночном небе появляется полная луна, оборотень обязан принять гибридный облик и больше не может Изменять форму, становится на один размер больше, его досягаемость увеличивается на 5 футов, а урон челюстей — на 2. Когда луна заходит или восходит солнце, оборотень возвращается в облик гуманоида и {link:1|утомлён} 2d4 часа."}}},"army-ant-swarm":{name:"Рой муравьёв-кочевников",f:{cling:{n:"Вцепиться",tr:"Существо покидает пространство роя",t:"Рой получает {damage:1} урона: муравьи цепляются за существо и продолжают кусать, нанося {damage:2} стойкого колющего урона. Сильный ветер или погружение в воду снижает КС чистой проверки, чтобы прекратить этот стойкий урон, до 5. Любой урон по области, нанесённый существу, уничтожает вцепившихся муравьёв."},"swarming-bites":{n:"Укусы роя",t:"Каждый враг в пространстве роя получает {damage:1} колющего урона (простой спасбросок Стойкости КС {check:1}). Существо, проваливающее спасбросок против Укусов роя, становится {link:1|неуклюжим 1} на 1 раунд. Если, пока действует этот эффект, существо пытается совершить действие концентрации или воздействия, оно должно преуспеть в чистой проверке КС 5, иначе действие пропадает; проверка совершается после траты действия, но до применения его эффектов."}}},cyclops:{name:"Циклоп",f:{"flash-of-insight":{n:"Вспышка прозрения",tr:"Циклоп вот-вот бросит d20",t:"Циклоп заглядывает в скрытый спектр возможных будущих. Вместо броска он получает успех (но не критический успех)."},swipe:{n:"Размах",t:"Циклоп совершает рукопашный Удар и сравнивает результат броска атаки с КБ не более чем двух врагов, которые должны быть в пределах его рукопашной досягаемости и рядом друг с другом. Урон бросается один раз и применяется к каждому, по кому пришлось попадание. Размах считается двумя атаками для штрафа за множественную атаку циклопа."}}},"plague-doctor":{name:"Чумной доктор",f:{"healing-hands":{n:"Исцеляющие руки",t:"Когда чумной доктор сотворяет «Исцеление», он бросает d10 вместо d8."},"improved-communal-healing":{n:"Улучшенное общее исцеление",t:"Когда чумной доктор сотворяет «Исцеление» на одно существо, он также восстанавливает ОЗ, равные уровню заклинания, себе или любому другому существу в пределах дистанции заклинания."}}},sniper:{name:"Снайпер",f:{silencer:{n:"Глушитель",t:"Глушитель — необычный предмет стоимостью 1 см. Он имеет лёгкую массу и крепится к огнестрельному оружию за 1 минуту; обычно снайпер ставит его ещё до боя. При первом выстреле через глушитель он расходуется, а грохот выстрела превращается в тихий звук. На оружии с рассеиванием глушитель не работает."},"concussive-shot":{n:"Оглушающий выстрел",t:"Снайпер наносит Удар аркебузой по существу в пределах первого шага дистанции оружия. При успехе существо должно преуспеть в спасброске Стойкости КС {check:1}, иначе станет {link:1|ошеломлено 1} ({link:2|ошеломлено 2} при критическом провале)."},"full-bore":{n:"Навылет",t:"Снайпер наносит Удар аркебузой по двум существам, стоящим рядом друг с другом. Атака не учитывает малое укрытие, которое одна цель даёт другой. Урон бросается один раз и применяется к каждому существу, по которому снайпер попал. Для штрафа за множественную атаку снайпера это считается двумя атаками."},"sniper-s-edge":{n:"Преимущество снайпера",t:"Дистанционные Удары снайпера наносят {damage:1} дополнительного точного урона существам, {link:1|застигнутым врасплох}."},"surprise-attack":{n:"Внезапный налёт",t:"Все вражеские существа, которые ещё не действовали в бою, {link:1|застигнуты врасплох} снайпером."}}},"storm-hag":{name:"Штормовая карга",f:{coven:{n:"Ковен",t:"Штормовая карга добавляет к заклинаниям своего ковена «Водяной поток», «Грозу» и «Проклятие морехода»."},stormsight:{n:"Штормовое зрение",t:"Ветер, осадки и облака не мешают зрению штормовой карги; она не получает состояние «скрыт» из-за бурь, тумана, осадков и тому подобного."},"voice-of-the-storm":{n:"Голос бури",t:"Штормовая карга может отправить с ветром сказанное сообщение или звук в любое место в радиусе 50 миль, которое она видела и куда может долететь ветер. Она решает, будет ли сообщение отчётливо слышно или едва различимо за ветром. Сообщение доставляется, даже если слушать его некому. Карга может использовать эту способность, чтобы Деморализовать существ, которые слышат её сообщение, — страшными угрозами или тревожным шёпотом о гибели."},"wind-mastery":{n:"Власть над ветром",t:"На штормовую каргу не действуют сильные ветра, природные или магические."},"change-shape":{n:"Изменение формы",t:"Штормовая карга может принять облик любой женщины-гуманоида Среднего размера. Это не меняет её Скорость, бонусы атаки и урона её Ударов, но может изменить тип их урона (обычно на дробящий)."},"storm-passage":{n:"Путь сквозь бурю",t:"Штормовая карга не замечает сложной местности, созданной ветром, дождём и другой штормовой погодой."},stormcalling:{n:"Призыв бури",t:"Штормовая карга может провести особый ритуал управления погодой без помощников, чтобы на 4d12 часов изменить погоду в пределах 5 миль от себя. Основная проверка — Оккультизм КС {check:1}, и результат не может быть хуже провала. Штормовая карга может создавать только ураганы, грозы и смерчи, но в любое время года. Ещё она может унимать природную непогоду, но почти никогда не делает этого по своей воле."}}},"captain-of-the-guard":{name:"Капитан стражи",f:{"aura-of-command":{n:"Аура командования",t:"30 футов. Капитан стражи ободряет подчинённых стражников более низкого уровня, давая им бонус состояния +1 к броскам атаки и бонус состояния +2 к спасброскам Воли."},bravery:{n:"Храбрость",t:"Как у офицера стражи."},"shield-warden":{n:"Страж-щитоносец",t:"Когда щит капитана поднят, он может использовать Блок щитом, когда атакуют соседнего союзника. Тогда щит защищает от урона этого союзника, а не капитана."},"shielded-advance":{n:"Натиск под щитом",rq:"Щит капитана стражи поднят",t:"Капитан стражи наступает, оттесняя врагов щитом. Он Перемещается и Отталкивает в любом порядке. Штраф за множественную атаку к этому Толчку не применяется, но сам Толчок увеличивает штраф капитана."}}},"bear-cave":{name:"Пещерный медведь",f:{mauler:{n:"Терзатель",t:"Медведь получает бонус обстоятельства +4 к броскам урона по существам, которых держит {link:1|схваченными}."},rush:{n:"Рывок",t:"Пещерный медведь Перемещается и в конце перемещения наносит Удар. Во время Перемещения он получает бонус обстоятельства +10 футов к Скорости."}}},"great-cat-smilodon":{name:"Смилодон",f:{"pierce-armor":{n:"Пробить доспех",t:"Смилодон наносит Удар клыками по {link:1|схваченному} или {link:2|обездвиженному} существу. При попадании существо падает {link:3|ничком}; если на нём доспех с твёрдостью 10 или ниже, доспех ломается. Если этот Удар ломает доспех существа или ранит существо без доспеха или в сломанном доспехе, оно также получает {damage:1} стойкого урона кровотечением. Уже сломанный доспех этот Удар больше не повреждает."},pounce:{n:"Прыжок на добычу",t:"Смилодон Перемещается и в конце перемещения наносит Удар. Если смилодон начал это действие спрятанным, он остаётся спрятанным до окончания Удара этой способности."},"sneak-attack":{n:"Внезапная атака",t:"Смилодон наносит {damage:1} дополнительного точного урона существам, {link:1|застигнутым врасплох}."}}},spy:{name:"Шпион",f:{"noble-s-ally":{n:"Союзник знати",t:"Шпион выдаёт себя за доверенного союзника и получает бонус обстоятельства +2, чтобы Собирать сведения или Производить впечатление среди знати этого двора."},"hidden-blade":{n:"Скрытый клинок",t:"Шпион выхватывает оружие и наносит им Удар. Цель Удара {link:1|застигнута врасплох} против этой атаки."},"sneak-attack":{n:"Внезапная атака",t:"Шпион наносит {damage:1} дополнительного точного урона существам, {link:1|застигнутым врасплох}."}}},"zombie-hulk":{name:"Зомби-великан",f:{slow:{n:"Медлительность",t:"Как у зомби-шатуна."},"corpse-throwing":{n:"Метание трупов",t:"Зомби-великан может бросать во врагов трупы Среднего или меньшего размера. Для этого он может бросать и зомби Среднего или меньшего размера — они получают столько же урона, сколько цель, в которую попали. Выживший после броска зомби падает {link:1|ничком}."},"wide-swing":{n:"Широкий замах",t:"Зомби-великан наносит два Удара куском мяса по разным целям в пределах досягаемости."}}},allosaurus:{name:"Аллозавр",f:{"serrated-teeth":{n:"Зазубренные зубы",tr:"Существо, {link:1|схваченное} или {link:2|обездвиженное} челюстями аллозавра, преуспевает в проверке Высвобождения",t:"Пока враг выкручивается, аллозавр смыкает зазубренные зубы, нанося {damage:1} рубящего урона."},"unexpected-ambush":{n:"Неожиданная засада",rq:"Аллозавр спрятан или {link:1|не обнаружен} хотя бы одним существом в пределах 40 футов",t:"Аллозавр бросается вперёд и сбивает ничего не подозревающую добычу с ног. Он Перемещается на расстояние до своей Скорости к этому существу, в свободное пространство в пределах досягаемости Удара хвостом, и наносит врагу Удар хвостом. При попадании аллозавр автоматически преуспевает в свободном действии Нокдаун против цели."},"swallow-whole":{n:"Проглатывание",t:`Большое, 2d6+3 дробящего, Разрыв 15
Монстр пытается проглотить существо указанного размера или меньше, которое держит {link:4|схваченным} или {link:5|обездвиженным} челюстями или пастью. Если проглоченное существо — наибольшего указанного размера, монстр больше не может использовать Проглатывание. Если существо меньше, монстр обычно может проглотить ещё; сколько — решает Мастер. Монстр совершает проверку Атлетики против КС Рефлекса {link:6|схваченного} существа. При успехе он проглатывает существо. Пасть или челюсти монстра больше не держат проглоченное существо, так что монстр снова может наносить ими Удары или Захватывать. Атаковать проглоченных существ монстр не может.
Проглоченное существо {link:1|схвачено}, {link:2|замедлено 1} и должно задержать дыхание, иначе начинает задыхаться. Оно получает указанный урон, когда его проглатывают, и в конце каждого своего хода, пока остаётся проглоченным. Если жертва Высвобождается из состояния «{link:7|схвачен}» от этой способности, она выходит через пасть монстра; при этом освобождаются и другие существа, {link:8|схваченные} пастью или челюстями. Проглоченное существо может атаковать монстра, но только безоружными атаками или оружием лёгкой массы или меньше. Против этих атак монстр {link:3|застигнут врасплох}. Если монстр получает от одной атаки или заклинания колющий или рубящий урон не меньше указанного значения Разрыва, проглоченное существо прорезает себе выход. Существо, освободившееся Высвобождением или прорезав выход, сразу может дышать и покидает пространство монстра.
Если монстр умирает, проглоченное существо могут освободить существа рядом с трупом, потратив вместе 3 действия на то, чтобы вскрыть монстра оружием или безоружной атакой с колющим или рубящим уроном.`}}},"cult-leader":{name:"Глава культа",f:{"protect-the-master":{n:"Защитить господина!",tr:"Главу культа выбирают целью атаки, а рядом с ним стоит культист младше рангом",t:"Глава культа приказывает культисту броситься под атаку. Культист и глава культа меняются местами, и целью атаки становится культист. Если у культиста есть Фанатичное исступление или похожая способность, он может активировать её реакцией, если получает урон от этой атаки."},"gather-converts":{n:"Собрать новообращённых",t:`Короткой страстной фразой глава культа пытается склонить толпу исполнять его волю. Он пытается убедить до четырёх зевак в толпе поднять шум, выступить против человека или группы, уйти, защищать главу культа или успокоиться. Глава культа совершает одну проверку Обмана против наибольшего КС Восприятия среди целей.
**Критический успех** Цели верят лжи и действуют, как велено, 1 минуту. Кроме того, один из зевак остаётся рядом с главой культа — он достаточно увлечён, чтобы вступить в культ. Все остальные цели через 1 минуту раскусывают главу культа, и их отношение к нему ухудшается на одну ступень.
**Успех** Как при критическом успехе, но никто из зевак не вступает в культ насовсем.
**Критический провал** Толпу это не трогает и не забавляет, и её отношение к главе культа ухудшается на одну ступень.`}}},"animated-statue-giant":{name:"Гигантская оживлённая статуя",f:{"construct-armor":{n:"Броня конструкта",t:"Как у оживлённой метлы, но сломанная броня снижает КБ до 22."},brazier:{n:"Жаровня",t:"Статуя держит широкую жаровню с раскалёнными углями. Чтобы наносить Удары пылающим углём или использовать Сжечь заживо, жаровня должна быть у статуи в руке или иначе в пределах досягаемости. Вместо статуи существо может атаковать саму жаровню. У жаровни те же КБ и спасброски, что и у статуи. Если нанести жаровне {damage:1} урона холодом или залить её хотя бы 2 галлонами воды, угли гаснут. Тогда статуя не может использовать Сжечь заживо, а её дистанционные атаки больше не наносят урон огнём."},"burn-alive":{n:"Сжечь заживо",t:"Статуя вдавливает существо, которое держит {link:1|схваченным} или {link:2|обездвиженным}, в раскалённые угли жаровни. Цель получает {damage:1} урона огнём и {damage:2} стойкого урона огнём."}}},knight:{name:"Рыцарь",f:{"knight-s-courage":{n:"Отвага рыцаря",t:"Каждый раз, получая состояние {link:1|напуган}, рыцарь уменьшает его значение на 1."},"shield-block":{n:"Блок щитом",t:"Рыцарь может использовать Блок щитом за соседнего союзника: тогда урон не получает этот союзник, а не сам рыцарь."},"intimidating-strike":{n:"Устрашающий удар",t:"Рыцарь наносит рукопашный Удар. Если он попадает и наносит урон, цель становится {link:1|напугана 1}, а при критическом попадании — {link:2|напугана 2}."},"rearming-advance":{n:"Перехват на ходу",t:"Рыцарь Перемещается или делает Шаг. Во время этого движения он может Взаимодействовать, чтобы перехватить полуторный меч из двух рук в одну и взять в другую щит, или наоборот. Это Взаимодействие не вызывает реакций, которые вызываются действиями воздействия."},"warding-shift":{n:"Прикрывающий шаг",rq:"Рыцарь стоит рядом с согласным союзником",t:"Рыцарь передвигает соседнего согласного союзника на 5 футов в любом направлении и может сделать Шаг в освободившееся пространство."}}},"succubus-lust-demon":{name:"Суккуб",f:{"seductive-presence":{n:"Соблазнительное присутствие",t:"10 футов. Любое существо в ауре, которое может испытывать к суккубу влечение, получает штраф обстоятельства –2 к проверкам и КС, чтобы противостоять ментальным заклинаниям, Обману и Дипломатии суккуба."},"rejection-vulnerability":{n:"Уязвимость к отказу",t:"Суккубы — создания чистой похоти, и существа, отвергающие их влечение, могут метафизически ранить их. Когда суккуб проваливает проверку Дипломатии, чтобы Обнять или Попросить, или когда существо преуспевает в спасброске против ментального заклинания или способности суккуба, суккуб получает {damage:1} ментального урона. В течение 1 часа после того, как существо так нанесло суккубу ментальный урон, оно может нанести ему {damage:2} ментального урона успешной Деморализацией, в которой звучит отказ."},rituals:{n:"Ритуалы",t:"КС {check:1}; демонический договор"},"change-shape":{n:"Изменение формы",t:"Суккуб может принять облик любого гуманоида Маленького или Среднего размера. Это не меняет его Скорость, модификаторы атаки и урона его Ударов, но может изменить тип их урона (обычно на дробящий)."},embrace:{n:"Объятие",t:"Суккуб пытается Захватить существо, используя бонус Дипломатии вместо Атлетики. Если существо согласно, суккуб автоматически преуспевает."},"passionate-kiss":{n:"Страстный поцелуй",t:"Суккуб в объятии или ином порыве страсти с существом, которое держит {link:1|схваченным} или {link:2|обездвиженным}, вытягивает его жизненную сущность. Поцелуй делает существо {link:3|истощённым 1} или увеличивает его истощение на 1, но не выше 4. Существо получает {damage:1} урона пустотой, а суккуб восстанавливает ОЗ, равные нанесённому урону. Цель должна преуспеть в спасброске Воли КС {check:1}, иначе на неё действует внушение предаваться страсти дальше, а не пытаться Высвободиться."},"profane-gift":{n:"Нечестивый дар",t:`Суккуб даёт согласному гуманоиду нечестивый дар. Тот получает бонус состояния +1 к броскам атаки, проверкам навыков и спасброскам. Пока дар действует, суккуб может телепатически общаться с целью на любом расстоянии, видеть её чувствами и нацеливать на неё «Внушение» через телепатическую связь. Кроме того, в спасбросках против заклинаний «Внушение» суккуба существо получает результат на одну степень хуже выпавшего.
У гуманоида может быть лишь один нечестивый дар одновременно, и суккуб может даровать лишь один нечестивый дар одновременно. Чтобы снять дар, нужен ритуал искупления. Суккуб может свободным действием снять дар, чтобы проклясть получателя: тот становится {link:1|одурманен 3} без ограничения длительности.
Призванный суккуб не может давать нечестивый дар.`}}},"winter-hag":{name:"Зимняя карга",f:{coven:{n:"Ковен",t:"Зимняя карга добавляет к заклинаниям своего ковена «Воющую метель», «Переписать память» и «Стену льда»."},"snow-vision":{n:"Снежное зрение",t:"Снег не мешает зрению зимней карги; она не получает маскировку из-за снегопада."},"thaw-the-heart":{n:"Растопить сердце",t:"Если карга видит, как существо преуспевает в проверке Выступления с результатом 26 или больше, карга становится {link:1|замедлена 1} и на 1 час теряет иммунитет к эффектам эмоций."},"change-shape":{n:"Изменение формы",t:"Зимняя карга может принять облик любой женщины-гуманоида Среднего размера. Это не меняет её Скорость, бонусы атаки и урона её Ударов, но может изменить тип их урона (обычно на дробящий)."},"ice-climb":{n:"Лазание по льду",t:"Зимняя карга может Карабкаться с указанной Скоростью, но только по льду. Она не замечает сложной местности изо льда и снега и не рискует упасть, переходя лёд."},"kiss-of-rime":{n:"Поцелуй инея",t:"Осколок магического льда вонзается в плоть существа в пределах 30 футов. Существо должно совершить спасбросок против проклятия ледяного сердца."},"curse-of-the-frozen-heart":{n:"Проклятие ледяного сердца",t:"**Спасбросок** Воля КС {check:1}; **Стадия 1** {damage:1} урона холодом (1 день); **Стадия 2** цель получает сопротивление холоду 5 (1 день); **Стадия 3** цель получает сопротивление холоду 10 и не считает никого союзником (1 день); **Стадия 4** цель невосприимчива к холоду, никого не считает союзником и недружелюбна ко всем существам, к которым не была враждебна (1 день); **Стадия 5** цель становится невосприимчива к холоду и эффектам эмоций, перестаёт стареть и навсегда подчинена карге; если карга мертва, цель остаётся на стадии 4"}}},assassin:{name:"Убийца",f:{"deny-advantage":{n:"Не дать преимущества",t:"Как у взломщика, но 8-го уровня."},"nimble-dodge":{n:"Проворное уклонение",t:"Как у взломщика."},"assassin-s-poison":{n:"Яд убийцы",rq:"Убийца держит колющее или рубящее оружие, и у него есть свободная рука",t:"Убийца наносит яд на оружие. КС этого яда повышается до 24, если был ниже."},"quick-draw":{n:"Быстрое выхватывание",t:"Убийца Взаимодействует, чтобы выхватить оружие, а затем совершает этим оружием Удар."},"sneak-attack":{n:"Внезапная атака",t:"Убийца наносит {damage:1} дополнительного точного урона существам, {link:1|застигнутым врасплох}."},"surprise-attack":{n:"Внезапный налёт",t:"Как у взломщика."},"swift-sneak":{n:"Быстрая скрытность",t:"Убийца может Красться на всю свою Скорость."}}},"blood-hag":{name:"Кровавая карга",f:{bloodsense:{n:"Чутьё крови",t:"Кровавая карга чувствует присутствие крови и существ с кровью. Она отличает пролитую кровь от крови внутри живого существа."},coven:{n:"Ковен",t:"Кровавая карга добавляет к заклинаниям своего ковена «Воздушную форму», «Огненное тело» и «Кошмар»."},"borrowed-skin":{n:"Чужая кожа",t:"Кровавая карга носит кожу, снятую с убитого ею гуманоида, скрывая истинный облик. Она выглядит как существо, чью кожу носит, в том числе для заклинаний, обнаруживающих это существо. Обман всё же можно раскрыть, как описано в действии Выдавать себя за другого. Если насыпать внутрь кожи крупной соли, карга не сможет снова её надеть и останется в огненном облике, пока не убьёт другого гуманоида и не потратит 1 час, превращая его в новую личину."},"assume-fiery-form":{n:"Принять огненный облик",t:"Кровавая карга снимает чужую кожу и превращается в сияющий огненный шар. Она становится аморфной (может проходить через щель шириной от 1 фута, не Протискиваясь, и Протискиваться на полной Скорости), получает трейт огня и скорость полёта 60 футов, становится невосприимчива к огню и светит как факел. Она теряет рукопашные Удары и не может Пить кровь, но наносит {damage:1} урона огнём (простой спасбросок Рефлекса КС {check:1}) каждому существу, которое её касается, в том числе тому, кто попадает по ней безоружной атакой или атакой оружием с соседней клетки. Если её кожа цела и находится рядом, карга может Взаимодействовать, чтобы вернуться в обычный облик внутри кожи. Карга может Принять огненный облик и одним действием, прорвав кожу во вспышке пламени. Тогда кожа уничтожается, а все существа в 20-футовой эманации получают {damage:2} урона огнём (простой спасбросок Рефлекса КС {check:2})."},"drain-blood":{n:"Пить кровь",rq:"{link:1|Схваченное}, {link:2|парализованное}, {link:3|обездвиженное}, {link:4|бессознательное} или согласное существо находится в досягаемости кровавой карги",t:`Карга вонзает клыки в существо и пьёт его кровь. Если жертва {link:5|схвачена}, нужна успешная проверка Атлетики против КС Стойкости жертвы; в остальных случаях это происходит автоматически. Жертва становится {link:6|истощена 1}. Карга восстанавливает 15 ОЗ, а излишек получает как временные ОЗ на 1 час. Кровь уже истощённого существа не восстанавливает карге ОЗ, но увеличивает истощение жертвы на 1; при {link:7|истощении 5} жертва умирает.
Истощение жертвы уменьшается на 1 в неделю. Переливание крови — для него нужна успешная проверка Медицины КС {check:1} и достаточно крови или донор — через 10 минут уменьшает истощение на 1.`}}},golem:{name:"Голем",f:{"day-of-rest":{n:"День отдыха",t:"Голему нужен 1 день отдыха в неделю, иначе он становится неуправляемым. Неуправляемый голем не может сотворять заклинания и получает штраф обстоятельства –2 к проверкам Мудрости, включая спасброски Воли. Пока голем неуправляем, он теряет иммунитет ко сну. Голем остаётся неуправляемым, пока не отдохнёт день."},faithful:{n:"Верный",t:"Голем верно служит создателю, пока не становится неуправляемым (см. выше). Пока голем верен, он исполняет приказы создателя, даже во вред себе. Пока голем верен создателю, его нельзя ввести в {link:1|замешательство} или подчинить кому-либо, кроме создателя."},"hefty-helper":{n:"Крепкий помощник",t:"Голем может нести 13 единиц массы, не становясь {link:1|перегруженным}, и не больше 18 единиц массы."},"consecrated-fists":{n:"Освящённые кулаки",t:"После того как голем сотворяет святое заклинание, его Удары наносят {damage:1} дополнительного урона духом и получают трейты сакрального и святого. Это длится до конца следующего хода голема."},rampage:{n:"Буйство",rq:"Голем неуправляем",t:"Голем наносит рукопашный Удар по каждому существу в своей досягаемости, союзник это или нет. Атаки учитываются в штрафе за множественную атаку как обычно, но штраф растёт только после всех Ударов."}}},"mage-killer":{name:"Убийца магов",f:{"spell-dodge":{n:"Уклонение от заклинаний",tr:"Убийца магов становится целью заклинания",t:"Убийца магов получает бонус обстоятельства +2 к КБ и спасброскам против этого заклинания."},"spell-interception":{n:"Перехват заклинания",tr:"Существо в пределах 10 футов от убийцы магов Сотворяет заклинание",t:"Убийца магов наносит этому существу рукопашный Удар или Удар метательным кинжалом. При попадании заклинание срывается."},"magical-static":{n:"Магические помехи",t:"Удары убийцы магов наносят {damage:1} дополнительного ментального урона существу, которое Сотворяло (или пыталось Сотворить) заклинание в последний раунд, а при критическом попадании существо становится {link:1|одурманено 1} на 1 минуту."},"shift-energy-runes":{n:"Перестроить руны энергий",t:"Убийца магов меняет магическую защиту в рунах своего доспеха. Его сопротивление меняется на тип энергии по выбору (кислота, холод, электричество, огонь, сила, звук, жизненная сила или пустота)."},"sudden-charge":{n:"Внезапный рывок",t:"Убийца магов Перемещается дважды. Если он заканчивает перемещение в пределах рукопашной досягаемости хотя бы одного врага, он может нанести ему рукопашный Удар."}}},"young-coral-dragon":{name:"Молодой коралловый дракон",f:{"reef-bond":{n:"Связь с рифом",t:"Каждый коралловый дракон мистически связан с одним живым коралловым рифом. Если дракон уходит от рифа дальше чем на 3 мили, его {link:1|тошнит 1} и он не может от этого оправиться; значение {link:2|тошноты} растёт на 1 каждые 6 часов, если он не преуспеет в спасброске Стойкости КС {check:1}. Через 24 часа дракон становится {link:3|истощён 1}; истощение растёт на 1 каждые 24 часа. Если рифу нанесён серьёзный урон, дракон сразу узнаёт, где именно, но не источник и не природу вреда. Если риф будет уничтожен полностью, дракон немедленно умирает."},biomineralize:{n:"Биоминерализация",tr:"Дракона критически поражает рукопашное оружие без досягаемости или безоружная атака с рубящим или колющим уроном",t:"Из раны дракона бьёт струя крови и мгновенно застывает зазубренной ветвью острого коралла. Ветвь пронзает вызвавшее реакцию существо, нанося {damage:1} колющего урона (простой спасбросок Рефлекса КС {check:1}). При критическом провале существо также получает {damage:2} стойкого урона кровотечением. При любом исходе коралл затем рассыпается в пыль."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Водяное дыхание каждый раз, когда совершает критическое попадание Ударом."},"hydraulic-breath":{n:"Водяное дыхание",t:"Дракон выдыхает струю воды под давлением, нанося {damage:1} дробящего урона в линии 80 футов (простой спасбросок Рефлекса КС {check:1}). Существа, критически провалившие спасбросок, отбрасываются на 10 футов и падают {link:1|ничком}. Дракон не может снова использовать Водяное дыхание 1d4 раунда."},"reef-meld":{n:"Слияние с рифом",rq:"Коралловый дракон касается своего рифа",t:"Дракон сливается с рифом и исчезает вместе с не более чем двумя согласными существами во внепространственном месте, где не может ни влиять на внешний мир, ни испытывать его влияния. Эффект длится неограниченно или пока дракон его не Отменит. Слившись, дракон может за 1 минуту переместиться и выйти в любой точке своего рифа в пределах 1 мили."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."}}},deinosuchus:{name:"Дейнозух",f:{"deep-breath":{n:"Глубокий вдох",t:"Дейнозух может задерживать дыхание примерно на 2 часа."},"aquatic-ambush":{n:"Водная засада",t:`50 футов
**Требования** Монстр прячется в воде, а существо, которое его не обнаружило, находится в пределах указанного числа футов.
**Эффект** Монстр перемещается к вызвавшему реакцию существу на расстояние до своей скорости плавания + 10 футов, по воде и по суше. Как только существо оказывается в досягаемости, монстр совершает по нему Удар. Против этого Удара существо {link:1|застигнуто врасплох}.`},"swallow-whole":{n:"Проглатывание",t:`Большое, 2d8+7 дробящего, Разрыв 18
Монстр пытается проглотить существо указанного размера или меньше, которое держит {link:4|схваченным} или {link:5|обездвиженным} челюстями или пастью. Если проглоченное существо — наибольшего указанного размера, монстр больше не может использовать Проглатывание. Если существо меньше, монстр обычно может проглотить ещё; сколько — решает Мастер. Монстр совершает проверку Атлетики против КС Рефлекса {link:6|схваченного} существа. При успехе он проглатывает существо. Пасть или челюсти монстра больше не держат проглоченное существо, так что монстр снова может наносить ими Удары или Захватывать. Атаковать проглоченных существ монстр не может.
Проглоченное существо {link:1|схвачено}, {link:2|замедлено 1} и должно задержать дыхание, иначе начинает задыхаться. Оно получает указанный урон, когда его проглатывают, и в конце каждого своего хода, пока остаётся проглоченным. Если жертва Высвобождается из состояния «{link:7|схвачен}» от этой способности, она выходит через пасть монстра; при этом освобождаются и другие существа, {link:8|схваченные} пастью или челюстями. Проглоченное существо может атаковать монстра, но только безоружными атаками или оружием лёгкой массы или меньше. Против этих атак монстр {link:3|застигнут врасплох}. Если монстр получает от одной атаки или заклинания колющий или рубящий урон не меньше указанного значения Разрыва, проглоченное существо прорезает себе выход. Существо, освободившееся Высвобождением или прорезав выход, сразу может дышать и покидает пространство монстра.
Если монстр умирает, проглоченное существо могут освободить существа рядом с трупом, потратив вместе 3 действия на то, чтобы вскрыть монстра оружием или безоружной атакой с колющим или рубящим уроном.`}}},"desert-giant":{name:"Пустынный великан",f:{"sand-spin":{n:"Песчаный вихрь",rq:"Пустынный великан стоит на песке",t:"Пустынный великан кружится и поднимает рыхлый песок в 10-футовой эманации. До начала следующего хода великана существа в области скрыты, а другие существа скрыты от них."},sandwalking:{n:"Хождение по песку",t:"Пустынные великаны приспособились к рыхлым пескам пустыни и легко по ним ходят. Пустынные великаны не замечают немагической сложной местности и неровной земли из-за песка."},"scimitar-blitz":{n:"Вихрь скимитаров",t:"Пустынный великан Перемещается на расстояние до своей Скорости и в любой момент движения наносит по одному Удару каждым из своих скимитаров."}}},"mercenary-band":{name:"Отряд наёмников",f:{"let-em-have-it":{n:"Задайте им!",t:`Отряд наёмников слаженно атакует разнообразным рукопашным оружием каждого врага в 5-футовой эманации (простой спасбросок Рефлекса КС {check:1}). Урон зависит от числа действий.
{action:1} 1d8+2 дробящего, колющего или рубящего
{action:2} 3d8+4 дробящего, колющего или рубящего
{action:3} 4d8+6 дробящего, колющего или рубящего`},"ready-fire":{n:"Готовься… Пли!",t:"Отряд наёмников достаёт или заряжает луки, арбалеты и пращи и даёт залп. Залп — 10-футовая вспышка в пределах 120 футов, наносящая {damage:1} колющего или дробящего урона (простой спасбросок Рефлекса КС {check:1}). Когда у отряда остаётся 2 сегмента или меньше, область уменьшается до 5-футовой вспышки."},"spoils-of-war":{n:"Военная добыча",rq:"Последним действием отряда было «Задайте им!», и хотя бы одно существо провалило спасбросок",t:"Отряд наёмников пытается Украсть по одному предмету у каждого врага, провалившего спасбросок, даже если враг в бою или настороже."}}},"war-wraith":{name:"Военный рэйф",f:{"draining-presence":{n:"Иссушающее присутствие",t:"10 футов. Живое существо, входящее в ауру, должно преуспеть в спасброске Стойкости КС {check:1}, иначе станет {link:1|истощено 1}. Оно восстанавливается, пробыв вне ауры 1 минуту. Существо, преуспевшее в спасброске, получает временный иммунитет к иссушающему присутствию на 24 часа."},"sunlight-powerlessness":{n:"Бессилие на солнце",t:"На солнечном свету военный рэйф {link:1|ошеломлён 2} и {link:2|неуклюж 2}."},"absorb-wraith":{n:"Поглотить рэйфа",t:"Военный рэйф протягивает руку к другому рэйфу в пределах 100 футов. Тот растворяется и по прямой летит к военному рэйфу, нанося {damage:1} урона пустотой каждому существу на этой линии (простой спасбросок Стойкости КС {check:1}). Военный рэйф поглощает сущность этого рэйфа и становится {link:1|ускорен} на 1 минуту. Лишнее действие он может использовать только на Полёт или Удар. Несогласная цель может сопротивляться поглощению, если преуспеет в спасброске Воли КС {check:2}."},"grip-of-fear":{n:"Хватка страха",t:"Рэйф проникает в грудь соседнего существа и сжимает его сердце. Цель получает {damage:1} ментального урона, простой спасбросок Воли КС {check:1}. При критическом провале существо также {link:1|парализовано} до начала следующего хода рэйфа."},"robes-of-welcome":{n:"Объятия мантии",t:"Рэйф окутывает мантией соседнее живое существо, подвергая его объятиям пустоты. Если какое-либо существо уже проклято объятиями пустоты этого рэйфа, рэйф не может наложить их на другое существо."},"void-s-embrace":{n:"Объятия пустоты",t:"Если жертва преуспевает в спасброске против этого проклятия на солнечном свету, проклятие заканчивается. Пока на существе это проклятие, оно преодолевает сопротивление проклявшего его рэйфа; **Спасбросок** Воля КС {check:1}; **Стадия 1** при любом освещении жертва {link:1|ослеплена светом} (1 час); **Стадия 2** жертва получает чувство жизни 30 футов, но при любом освещении {link:2|ослеплена} (1 час); **Стадия 3** как стадия 2, но у существа также исцеление пустотой (1 час); **Стадия 4** жертва {link:3|без сознания} и не может очнуться (1 день); **Стадия 5** существо умирает и становится рэйфом под командованием военного рэйфа, а его тело рассыпается пеплом."}}},"young-phase-dragon":{name:"Молодой фазовый дракон",f:{"unerring-location":{n:"Непогрешимое место",t:"Дракон автоматически пытается противодействовать любому эффекту телепортации, нацеленному на него (ранг противодействия 5, модификатор противодействия +20). Вместо этого дракон может выбрать, чтобы эффект подействовал как обычно. На других существ, на которых нацелен тот же эффект, он действует как обычно."},shoo:{n:"Кыш!",tr:"Враг в пределах 15 футов наносит дракону урон",t:"Дракон телепортирует существо на расстояние до 15 футов. Точка назначения должна быть на земле и в пространстве без опасностей."},"dislocating-breath":{n:"Смещающее дыхание",t:"Дракон выдыхает вихрь энергии, растаскивающий существ, нанося {damage:1} урона силой в конусе 30 футов (простой спасбросок Рефлекса КС {check:1}). Каждое существо, провалившее спасбросок, дракон может телепортировать на расстояние до 30 футов (вдвое дальше при критическом провале) в любом направлении. Точка назначения должна быть на земле и в пространстве без опасностей. Дракон не может снова использовать Смещающее дыхание 1d4 раунда."},"draconic-momentum":{n:"Драконий напор",t:"Каждый раз, совершая критическое попадание Ударом, дракон выбирает: восстановить Смещающее дыхание или вернуть потраченное заклинание телепортации."},"phase-jump":{n:"Фазовый прыжок",t:"Дракон телепортируется на расстояние до 60 футов. Если он в воздухе, он сохраняет движение и не падает в конце хода, даже если не тратил действие на Полёт."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."}}},"zombie-dragon":{name:"Зомби-дракон",f:{slow:{n:"Медлительность",t:"Зомби-дракон постоянно {link:1|замедлен 1} и не может использовать реакции."},"viscera-breath":{n:"Дыхание потрохами",t:"Зомби-дракон извергает волну зловонных потрохов, нанося {damage:1} дробящего урона и {damage:2} урона ядом (простой спасбросок Рефлекса КС {check:1}). Существо, критически провалившее спасбросок, также {link:1|тошнит 2}. Зомби-дракон не может снова использовать Дыхание потрохами 1d4 раунда."}}},"ghost-mage":{name:"Призрак-маг",f:{"site-bound":{n:"Привязан к месту",t:"Обычный призрак может отходить лишь недалеко от места, где был убит, или места, где обитает. Обычно предел — 120 футов. Некоторые призраки вместо места привязаны к комнате, зданию, предмету или существу, которые были им дороги."},rejuvenation:{n:"Возрождение",t:"Если закончить дело призрака-мага, он сможет уйти в посмертие."},"frightful-moan":{n:"Пугающий стон",t:"Призрак оплакивает свою судьбу, и каждое живое существо в пределах 30 футов должно совершить спасбросок Воли КС {check:1}. При провале существо становится {link:1|напугано 2} ({link:2|напугано 3} при критическом провале). При успехе существо получает временный иммунитет к пугающему стону этого призрака на 1 минуту."},"telekinetic-assault":{n:"Телекинетический натиск",t:"Призрак кричит от боли и муки, а мелкие предметы и обломки носятся в 30-футовой эманации. Существа в области получают {damage:1} дробящего урона (простой спасбросок Рефлекса КС {check:1})."}}},icewyrm:{name:"Ледяной змей",f:{explosion:{n:"Взрыв",t:"Умирая, ледяной змей взрывается, нанося {damage:1} урона холодом каждому существу в 10-футовой эманации (простой спасбросок Рефлекса КС {check:1})."},"breathe-ice-shards":{n:"Дыхание ледяными осколками",t:"Ледяной змей выдыхает линию 60 футов из ледяных осколков, острых как бритва, нанося {damage:1} урона холодом и {damage:2} колющего урона каждому существу на линии (простой спасбросок Рефлекса КС {check:1}). Ледяной змей не может снова использовать Дыхание ледяными осколками 1d4 раунда."},"ice-burrow":{n:"Ледяное рытьё",t:"Ледяной змей может Рыть сквозь лёд или снег со Скоростью 20 футов. Он движется на полной скорости рытья, не оставляя ни туннелей, ни следов."}}},"mage-knight":{name:"Маг-рыцарь",f:{"bespell-strikes":{n:"Зачаровать удары",rq:"Последним действием мага-рыцаря было сотворение заклинания, не являющегося чарами",t:"Маг-рыцарь направляет энергию заклинания в одно своё оружие или одну безоружную атаку. До конца хода это оружие или атака наносит {damage:1} дополнительного урона силой и получает трейт арканного, если его не было. Если заклинание наносило урон другого типа, Удар наносит урон этого типа."},"drain-bonded-item":{n:"Опустошить связанный предмет",rq:"Маг-рыцарь ещё не действовал в этот ход",t:"Маг-рыцарь расходует силу, накопленную в связанном предмете (обычно в щите). Это позволяет ему сотворить одно заклинание, подготовленное сегодня и уже сотворённое, не тратя ячейку."}}},"moon-hag":{name:"Лунная карга",f:{coven:{n:"Ковен",t:"Лунная карга добавляет к заклинаниям своего ковена «Межпланарную телепортацию», «Наблюдение» и «Взрыв духа»."},"moonlight-s-kiss":{n:"Поцелуй луны",t:"Лунная карга на месте, освещённом луной, получает бонус состояния +2 к КБ и броскам инициативы. В свете полной луны она {link:1|ускорена} и может использовать лишнее действие только на Перемещение или Удар. Если у лунной карги есть скорость полёта, лишнее действие можно использовать и на Полёт."},"change-shape":{n:"Изменение формы",t:"Лунная карга может принять облик любой женщины-гуманоида Среднего размера. Это не меняет её Скорость, бонусы атаки и урона её Ударов, но может изменить тип их урона (обычно на дробящий)."},"dreadful-prediction":{n:"Страшное предсказание",t:"Лунная карга завывает череду страшных апокалиптических пророчеств одному существу в пределах 30 футов, разбивая его восприятие реальности. Цель должна совершить спасбросок Воли КС {check:1}, со штрафом обстоятельства –2, если видит луну. При провале существо становится {link:1|одурманено 2} ({link:2|одурманено 3} при критическом провале), пока проклятие не снято. При любом исходе существо затем получает временный иммунитет на 24 часа."},"ride-the-moonbeams":{n:"Оседлать лунный луч",t:"Лунная карга телепортирует себя и всё, что на ней надето и что она держит, в другое пространство в пределах 30 футов (60 футов, если она в лунном свете). Затем до конца своего следующего хода она получает скорость полёта 25 футов. Если к концу эффекта лунная карга в воздухе, она плавно опускается на землю без урона от падения."},rend:{n:"Раздирать",t:`коготь
В строке «Раздирать» указан один из Ударов монстра.
**Требования** Монстр попал по одному врагу двумя Ударами указанного вида подряд в одном раунде.
**Эффект** Монстр автоматически ещё раз наносит этому врагу урон этого Удара.`}}},"young-cinder-dragon":{name:"Молодой пепельный дракон",f:{"pyre-breath":{n:"Погребальное дыхание",t:"Дракон выдыхает поток пламени, нанося {damage:1} урона огнём в конусе 40 футов (простой спасбросок Рефлекса КС {check:1}). Существа, критически проваливающие спасбросок, загораются и получают {damage:2} продолжительного урона огнём. Затем на 1 минуту область заполняет чёрный дым. Это действует как заклинание «туман», но заполняет область конуса. Дракон не может снова использовать Погребальное дыхание 1d4 раунда."},"smoke-vision":{n:"Зрение сквозь дым",t:"Дым не мешает пепельному дракону видеть: он не замечает состояния «скрыт» из-за дыма."},"frightful-presence":{n:"Устрашающее присутствие",t:`90 футов, КС {check:1}
Существо, впервые оказавшееся в области, должно совершить спасбросок Воли.
При любом результате спасброска существо получает временный иммунитет к Устрашающему присутствию этого монстра на 1 минуту.
**Критический успех** Присутствие на существо не действует.
**Успех** Существо {link:1|напугано 1}.
**Провал** Существо {link:2|напугано 2}.
**Критический провал** Существо {link:3|напугано 4}.`},"boiling-blood":{n:"Кипящая кровь",tr:"По дракону совершают критическое попадание рукопашной атакой",t:"Раскалённая кровь дракона выплёскивается на атакующего. Цель получает {damage:1} урона огнём (простой спасбросок Рефлекса КС {check:1})."},"reactive-strike":{n:"Реагирующий удар",t:`Только челюстями.
**Триггер** Существо в досягаемости монстра использует действие воздействия или передвижения, совершает дистанционную атаку или покидает клетку во время действия передвижения.
**Эффект** Монстр совершает рукопашный Удар по вызвавшему реакцию существу. Если это критическое попадание, а триггером было действие воздействия, монстр срывает это действие. Этот Удар не увеличивает штраф за множественную атаку монстра, и штраф к нему не применяется.`},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар крылом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Погребальное дыхание каждый раз, когда совершает критическое попадание Ударом."},"stoke-the-flames":{n:"Раздуть пламя",t:"Дракон раздувает огонь вокруг. Каждый враг в пределах 60 футов, получающий продолжительный урон огнём, получает {damage:1} урона огнём."}}},"young-rune-dragon":{name:"Молодой рунный дракон",f:{"magic-sense":{n:"Чутьё магии",t:"Рунный дракон знает обо всех действующих магических способностях и эффектах на указанном расстоянии. Когда дракон Ищет, он получает на этом расстоянии эффект «Обнаружения магии» 4-го ранга (вдобавок к обычному эффекту Поиска)."},"runic-scales":{n:"Рунная чешуя",t:"Чешуя рунного дракона служит рунными камнями. Сам дракон не может пользоваться эффектами и способностями рун на чешуе, но может переносить эти руны на подходящие предметы. Перенос руны на предмет или с предмета занимает 1 минуту, в течение которой дракон {link:1|застигнут врасплох}. Перенос происходит автоматически без проверки, но если дракон прекращает его или его прерывают, руна уничтожается. На чешуе рунного дракона может быть сколько угодно рун, но обычно их лишь несколько одновременно."},"retributive-rune":{n:"Руна возмездия",tr:"Существо в пределах 15 футов наносит рунному дракону урон",t:"Вспышкой рунной магии рунный дракон использует на вызвавшем реакцию существе способность Взрывная руна и сразу её взрывает, если она не взорвалась сама."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Рунное дыхание каждый раз, когда совершает критическое попадание Ударом."},"detonating-rune":{n:"Взрывная руна",t:"Удары и способности рунного дракона могут оставлять на целях взрывную руну. Если существо должно получить взрывную руну, уже имея её, вместо второй руны срабатывает имеющаяся: она наносит цели {damage:1} урона и расходуется. Тип урона взрывной руны совпадает с нынешней Изменчивой руной дракона. Существо может Взаимодействием убрать руну. Невзорвавшиеся взрывные руны исчезают через 1 минуту."},"runic-breath":{n:"Рунное дыхание",t:"Дракон выпускает сотни рун, взрывающихся при ударе, нанося {damage:1} урона в конусе 30 футов (простой спасбросок Рефлекса КС {check:1}). Тип урона определяется Изменчивыми рунами. На существ, провалившихся спасбросок, также действует взрывная руна. Дракон не может снова использовать Рунное дыхание 1d4 раунда."},"shifting-runes":{n:"Изменчивые руны",t:"Рунный дракон выбирает урон кислотой, холодом, электричеством, огнём или звуком. Руны на драконе меняются, образуя на чешуе руны этой энергии. Дракон получает иммунитет к этому типу урона, а его взрывные руны и Рунное дыхание наносят урон этого типа. Любой, кто обучен Аркане, сразу узнаёт энергию вытравленной руны без проверки."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."}}},"adult-whisper-dragon":{name:"Взрослый шепчущий дракон",f:{"cogitation-breath":{n:"Дыхание раздумий",t:"Дракон выдыхает сбивающие с толку миазмы, нанося {damage:1} ментального урона в конусе 40 футов (простой спасбросок Воли КС {check:1}). Существо, проваливающее спасбросок, {link:1|одурманено 1} ({link:2|одурманено 2} при критическом провале) на 1 минуту. Дракон не может снова использовать Дыхание раздумий 1d4 раунда."},"unveil-secret":{n:"Раскрыть тайну",t:"Дракон проникает в разум существа в пределах 60 футов в поисках тайн и узнаёт что-то, чего существо стыдилось бы, если оно не преуспеет в спасброске Воли КС {check:1}. Цель становится {link:1|напугана 1} и не может уменьшить состояние {link:2|напуган} 1 минуту или пока дракон не раскроет тайну. Реакцией, когда существо совершает проверку, дракон может раскрыть его тайну, чтобы смутить его: существо бросает дважды и берёт худший результат; это эффект неудачи."},"information-network":{n:"Сеть осведомителей",t:"Дракон может совершить проверку Общества, чтобы Вспомнить информацию, вместо проверки, чтобы Собрать информацию: он припоминает сведения от прежних осведомителей."},"diplomatic-solution":{n:"Дипломатическое решение",tr:"Дракон бросает инициативу",t:"Дракон выбирает целью всех видимых врагов в пределах 60 футов заклинанием «спокойствие», усиленным до ранга, равного половине уровня дракона с округлением вверх (спасбросок Воли КС {check:1}). Дракону не нужно Поддерживать этот эффект, но если он совершит враждебное действие против затронутых, эффект прерывается для всех существ."},"distracting-whisper":{n:"Отвлекающий шёпот",tr:"Дракона выбирают целью атаки",t:"Таинственный голос шепчет на ухо вызвавшему реакцию существу что-то тревожное: вызвавшая реакцию атака получает штраф обстоятельства −2."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Дыхание раздумий каждый раз, когда совершает критическое попадание Ударом."},"steal-knowledge":{n:"Похитить знание",t:`Дракон вырывает обрывок знаний из разума существа в пределах 60 футов, выбирая навык. Существо должно совершить спасбросок Воли КС {check:1}.
**Успех** Существо не затронуто.
**Провал** В течение следующей минуты существо получает штраф состояния −1 к проверкам этого навыка, а дракон — бонус состояния +1 к использованию этого навыка.
**Критический провал** Как провал, но штраф −2, а бонус +2.`}}},"ash-giant":{name:"Пепельный великан",f:{"vermin-empathy":{n:"Эмпатия к паразитам",t:"Пепельный великан может задавать вопросы насекомым, паукообразным и подобным существам, получать от них ответы и применять к ним навык Дипломатии."},"tumor-pop":{n:"Лопнувшая опухоль",t:"Когда пепельный великан получает колющий урон, пока у него есть набухшая опухоль, она автоматически лопается с эффектом Взрывного нарыва."},blastboil:{n:"Взрывной нарыв",t:"Пепельный великан вскрывает один из огромных набухших гнойников на теле. Каждое существо в конусе 15 футов получает {damage:1} урона ядом (простой спасбросок Рефлекса КС {check:1}). Существо, провалившее спасбросок, также {link:1|тошнит 1} ({link:2|тошнит 2} при критическом провале). Эту способность и лопнувшую опухоль нельзя использовать снова, пока через 1d4 раунда не набухнет новая опухоль."},"gore-grinder":{n:"Мясорубка",rq:"Последним действием пепельного великана был успешный Удар боевым цепом",t:"Пепельный великан обматывает цель цепью и перемалывает её плоть. Существо получает {damage:1} рубящего урона и {damage:2} стойкого урона кровотечением (простой спасбросок Стойкости КС {check:1})."},"tangle-topple":{n:"Опутать и свалить",t:"Пепельный великан наносит Удар свиным комом. При попадании цель запутывается в рваном железном ломе. Она {link:1|неподвижна}, не может оторваться от земли, а если летит — падает на землю. Эффект заканчивается, если существо Высвобождается или металл Взламывают (КС {check:1})."}}},"meladaemon-famine-daemon":{name:"Меладаймон (даймон голода)",f:{"consumptive-aura":{n:"Иссушающая аура",t:"20 футов. Меладаймон излучает ауру жестокого голода. Каждый раунд, когда существо начинает ход в ауре, оно должно совершить спасбросок Стойкости КС {check:1}. При провале существо получает {damage:1} урона пустотой (2d6 при критическом провале) и становится {link:1|утомлено}. Это утомление проходит, как только существо что-нибудь съест."},"withering-opportunity":{n:"Иссушающий ответ",tr:"Соседнее существо атакует меладаймона и промахивается",t:"Меладаймон бьёт вызвавшее реакцию существо, и то должно сразу совершить спасбросок против иссушающего касания меладаймона."},rituals:{n:"Ритуалы",t:"КС {check:1}; порча урожая"},"daemonic-famine":{n:"Даймонический голод",t:"**Спасбросок** Стойкость КС {check:1}; **Стадия 1** носитель без вредных последствий (1 день); **Стадия 2** {link:1|ослаблен 1} (1 день); **Стадия 3** {link:2|ослаблен 2} (1 день); **Стадия 4** как стадия 3; **Стадия 5** {link:3|ослаблен 3} (1 неделя); **Стадия 6** смерть"},"withering-touch":{n:"Иссушающее касание",t:"Когда меладаймон попадает Ударом когтем или существо начинает ход {link:1|схваченным} или {link:2|обездвиженным} меладаймоном, существо должно совершить спасбросок Стойкости КС {check:1}. При провале оно получает {damage:1} урона пустотой и становится {link:3|утомлено}. Это утомление проходит, когда существо попьёт."}}},"skeleton-infantry":{name:"Скелеты-пехотинцы",f:{"form-a-phalanx":{n:"Построить фалангу",t:"Многие скелеты поднимают щиты, прикрывая других. Пехота получает бонус обстоятельства +2 к КБ до начала своего следующего хода."},"hurl-javelins":{n:"Метай дротики!",t:"Члены отряда бросают залп дротиков. Каждое существо в 10-футовой вспышке в пределах 30 футов от отряда получает {damage:1} колющего урона (простой спасбросок Рефлекса КС {check:1}). Когда у отряда остаётся 2 сегмента, область уменьшается до 5-футовой вспышки."},"lower-spears":{n:"Копья к бою!",t:`Скелеты слаженно атакуют длинными копьями каждого врага в 10-футовой эманации (простой спасбросок Рефлекса КС {check:1}). Урон зависит от числа действий.
{action:1} {damage:1} колющего урона
{action:2} {damage:2} колющего урона
{action:3} {damage:3} колющего урона`},"phalanx-charge":{n:"Натиск фаланги",rq:"Пехота построена фалангой",t:"Скелеты опускают длинные копья и бросаются вперёд. Отряд Перемещается по прямой, пока не окажется рядом с врагом, а затем использует «Копья к бою!», нанося {damage:1} колющего урона. Каждое существо, провалившее спасбросок, также падает {link:1|ничком}."}}},spinosaurus:{name:"Спинозавр",f:{"deep-breath":{n:"Глубокий вдох",t:"Спинозавр может задерживать дыхание на 2 часа."},"rip-and-tear":{n:"Рвать и терзать",rq:"Спинозавр держит существо {link:1|схваченным} или {link:2|обездвиженным} в челюстях",t:"Спинозавр тянется и полосует когтями {link:3|схваченное} существо, нанося {damage:1} рубящего урона (простой спасбросок Рефлекса КС {check:1}). Существо, провалившее спасбросок, также получает {damage:2} стойкого урона кровотечением."},"staggering-sail":{n:"Оглушающий парус",rq:"Спинозавр плывёт по поверхности воды",t:`Мощным рывком вбок спинозавр бьёт парусом по воде, поднимая сокрушительную волну, которая наносит {damage:1} дробящего урона в конусе 30 футов. Каждое существо в воде в этой области должно совершить спасбросок Рефлекса КС {check:1}.
**Критический успех** Существо не затронуто.
**Успех** Существо получает половину урона.
**Провал** Существо получает полный урон и {link:1|замедлено 1} до конца своего следующего хода.
**Критический провал** Существо получает двойной урон и {link:2|ошеломлено 2}.`},"swallow-whole":{n:"Проглатывание",t:`Среднее, 2d12+6 дробящего, Разрыв 19
Монстр пытается проглотить существо указанного размера или меньше, которое держит {link:4|схваченным} или {link:5|обездвиженным} челюстями или пастью. Если проглоченное существо — наибольшего указанного размера, монстр больше не может использовать Проглатывание. Если существо меньше, монстр обычно может проглотить ещё; сколько — решает Мастер. Монстр совершает проверку Атлетики против КС Рефлекса {link:6|схваченного} существа. При успехе он проглатывает существо. Пасть или челюсти монстра больше не держат проглоченное существо, так что монстр снова может наносить ими Удары или Захватывать. Атаковать проглоченных существ монстр не может.
Проглоченное существо {link:1|схвачено}, {link:2|замедлено 1} и должно задержать дыхание, иначе начинает задыхаться. Оно получает указанный урон, когда его проглатывают, и в конце каждого своего хода, пока остаётся проглоченным. Если жертва Высвобождается из состояния «{link:7|схвачен}» от этой способности, она выходит через пасть монстра; при этом освобождаются и другие существа, {link:8|схваченные} пастью или челюстями. Проглоченное существо может атаковать монстра, но только безоружными атаками или оружием лёгкой массы или меньше. Против этих атак монстр {link:3|застигнут врасплох}. Если монстр получает от одной атаки или заклинания колющий или рубящий урон не меньше указанного значения Разрыва, проглоченное существо прорезает себе выход. Существо, освободившееся Высвобождением или прорезав выход, сразу может дышать и покидает пространство монстра.
Если монстр умирает, проглоченное существо могут освободить существа рядом с трупом, потратив вместе 3 действия на то, чтобы вскрыть монстра оружием или безоружной атакой с колющим или рубящим уроном.`}}},"spirit-binder":{name:"Связыватель духов",f:{spiritsense:{n:"Чутьё духов",t:"Связыватель духов чувствует духи существ — живых, большинства разумной нежити и наваждений — на указанном расстоянии. Чутьё духов улавливает духовную сущность, а не тела, поэтому замечает духи, спроецированные заклинаниями (например, «Проекция образа») или вселившиеся в бездушные предметы. Оно не замечает бездушные тела, конструкты и предметы и, как большинство чувств, не проходит сквозь твёрдые преграды."},"haunting-spirits":{n:"Неупокоенные духи",t:"30 футов. Духи, связанные связывателем, вихрем носятся вокруг, набрасываясь на врагов. Враг, входящий в ауру или начинающий в ней ход, должен преуспеть в спасброске Воли КС {check:1}, иначе получает {damage:1} урона духом и становится {link:1|напуган 1} (двойной урон и {link:2|напуган 2} при критическом провале)."},"spirit-scrying":{n:"Наблюдение за духами",t:"Заклинания наблюдения связывателя духов могут нацеливаться на духи на других планах или обнаруживать их, как будто те находятся во Вселенной."},"succumb-to-the-void":{n:"Поддаться Пустоте",t:"Связыватель духов обращается к злейшим духам Пустоты и становится мрачным и жестоким. На 1d4 раунда его сопротивление, аура духов, Удары и заклинания духа наносят урон пустотой вместо урона духом, а трейт духа у них заменяется трейтом пустоты."}}},"adult-coral-dragon":{name:"Взрослый коралловый дракон",f:{"kaleidoscopic-display":{n:"Калейдоскоп",t:`90 футов. Коралловые наросты на теле дракона светятся и переливаются яркими красками, ошеломляя чувства: каждое существо, входящее в ауру или начинающее в ней ход, должно совершить спасбросок Стойкости КС {check:1}. При любом исходе существо получает временный иммунитет к калейдоскопу дракона на 1 минуту.
**Критический успех** Существо не затронуто.
**Успех** Существо {link:1|ослеплено светом} на 1 раунд.
**Провал** Существо {link:2|ослеплено} на 1 раунд.
**Критический провал** Существо {link:3|ослеплено} на 1 раунд и {link:4|ослеплено светом} на 1 минуту.`},"hydraulic-breath":{n:"Водяное дыхание",t:"Дракон выдыхает струю воды под давлением, нанося {damage:1} дробящего урона в линии 100 футов (простой спасбросок Рефлекса КС {check:1}). Существа, критически провалившие спасбросок, отбрасываются на 10 футов и падают {link:1|ничком}. Дракон не может снова использовать Водяное дыхание 1d4 раунда."},"reef-meld":{n:"Слияние с рифом",rq:"Коралловый дракон касается своего рифа",t:"Дракон сливается с рифом и исчезает вместе с не более чем четырьмя согласными существами во внепространственном месте, где не может ни влиять на внешний мир, ни испытывать его влияния. Эффект длится неограниченно или пока дракон его не Отменит. Слившись, дракон может за 1 минуту переместиться и выйти в любой точке своего рифа в пределах 5 миль."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"reef-bond":{n:"Связь с рифом",t:"Каждый коралловый дракон мистически связан с одним живым коралловым рифом. Если дракон уходит от рифа дальше чем на 3 мили, его {link:1|тошнит 1} и он не может от этого оправиться; значение {link:2|тошноты} растёт на 1 каждые 6 часов, если он не преуспеет в спасброске Стойкости КС {check:1}. Через 24 часа дракон становится {link:3|истощён 1}; истощение растёт на 1 каждые 24 часа. Если рифу нанесён серьёзный урон, дракон сразу узнаёт, где именно, но не источник и не природу вреда. Если риф будет уничтожен полностью, дракон немедленно умирает."},biomineralize:{n:"Биоминерализация",tr:"Дракона критически поражает рукопашное оружие без досягаемости или безоружная атака с рубящим или колющим уроном",t:"Из раны дракона бьёт струя крови и мгновенно застывает зазубренной ветвью острого коралла. Ветвь пронзает вызвавшее реакцию существо, нанося {damage:1} колющего урона (простой спасбросок Рефлекса КС {check:1}). При критическом провале существо также получает {damage:2} стойкого урона кровотечением. При любом исходе коралл затем рассыпается в пыль."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Водяное дыхание каждый раз, когда совершает критическое попадание Ударом."}}},"crime-kingpin":{name:"Король преступного мира",f:{"kingpin-s-presence":{n:"Присутствие короля",t:"30 футов. Союзники в ауре получают бонус состояния +2 к спасброскам против ментальных эффектов."},"deny-advantage":{n:"Не дать преимущества",t:"Как у взломщика, но 12-го уровня."},"you-ll-pay-for-that":{n:"Ты за это заплатишь",tr:"Враг наносит королю урон",t:"Король объявляет врагу вендетту. Каждый союзник короля, слышащий приказ, получает бонус состояния +5 к следующему броску урона против этого врага."},"fencing-brawl":{n:"Фехтовальная драка",t:"Король пытается нанести Удар рапирой, а затем Разоружить или Захватить того же врага. Для штрафа за множественную атаку короля это одна атака, и штраф растёт только после обеих."},"kick-away":{n:"Отбросить пинком",tr:"Король Разоружением выбивает предмет из рук существа",t:"Король отбрасывает оружие пинком на расстояние до 20 футов в любом направлении. Если оружие попадает в клетку союзника, тот может поймать его свободным действием, при необходимости Отпустив то, что держит."},"kingpin-s-command":{n:"Приказ короля",t:"Король преступного мира выкрикивает приказ союзнику по выбору. Тот может потратить реакцию, чтобы Переместиться и нанести Удар. Затем союзник получает иммунитет к Приказу короля на 24 часа."},"sneak-attack":{n:"Внезапная атака",t:"Король преступного мира наносит {damage:1} дополнительного точного урона существам, {link:1|застигнутым врасплох}."}}},"cyclops-great":{name:"Великий циклоп",f:{"flash-of-brutality":{n:"Вспышка жестокости",tr:"Великий циклоп преуспевает в броске атаки",fq:"раз в день; восстанавливается, когда великий циклоп использует Свирепость",t:"Атака становится критическим успехом."},"powerful-charge":{n:"Мощный натиск",t:"Великий циклоп дважды Перемещается и наносит Удар рогом. Если он отошёл от начальной позиции хотя бы на 20 футов, урон Удара увеличивается до 3d10+20."}}},"omox-slime-demon":{name:"Омокс",f:{"cleanly-vulnerability":{n:"Уязвимость к чистоте",t:"Омокс воплощает грязь, и сама мысль о чистоте ему отвратительна. Омокс, на которого действует очищающий эффект (например, команда «прибраться» «Престидижитации»), получает {damage:1} ментального урона. Он получает этот урон и в первый раз за раунд, когда существо, по которому попала атака омокса, тратит действия на то, чтобы счистить грязь."},"absorb-weapon":{n:"Поглотить оружие",tr:"Существо попадает по омоксу рукопашным оружием",t:"Омокс пытается Разоружить существо. При критическом успехе оружие не падает на землю, а поглощается телом омокса. Чтобы вернуть его, нужно Разоружить омокса."},"liquid-leap":{n:"Прыжок через жидкость",rq:"Омокс находится в пространстве с жидкостью",t:"Омокс телепортируется из своего пространства в любое свободное пространство с жидкостью в пределах 120 футов."},"slime-trap":{n:"Слизистая ловушка",t:"Существо, по которому попал комок слизи омокса, должно преуспеть в спасброске Рефлекса КС {check:1}, иначе на 1 минуту или пока не Высвободится (КС {check:2}) получает штраф обстоятельства –10 футов ко всем Скоростям. При критическом провале существо также {link:1|неуклюже 1} на то же время."},smother:{n:"Задушить",rq:"Омокс держит существо {link:1|схваченным} или {link:2|обездвиженным}",t:"Демон обтекает существо, покрывая его сочащейся едкой слизью. Существо должно преуспеть в спасброске Стойкости КС {check:1}, иначе становится {link:3|ослеплено} и должно задержать дыхание, иначе начинает задыхаться. Эффекты длятся, пока омокс держит существо {link:4|схваченным} или {link:5|обездвиженным}."}}},"tomb-giant":{name:"Могильный великан",f:{rituals:{n:"Ритуалы",t:"КС {check:1}; сотворить нежить"},"dooming-touch":{n:"Обрекающее касание",t:"Когти могильного великана несут проклятую силу его мерзких богов. Существо, по которому попал Удар когтем могильного великана, становится {link:1|обречено 1}."},"font-of-death":{n:"Источник смерти",t:"Могильный великан обращает духовный поток на только что умершее существо, временно превращая его в неустойчивый сосуд, питаемый Пустотой. Великан касается существа, умершего в последние 24 часа, наполняя его плоть и кости энергией пустоты. Один раз в течение следующего часа великан может одним действием (с любого расстояния) высвободить эту пустоту из трупа взрывом, наносящим {damage:1} урона пустотой во вспышке 15 футов (простой спасбросок Стойкости КС {check:1}); если не высвободить её до конца часа, энергия безвредно рассеивается. Великан не может использовать Источник смерти, пока предыдущий труп ещё наполнен."}}},valkyrie:{name:"Валькирия",f:{"claimer-of-the-slain":{n:"Собирательница павших",t:"Валькирии чувствуют души недавно павших в бою. Валькирия может 10 минут молиться над телом существа, умершего не более 12 часов назад, и если оно достойно стать эйнхерием, валькирия превращает его в эйнхерия."},ravenspeaker:{n:"Речь воронов",t:"Валькирии держат воронов слугами и шпионами. Они могут говорить с воронами, и у каждой может быть до трёх воронов-прислужников, исполняющих её приказы. Валькирии постоянно воспринимают всё, что чувствуют их вороны."},"recall-the-fallen":{n:"Вернуть павшего",tr:"Союзное существо в пределах 60 футов, не конструкт и не нежить, опускается до 0 ОЗ, и его состояние «при смерти» 2 или меньше",t:"Валькирия восстанавливает цели 5d10 ОЗ."},"storm-of-battle":{n:"Буря битвы",t:"Валькирия бросает копьё в воздух, вызывая огромную бурю в 100-футовой эманации. Копья молний обрушиваются на врагов в области, нанося {damage:1} урона электричеством (простой спасбросок Рефлекса КС {check:1})."}}},"adult-phase-dragon":{name:"Взрослый фазовый дракон",f:{"unerring-location":{n:"Непогрешимое место",t:"Дракон автоматически пытается противодействовать любому эффекту телепортации, нацеленному на него (ранг противодействия 7, модификатор противодействия +25). Вместо этого дракон может выбрать, чтобы эффект подействовал как обычно. На других существ, на которых нацелен тот же эффект, он действует как обычно."},shoo:{n:"Кыш!",tr:"Враг в пределах 25 футов наносит дракону урон",t:"Дракон телепортирует существо на расстояние до 15 футов. Точка назначения должна быть на земле и в пространстве без опасностей."},"dislocating-breath":{n:"Смещающее дыхание",t:"Дракон выдыхает вихрь энергии, растаскивающий существ, нанося {damage:1} урона силой в конусе 40 футов (простой спасбросок Рефлекса КС {check:1}). Каждое существо, провалившее спасбросок, дракон может телепортировать на расстояние до 40 футов (вдвое дальше при критическом провале) в любом направлении. Точка назначения должна быть на земле и в пространстве без опасностей. Дракон не может снова использовать Смещающее дыхание 1d4 раунда."},"phase-jump":{n:"Фазовый прыжок",t:"Дракон телепортируется на расстояние до 75 футов. Если он в воздухе, он сохраняет движение и не падает в конце хода, даже если не тратил действие на Полёт."},"portal-strike":{n:"Удар сквозь портал",t:"Дракон на мгновение открывает маленький портал и наносит Удар когтем по существу в пределах 75 футов. Цель {link:1|застигнута врасплох} против этого Удара."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Каждый раз, совершая критическое попадание Ударом, дракон выбирает: восстановить Смещающее дыхание или вернуть потраченное заклинание телепортации."}}},"cave-worm":{name:"Пещерный червь",f:{inexorable:{n:"Неумолимый",t:"Пещерный червь избавляется от состояний {link:1|парализован}, {link:2|замедлен} и {link:3|ошеломлён} в конце своего хода. Он также невосприимчив к штрафам к Скоростям и состоянию {link:4|неподвижен} и не замечает сложной и очень сложной местности."},"slough-skin":{n:"Сбросить кожу",tr:"На пещерного червя должно подействовать состояние или вредный эффект (например, «Проклятое превращение»)",t:"Пещерный червь отменяет это состояние или эффект, сбрасывая внешний слой кожи. Так нельзя избежать эффектов артефактов, божеств и подобных могучих источников."},"cave-worm-venom":{n:"Яд пещерного червя",t:"**Спасбросок** Стойкость КС {check:1}; **Наибольшая длительность** 6 раундов; **Стадия 1** {damage:1} урона ядом и {link:1|ослаблен 2} (1 раунд); **Стадия 2** {damage:2} урона ядом и {link:2|ослаблен 2} (1 раунд); **Стадия 3** {damage:3} урона ядом и {link:3|ослаблен 2} (1 раунд)"},"fast-swallow":{n:"Быстрое проглатывание",tr:"Пещерный червь Захватывает существо",t:"Червь использует Проглатывание."},regurgitate:{n:"Отрыгнуть",t:"Пещерный червь может с силой отрыгнуть проглоченное существо или валун, совершив дистанционный Удар. Удар наносит дробящий урон в зависимости от размера снаряда: Крошечный — 2d6+13, Маленький — 3d6+13, Средний — 4d6+13, Большой — 5d6+13, Огромный — 6d6+13. Отрыгнутое существо получает урон от падения с высоты цели или с 20 футов — что больше. Валуны занимают место в желудке червя как существа того же размера, и пещерные черви часто носят в себе несколько проглоченных валунов. Пещерный червь может одним действием проглотить новый валун."},"rock-tunneler":{n:"Прокладчик туннелей",t:"Пещерный червь может прорываться сквозь сплошной камень со Скоростью 20 футов. Если хочет, он оставляет туннель — и обычно оставляет."},"swallow-whole":{n:"Проглатывание",t:`Огромное, 3d6+9 дробящего, Разрыв 24
Монстр пытается проглотить существо указанного размера или меньше, которое держит {link:4|схваченным} или {link:5|обездвиженным} челюстями или пастью. Если проглоченное существо — наибольшего указанного размера, монстр больше не может использовать Проглатывание. Если существо меньше, монстр обычно может проглотить ещё; сколько — решает Мастер. Монстр совершает проверку Атлетики против КС Рефлекса {link:6|схваченного} существа. При успехе он проглатывает существо. Пасть или челюсти монстра больше не держат проглоченное существо, так что монстр снова может наносить ими Удары или Захватывать. Атаковать проглоченных существ монстр не может.
Проглоченное существо {link:1|схвачено}, {link:2|замедлено 1} и должно задержать дыхание, иначе начинает задыхаться. Оно получает указанный урон, когда его проглатывают, и в конце каждого своего хода, пока остаётся проглоченным. Если жертва Высвобождается из состояния «{link:7|схвачен}» от этой способности, она выходит через пасть монстра; при этом освобождаются и другие существа, {link:8|схваченные} пастью или челюстями. Проглоченное существо может атаковать монстра, но только безоружными атаками или оружием лёгкой массы или меньше. Против этих атак монстр {link:3|застигнут врасплох}. Если монстр получает от одной атаки или заклинания колющий или рубящий урон не меньше указанного значения Разрыва, проглоченное существо прорезает себе выход. Существо, освободившееся Высвобождением или прорезав выход, сразу может дышать и покидает пространство монстра.
Если монстр умирает, проглоченное существо могут освободить существа рядом с трупом, потратив вместе 3 действия на то, чтобы вскрыть монстра оружием или безоружной атакой с колющим или рубящим уроном.`},thrash:{n:"Метаться",t:"Червь пытается нанести по одному Удару каждому существу в своей досягаемости. Челюстями он может ударить не больше одного раза, жалом — не больше одного раза, телом — сколько угодно. Каждая атака учитывается в штрафе за множественную атаку червя, но штраф растёт только после всех атак."}}},"hero-hunter":{name:"Охотник на героев",f:{"prepared-trapper":{n:"Запасливый ловец",t:"Охотник на героев носит материалы, чтобы Смастерить две сигнальные ловушки, две хватающие ловушки, одну ловушку-крюк и одну оглушающую ловушку. Использованные припасы он пополняет при каждой ежедневной подготовке."},"nimble-dodge":{n:"Проворное уклонение",tr:"Охотник на героев становится целью рукопашной или дистанционной атаки атакующего, которого видит",t:"Охотник на героев получает бонус обстоятельства +2 к КБ против этой атаки."},"deadly-snares":{n:"Смертельные ловушки",t:"Охотник на героев Мастерит ловушку, на которую обычно уходит не больше 1 минуты. КС Скрытности, чтобы найти ловушку, и КС Воровства, чтобы её обезвредить, равны КС Ремесла охотника, если он выше КС ловушки."},"felling-shot":{n:"Сбивающий выстрел",t:"Охотник на героев совершает дистанционный Удар. Если он попадает по летящей цели и наносит урон, цель падает на расстояние до 120 футов, но без урона от падения. До конца следующего хода охотника существо не может Летать, Прыгать, левитировать или иначе отрываться от земли."},"hunter-s-precision":{n:"Точность охотника",t:"Охотник на героев умеет выследить и убить любую дичь. Пока он в этой стойке, все его Удары наносят {damage:1} дополнительного точного урона, а шаг дистанции его Ударов дистанционным оружием на 20 футов больше обычного. При критическом попадании Ударом оружием цель также получает {damage:2} стойкого урона кровотечением."}}},juggernaut:{name:"Джаггернаут",f:{"integrated-weapon":{n:"Встроенное оружие",t:"В доспех джаггернаута встроено одно рукопашное оружие — например, вращающаяся пила с алмазными зубьями, огромный пневматический бур или тяжёлая шипастая перчатка. От вида оружия урон Ударов не меняется, но зависит тип урона — дробящий, колющий или рубящий. Имея инструменты и мастерскую, джаггернаут может за 2 часа заменить встроенное оружие доспеха."},"power-source":{n:"Источник энергии",t:"Доспеху джаггернаута нужен встроенный источник энергии — например, паровой котёл или алхимический резервуар. От него зависит тип урона некоторых способностей — холод, электричество, огонь или яд."},"galvanized-plating":{n:"Гальваническая обшивка",t:"У джаггернаута сопротивление 10 к типу урона источника энергии доспеха."},"self-destruct":{n:"Самоуничтожение",tr:"ОЗ джаггернаута опускаются до 0",t:"Джаггернаут падает, а его доспех мерно тикает. В начале того хода, который был бы следующим ходом джаггернаута, источник энергии доспеха взрывается, полностью уничтожая доспех и нанося {damage:1} урона в 30-футовой эманации (простой спасбросок Рефлекса КС {check:1}). Тип урона взрыва — тип источника энергии доспеха. Соседнее существо может остановить самоуничтожение, преуспев в проверке Воровства КС {check:2}, чтобы Обезвредить устройство."},"energy-projector":{n:"Излучатель энергии",t:`Джаггернаут носит мощное снарядное оружие наподобие пушки, которое держат двумя руками; оно наносит {damage:1} урона всем существам в области (простой спасбросок КС {check:1}); тип урона, область и спасбросок зависят от источника энергии доспеха, как указано ниже. После выстрела Излучатель энергии нельзя использовать снова 1d4 раунда.
Холод — конус холода 30 футов (Рефлекс)
Электричество — линия электричества 60 футов (Рефлекс)
Огонь — конус огня 30 футов (Рефлекс)
Яд — конус ядовитого газа 30 футов (Стойкость)`},"jump-jets":{n:"Прыжковые двигатели",t:"До конца текущего хода джаггернаут получает скорость полёта 15 футов. Если, теряя скорость полёта, он не стоит на твёрдой земле, он падает. После окончания эффекта джаггернаут не может снова использовать Прыжковые двигатели 1 раунд."},trample:{n:"Растоптать",t:`Средние или меньше, латный кулак, КС {check:1}
Монстр Перемещается на расстояние до удвоенной скорости и может проходить через клетки существ указанного размера, растаптывая каждое существо, в чью клетку входит. За одно использование монстр может растоптать одно и то же существо только один раз. Монстр наносит урон указанного Удара, но растоптанные существа могут совершить простой спасбросок Рефлекса против указанного КС (без урона при критическом успехе, половина урона при успехе, двойной урон при критическом провале).`}}},"thanadaemon-death-daemon":{name:"Танадаймон (даймон смерти)",f:{"terrifying-gaze":{n:"Пугающий взор",t:"30 футов. Когда существо заканчивает ход в ауре, оно должно совершить спасбросок Воли КС {check:1}. При провале оно становится {link:1|напугано 2}. Затем существо получает временный иммунитет к пугающему взору (но не к Сосредоточенному взору) на 24 часа."},"draining-strike":{n:"Иссушающий удар",t:"Когда танадаймон наносит урон живому существу рукопашным Ударом, существо должно преуспеть в спасброске Стойкости КС {check:1}, иначе становится {link:1|истощено 1}. Каждый следующий урон от танадаймона при проваленном спасброске увеличивает истощение на 1, но не выше {link:2|истощения 4}."},"focus-gaze":{n:"Сосредоточенный взор",t:"Танадаймон впивается взглядом в одно существо, которое видит в пределах 30 футов. Цель должна сразу совершить спасбросок Воли КС {check:1} против пугающего взора танадаймона. Если цель уже была {link:1|напугана}, при провале она {link:2|бежит} 1d4 раунда; у этого второго эффекта есть трейт недееспособности. После спасброска существо получает временный иммунитет к этой способности до начала следующего хода танадаймона."},"soul-crush":{n:"Раздавить душу",rq:"У танадаймона есть камень души",t:"Танадаймон раздавливает камень души в руке и на 1 минуту получает быстрое исцеление 15."},rituals:{n:"Ритуалы",t:"КС {check:1}; сотворить нежить"}}},"tide-giant":{name:"Великан прилива",f:{"cloak-of-high-tide":{n:"Плащ высокого прилива",t:"10 футов. Магия стихии воды приливает к великану прилива и отливает от него. В начале каждого хода великана в бою его плащ высокого прилива автоматически включается, если был выключен, или выключается, если был включён. Любое существо, кроме великана прилива, входящее в ауру или начинающее в ней ход, пока плащ включён, восстанавливает 5 ОЗ; это эффект исцеления жизненной силой, и существо получает его не чаще раза в раунд. Включённый плащ выглядит как волшебный струящийся плащ из морской пены, ниспадающий с плеч великана и задней стороны его конечностей. Вне боя плащ выключен."},"blood-tide":{n:"Кровавый прилив",t:"Великан прилива Плывёт (или Плывёт дважды, если плащ высокого прилива включён). Выставив трезубец, он полосует тех, мимо кого проплывает, нанося {damage:1} колющего урона и {damage:2} стойкого урона кровотечением (простой спасбросок Рефлекса КС {check:1}) каждому врагу, к которому подходит ближе чем на 10 футов. На каждое существо одно использование Кровавого прилива действует лишь раз."},"tine-and-tide":{n:"Зубец и прилив",t:"Из трезубца великана бьёт волна — конус 15 футов или 5-футовая вспышка в пределах 100 футов. Если плащ высокого прилива включён — конус 30 футов или 10-футовая вспышка. Каждое существо в области получает {damage:1} дробящего урона (простой спасбросок Рефлекса КС {check:1})."}}},"adult-cinder-dragon":{name:"Взрослый пепельный дракон",f:{"dragon-heat":{n:"Драконий жар",t:"5 футов, {damage:1} урона огнём (простой спасбросок Рефлекса КС {check:1})"},"pyre-breath":{n:"Погребальное дыхание",t:"Дракон выдыхает поток пламени, нанося {damage:1} урона огнём в конусе 50 футов (простой спасбросок Рефлекса КС {check:1}). Существа, критически проваливающие спасбросок, загораются и получают {damage:2} продолжительного урона огнём. Затем на 1 минуту область заполняет чёрный дым. Это действует как заклинание «туман», но заполняет область конуса. Дракон не может снова использовать Погребальное дыхание 1d4 раунда."},"smoke-vision":{n:"Зрение сквозь дым",t:"Дым не мешает пепельному дракону видеть: он не замечает состояния «скрыт» из-за дыма."},"frightful-presence":{n:"Устрашающее присутствие",t:`90 футов, КС {check:1}
Существо, впервые оказавшееся в области, должно совершить спасбросок Воли.
При любом результате спасброска существо получает временный иммунитет к Устрашающему присутствию этого монстра на 1 минуту.
**Критический успех** Присутствие на существо не действует.
**Успех** Существо {link:1|напугано 1}.
**Провал** Существо {link:2|напугано 2}.
**Критический провал** Существо {link:3|напугано 4}.`},"boiling-blood":{n:"Кипящая кровь",tr:"По дракону совершают критическое попадание рукопашной атакой",t:"Раскалённая кровь дракона выплёскивается на атакующего. Цель получает {damage:1} урона огнём (простой спасбросок Рефлекса КС {check:1})."},"reactive-strike":{n:"Реагирующий удар",t:`Только челюстями.
**Триггер** Существо в досягаемости монстра использует действие воздействия или передвижения, совершает дистанционную атаку или покидает клетку во время действия передвижения.
**Эффект** Монстр совершает рукопашный Удар по вызвавшему реакцию существу. Если это критическое попадание, а триггером было действие воздействия, монстр срывает это действие. Этот Удар не увеличивает штраф за множественную атаку монстра, и штраф к нему не применяется.`},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар крылом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Погребальное дыхание каждый раз, когда совершает критическое попадание Ударом."},"stoke-the-flames":{n:"Раздуть пламя",t:"Дракон раздувает огонь вокруг. Каждый враг в пределах 60 футов, получающий продолжительный урон огнём, получает {damage:1} урона огнём."}}},"adult-rune-dragon":{name:"Взрослый рунный дракон",f:{"canceling-rune":{n:"Отменяющая руна",tr:"Дракон становится целью заклинания, требующего спасброска",t:"Дракон пытается разрушить основные руны заклинания: он пытается противодействовать ему (ранг противодействия 7, модификатор противодействия +26). При успехе заклинание не действует на дракона; на остальных — как обычно. Дракон не может снова использовать Отменяющую руну 1d4 раунда."},"entangling-rune":{n:"Опутывающая руна",t:"Рунный дракон создаёт большую руну-ловушку во вспышке 10 футов в пределах 60 футов. Существо, кроме дракона, входящее в эту область или заканчивающее в ней ход, активирует руну, и она его опутывает. Существо должно преуспеть в спасброске Рефлекса КС {check:1}, иначе становится {link:1|неподвижно} на 1 минуту или пока не Высвободится. Руна удерживает лишь одно существо одновременно. Руна исчезает, когда существо преуспевает против неё, успешно Высвобождается из неё или через 1 минуту. Соседнее с руной существо может Взаимодействием убрать её."},"runic-breath":{n:"Рунное дыхание",t:"Дракон выпускает сотни рун, взрывающихся при ударе, нанося {damage:1} урона в конусе 40 футов (простой спасбросок Рефлекса КС {check:1}). Тип урона определяется Изменчивыми рунами. На существ, провалившихся спасбросок, также действует взрывная руна. Дракон не может снова использовать Рунное дыхание 1d4 раунда."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"magic-sense":{n:"Чутьё магии",t:"Рунный дракон знает обо всех действующих магических способностях и эффектах на указанном расстоянии. Когда дракон Ищет, он получает на этом расстоянии эффект «Обнаружения магии» 4-го ранга (вдобавок к обычному эффекту Поиска)."},"runic-scales":{n:"Рунная чешуя",t:"Чешуя рунного дракона служит рунными камнями. Сам дракон не может пользоваться эффектами и способностями рун на чешуе, но может переносить эти руны на подходящие предметы. Перенос руны на предмет или с предмета занимает 1 минуту, в течение которой дракон {link:1|застигнут врасплох}. Перенос происходит автоматически без проверки, но если дракон прекращает его или его прерывают, руна уничтожается. На чешуе рунного дракона может быть сколько угодно рун, но обычно их лишь несколько одновременно."},"retributive-rune":{n:"Руна возмездия",tr:"Существо в пределах 15 футов наносит рунному дракону урон",t:"Вспышкой рунной магии рунный дракон использует на вызвавшем реакцию существе способность Взрывная руна и сразу её взрывает, если она не взорвалась сама."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Рунное дыхание каждый раз, когда совершает критическое попадание Ударом."},"detonating-rune":{n:"Взрывная руна",t:"Удары и способности рунного дракона могут оставлять на целях взрывную руну. Если существо должно получить взрывную руну, уже имея её, вместо второй руны срабатывает имеющаяся: она наносит цели {damage:1} урона и расходуется. Тип урона взрывной руны совпадает с нынешней Изменчивой руной дракона. Существо может Взаимодействием убрать руну. Невзорвавшиеся взрывные руны исчезают через 1 минуту."},"shifting-runes":{n:"Изменчивые руны",t:"Рунный дракон выбирает урон кислотой, холодом, электричеством, огнём или звуком. Руны на драконе меняются, образуя на чешуе руны этой энергии. Дракон получает иммунитет к этому типу урона, а его взрывные руны и Рунное дыхание наносят урон этого типа. Любой, кто обучен Аркане, сразу узнаёт энергию вытравленной руны без проверки."}}},"curse-monger":{name:"Проклинатель",f:{"incurable-curse":{n:"Неизлечимое проклятие",t:"Проклинатель навсегда {link:1|неуклюж 1}, {link:2|истощён 1}, {link:3|ослаблен 1} или {link:4|одурманен 1} из-за проклятия, которое никак нельзя с него снять. Мастер выбирает состояние и решает, арканное это проклятие, сакральное, оккультное или природное."},"cursed-aura":{n:"Проклятая аура",t:"30 футов. Сама земля и воздух вокруг проклинателя отравлены проклятиями, отягощающими его душу. Любое существо, входящее в ауру или начинающее в ней ход, должно преуспеть в спасброске Воли КС {check:1}, иначе становится {link:1|обречено 1} ({link:2|обречено 2} при критическом провале). При любом исходе существо затем получает временный иммунитет на 1 час."},"share-burden":{n:"Разделить бремя",t:"Проклинатель делит своё ужасное бремя с одним существом, которое видит в пределах 120 футов. Цель должна преуспеть в спасброске Воли КС {check:1}, иначе на 24 часа получает то же состояние, что и от неизлечимого проклятия проклинателя. При критическом провале значение состояния — 2. Проклятие длится 24 часа, но его можно снять (в отличие от неизлечимого) и оно заканчивается, если проклинатель умирает. У этого действия тот же трейт традиции, что у неизлечимого проклятия."}}},"graveknight-warmaster":{name:"Рыцарь могилы, полководец",f:{"hungry-armor":{n:"Голодный доспех",t:"Существо, наносящее рыцарю могилы Удар рукопашным оружием, должно преуспеть в спасброске Рефлекса КС {check:1}, иначе лишится оружия. При критическом провале оружие оказывается в пространстве рыцаря могилы. Существо, попавшее по рыцарю безоружной атакой, должно преуспеть в спасброске Рефлекса КС {check:2}, иначе рыцарь держит его {link:1|схваченным} до конца следующего хода существа, пока оно не Высвободится или пока рыцарь не сдвинется — что наступит раньше."},"sacrilegious-aura":{n:"Святотатственная аура",t:"30 футов. Когда существо в ауре использует заклинание или способность жизненной силы, рыцарь могилы автоматически пытается противодействовать им с модификатором противодействия +23."},"devastating-blast":{n:"Опустошительный выброс",t:"Рыцарь могилы выпускает конус энергии 30 футов. Существа в области получают {damage:1} урона электричеством по области (простой спасбросок Рефлекса КС {check:1}). Рыцарь может использовать эту способность раз в 1d4 раунда."},"exemplar-of-violence":{n:"Образец насилия",t:"Рыцарь могилы наносит Удар, и его доспех вспыхивает зловещей силой, подталкивая союзников к насилию. После Удара союзники, видящие рыцаря, могут реакцией сделать Шаг или Переместиться, но должны закончить движение рядом с врагом. Один союзник по выбору рыцаря может вместо этого реакцией нанести Удар."},"phantom-mount":{n:"Призрачный скакун",t:"Рыцарь могилы призывает сверхъестественного скакуна, как заклинанием «Чудесный скакун», усиленным до 7-го ранга. У скакуна КБ 34, Стойкость +23, Рефлекс +20, Воля +20 и 85 ОЗ. Если скакун уничтожен, рыцарь должен подождать 1 час, прежде чем снова использовать эту способность."},"ruinous-weapons":{n:"Губительное оружие",t:"Любое оружие или безоружная атака рыцаря могилы получает эффекты руны оружия +1 большей разящей и руны большего разряда."},"graveknight-s-curse":{n:"Проклятие рыцаря могилы",t:`Носить доспех рыцаря могилы очень опасно: сущность рыцаря неизбежно убивает носителя, превращая его плоть в новое тело рыцаря. Снятие проклятия позволяет снять доспех, но если снова его надеть, проклятие вернётся. Если носитель умирает от другой причины, пока на нём доспех, или если возрождение рыцаря завершается раньше, чем носитель умрёт от проклятия, носитель сразу переходит к стадии 3.
Проклятие действует на любого, кто носит доспех рыцаря могилы хотя бы 1 час; **Спасбросок** Воля КС {check:1}; **Начало** 1 час; **Стадия 1** {link:1|обречён 1} и не может снять доспех (1 день); **Стадия 2** {link:2|обречён 2}, штраф состояния −10 футов к скоростям, не может снять доспех (1 день); **Стадия 3** умирает и превращается в рыцаря могилы этого доспеха.`}}},siegebreaker:{name:"Сокрушитель осад",f:{"alchemical-grenades":{n:"Алхимические гранаты",t:"Сокрушитель осад носит 15 алхимических гранат, наносящих урон кислотой, холодом или огнём плюс {damage:1} стойкого урона и {damage:2} урона брызгами того же типа (обычно по пять каждого типа). Он пополняет гранаты каждый день."},"explosive-compounds":{n:"Взрывчатые смеси",t:"Когда атакующий критически попадает по сокрушителю осад, одна из его алхимических гранат взрывается. Мастер выбирает гранату случайно. Сокрушитель получает урон от гранаты, как будто в него попали ею (сопротивление учитывается как обычно), а каждое существо в 10-футовой эманации получает урон брызгами."},"expanded-splash":{n:"Широкие брызги",t:"Гранаты сокрушителя осад наносят урон брызгами в радиусе 10 футов."},"quick-grenadier":{n:"Быстрый гренадёр",t:"Сокрушитель осад Взаимодействует, чтобы достать гранату, а затем совершает ею Удар."},"the-wall-must-fall":{n:"Стена должна пасть",rq:"Сокрушитель осад стоит у подножия укреплённой стены",t:"Годами сокрушитель осад изучал, как сочетать алхимические составы гранат, чтобы многократно умножить их силу и создать жуткую бомбу, способную пробить городскую стену. Сокрушитель тратит 10 минут, смешивая составы 9 разных алхимических гранат по выбору, и ставит запал на время до 1 минуты. Когда время выходит, бомба взрывается сосредоточенной 20-футовой вспышкой, нанося {damage:1} урона кислотой, холодом или огнём, который игнорирует до 10 твёрдости построек. Любое существо в области может уменьшить получаемый урон простым спасброском Рефлекса КС {check:1}."}}},"adult-requiem-dragon":{name:"Взрослый дракон-реквием",f:{"soul-journey":{n:"Путешествие души",t:"Дракон тратит 1 час на путь по планарным протокам в посмертие и попадает в любую его точку. Это действует как «Межпланарная телепортация», но дракон может прибыть точно куда захочет на любом основном плане."},"status-sight":{n:"Зрение состояния",t:"Дракон-реквием автоматически знает ОЗ всех существ, которых видит."},"soul-anchor":{n:"Якорь души",tr:"ОЗ существа в пределах 60 футов должны опуститься до 0",t:"Дракон приковывает душу существа к телу. У существа остаётся 1 ОЗ, оно становится {link:1|обречено 2} и на 1 минуту получает быстрое исцеление, равное уровню дракона. Затем существо получает временный иммунитет к Якорю души на 24 часа."},"withhold-death":{n:"Удержать смерть",tr:"По дракону критически попадает атака",t:"Дракон противится ослаблению своей души и предотвращает часть урона. Он получает сопротивление 15 ко всему урону от этой атаки."},"dooming-breath":{n:"Обрекающее дыхание",t:"Из пасти дракона вырывается энергия души, нанося {damage:1} урона духом в линии 90 футов (простой спасбросок Рефлекса КС {check:1}). Нежить, провалившая спасбросок, также должна преуспеть в спасброске Воли КС {check:2}, иначе станет {link:1|обречена 1}. Если цель уже обречена, значение увеличивается на 1 (но не выше {link:2|обречённости 4}). Дракон не может снова использовать Обрекающее дыхание 1d4 раунда."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон наносит два Удара когтями и один Удар хвостом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Обрекающее дыхание каждый раз, когда совершает критическое попадание Ударом."},"soul-shield":{n:"Щит души",t:"Дракон-реквием своей жизненной сущностью создаёт щит духовной энергии вокруг существа в пределах 60 футов. Щит связывает дракона и существо, как «Разделить жизнь», но не заканчивается из-за расстояния и держится 1 час. Кроме того, существо получает сопротивление 5 к физическому урону и урону духом, которое применяется к половине получаемого им урона. Дракон может Отменить эффект."}}},"animated-colossus":{name:"Оживлённый колосс",f:{"construct-armor":{n:"Броня конструкта",t:"Как у обычного предмета, у оживлённого колосса есть твёрдость. Твёрдость уменьшает любой получаемый колоссом урон на своё значение. Когда ОЗ оживлённого колосса опускаются ниже половины или сразу, когда он получает урон от критического попадания, его броня конструкта ломается: твёрдость пропадает, а КБ снижается до 35."},enormous:{n:"Громадный",t:"Оживлённый колосс занимает 6 на 6 клеток (30 на 30 футов) и высотой 100 футов."},"colossus-s-grasp":{n:"Хватка колосса",t:"Колосс может Захватить существо одной рукой. Держа существо {link:1|схваченным} или {link:2|обездвиженным} в кулаке, он может передвигаться как обычно, унося его с собой. Если он так держит {link:3|схваченными} два существа, он не может наносить Удары кулаком."},constrict:{n:"Сдавливание",t:`3d12+11 дробящего, КС {check:1}
Монстр наносит указанный урон любому числу существ, которых он держит {link:1|схваченными} или {link:2|обездвиженными}. Каждое из них может совершить простой спасбросок Стойкости против указанного КС.`},trample:{n:"Растоптать",t:`Огромные или меньше, нога, КС {check:1}
Монстр Перемещается на расстояние до удвоенной скорости и может проходить через клетки существ указанного размера, растаптывая каждое существо, в чью клетку входит. За одно использование монстр может растоптать одно и то же существо только один раз. Монстр наносит урон указанного Удара, но растоптанные существа могут совершить простой спасбросок Рефлекса против указанного КС (без урона при критическом успехе, половина урона при успехе, двойной урон при критическом провале).`}}},"benthic-worm":{name:"Бентический червь",f:{inexorable:{n:"Неумолимый",t:"Как у пещерного червя."},"slough-skin":{n:"Сбросить кожу",t:"Как у пещерного червя."},"benthic-worm-venom":{n:"Яд бентического червя",t:"**Спасбросок** Стойкость КС {check:1}; **Наибольшая длительность** 6 раундов; **Стадия 1** {damage:1} урона ядом и {link:1|неуклюж 2} (1 раунд); **Стадия 2** {damage:2} урона ядом и {link:2|неуклюж 2} (1 раунд); **Стадия 3** {damage:3} урона ядом и {link:3|неуклюж 2} (1 раунд)"},"fast-swallow":{n:"Быстрое проглатывание",tr:"Червь Захватывает существо",t:"Червь использует Проглатывание."},"swallow-whole":{n:"Проглатывание",t:`Огромное, 3d8+10 дробящего, Разрыв 27
Монстр пытается проглотить существо указанного размера или меньше, которое держит {link:4|схваченным} или {link:5|обездвиженным} челюстями или пастью. Если проглоченное существо — наибольшего указанного размера, монстр больше не может использовать Проглатывание. Если существо меньше, монстр обычно может проглотить ещё; сколько — решает Мастер. Монстр совершает проверку Атлетики против КС Рефлекса {link:6|схваченного} существа. При успехе он проглатывает существо. Пасть или челюсти монстра больше не держат проглоченное существо, так что монстр снова может наносить ими Удары или Захватывать. Атаковать проглоченных существ монстр не может.
Проглоченное существо {link:1|схвачено}, {link:2|замедлено 1} и должно задержать дыхание, иначе начинает задыхаться. Оно получает указанный урон, когда его проглатывают, и в конце каждого своего хода, пока остаётся проглоченным. Если жертва Высвобождается из состояния «{link:7|схвачен}» от этой способности, она выходит через пасть монстра; при этом освобождаются и другие существа, {link:8|схваченные} пастью или челюстями. Проглоченное существо может атаковать монстра, но только безоружными атаками или оружием лёгкой массы или меньше. Против этих атак монстр {link:3|застигнут врасплох}. Если монстр получает от одной атаки или заклинания колющий или рубящий урон не меньше указанного значения Разрыва, проглоченное существо прорезает себе выход. Существо, освободившееся Высвобождением или прорезав выход, сразу может дышать и покидает пространство монстра.
Если монстр умирает, проглоченное существо могут освободить существа рядом с трупом, потратив вместе 3 действия на то, чтобы вскрыть монстра оружием или безоружной атакой с колющим или рубящим уроном.`},thrash:{n:"Метаться",t:"Как у пещерного червя."},breach:{n:"Выпрыгнуть из воды",t:"Бентический червь Плывёт на расстояние до своей скорости плавания, а затем Прыгает из воды вертикально на высоту до 30 футов и в высшей точке прыжка наносит Удар по существу (так он может атаковать существо в пределах 45 футов от поверхности воды). После Удара червь с плеском падает обратно. При этом Ударе он может использовать Улучшенный захват, а затем Быстрое проглатывание."}}},"grand-inquisitor":{name:"Великий инквизитор",f:{"searching-gaze":{n:"Испытующий взгляд",t:"30 футов. Когда противник заканчивает ход в ауре, он должен совершить спасбросок Воли КС {check:1}, иначе становится {link:1|напуган 1} ({link:2|напуган 2} при критическом провале), а великий инквизитор узнаёт его поверхностные мысли (а при критическом провале — и скрытые мотивы)."},"symbol-of-loyalty":{n:"Символ верности",t:"60 футов. Союзники в ауре 14-го уровня и ниже, верные делу великого инквизитора, получают бонус состояния +3 к спасброскам Воли."},"reactive-strike":{n:"Реагирующий удар",t:"Если атака великого инквизитора попадает, а реакцию вызвало {link:1|напуганное} существо, действие-триггер срывается."},condemn:{n:"Осудить",t:"Великий инквизитор Деморализует. При успехе цель становится {link:1|ошеломлена} со значением, равным значению её состояния {link:2|напуган}."},"i-am-the-law":{n:"Закон — это я!",t:"Великий инквизитор клянётся обрушить на врагов всю ярость державы. До трёх союзников более низкого уровня в пределах 60 футов от него могут реакцией Захватить, нанести Удар или Опрокинуть с бонусом состояния +2."},"twisting-fear":{n:"Скручивающий страх",t:"Удары великого инквизитора наносят {damage:1} дополнительного точного урона {link:1|напуганным} существам."}}},"jotund-troll":{name:"Ётунский тролль",f:{"head-regrowth":{n:"Отращивание головы",t:"Регенерация ётунского тролля может отращивать отрубленные головы. Восстановив ОЗ регенерацией, тролль совершает чистую проверку КС 8. При успехе одна недостающая голова полностью отрастает, при критическом успехе — две. Если ётунский тролль теряет последнюю голову, он сразу умирает."},"reactive-heads":{n:"Головы наготове",t:"Ётунский тролль получает лишнюю реакцию в раунд за каждую голову сверх первой; их можно использовать только на Реагирующие удары челюстями или Быстрое проглатывание. На одно действие-триггер он не может использовать больше 1 реакции, даже если существо проходит несколько клеток в его досягаемости, и каждый Реагирующий удар наносит другой головой. Каждый раз, когда тролль лишается головы, он теряет 1 лишнюю реакцию в раунд."},"furious-roar":{n:"Яростный рёв",tr:"Ётунский тролль получает урон электричеством или огнём",t:"Ётунский тролль использует Какофонический рёв и, если знает источник урона, может Переместиться к нему. Если у тролля стойкий урон огнём, он совершает чистую проверку КС 15, чтобы его снять."},"cacophonous-roar":{n:"Какофонический рёв",t:`Ётунский тролль ревёт всеми головами, мистически искажая разум слушающих. Каждое существо, кроме троллей, в 100-футовой эманации должно совершить спасбросок Воли КС {check:1}.
**Критический успех** Существо не затронуто и получает временный иммунитет на 24 часа.
**Успех** Существо {link:1|одурманено 1} на 1 раунд.
**Провал** Существо {link:2|одурманено 2} на 1 раунд.
**Критический провал** Существо в {link:3|замешательстве} на 1 раунд.`},"fast-swallow":{n:"Быстрое проглатывание",tr:"Ётунский тролль Захватывает существо челюстями",t:"Тролль использует Проглатывание."},"ravenous-jaws":{n:"Ненасытные челюсти",t:"Ётунский тролль наносит столько Ударов челюстями, сколько у него голов, каждый по другой цели. Атаки учитываются в штрафе за множественную атаку тролля, но штраф растёт только после всех этих атак."},"swallow-whole":{n:"Проглатывание",t:`Среднее, 3d12+8 дробящего, Разрыв 36
Монстр пытается проглотить существо указанного размера или меньше, которое держит {link:4|схваченным} или {link:5|обездвиженным} челюстями или пастью. Если проглоченное существо — наибольшего указанного размера, монстр больше не может использовать Проглатывание. Если существо меньше, монстр обычно может проглотить ещё; сколько — решает Мастер. Монстр совершает проверку Атлетики против КС Рефлекса {link:6|схваченного} существа. При успехе он проглатывает существо. Пасть или челюсти монстра больше не держат проглоченное существо, так что монстр снова может наносить ими Удары или Захватывать. Атаковать проглоченных существ монстр не может.
Проглоченное существо {link:1|схвачено}, {link:2|замедлено 1} и должно задержать дыхание, иначе начинает задыхаться. Оно получает указанный урон, когда его проглатывают, и в конце каждого своего хода, пока остаётся проглоченным. Если жертва Высвобождается из состояния «{link:7|схвачен}» от этой способности, она выходит через пасть монстра; при этом освобождаются и другие существа, {link:8|схваченные} пастью или челюстями. Проглоченное существо может атаковать монстра, но только безоружными атаками или оружием лёгкой массы или меньше. Против этих атак монстр {link:3|застигнут врасплох}. Если монстр получает от одной атаки или заклинания колющий или рубящий урон не меньше указанного значения Разрыва, проглоченное существо прорезает себе выход. Существо, освободившееся Высвобождением или прорезав выход, сразу может дышать и покидает пространство монстра.
Если монстр умирает, проглоченное существо могут освободить существа рядом с трупом, потратив вместе 3 действия на то, чтобы вскрыть монстра оружием или безоружной атакой с колющим или рубящим уроном.`},rend:{n:"Раздирать",t:`коготь
В строке «Раздирать» указан один из Ударов монстра.
**Требования** Монстр попал по одному врагу двумя Ударами указанного вида подряд в одном раунде.
**Эффект** Монстр автоматически ещё раз наносит этому врагу урон этого Удара.`}}},"lampad-queen":{name:"Королева лампад",f:{"cavern-empathy":{n:"Пещерная эмпатия",t:"Королева лампад может Дипломатией Производить впечатление на подземных животных, растения, грибы и даже камни и обращаться к ним с совсем простыми Просьбами."},"tied-to-the-land":{n:"Связана с землёй",t:"Королева лампад неразрывно связана с определённым подземным краем, обычно — системой пещер. Пока королева здорова, природа там необычайно стойка: королева автоматически пытается противодействовать заклинаниям и ритуалам, вредящим природе (например, «Порче»), с модификатором противодействия +30 и рангом противодействия 8. Но если королева лампад заболевает телом или духом, со временем искажается или заболевает и охраняемая ею земля. Тогда исцеление королевы быстро исцеляет и весь край."},"nymph-s-beauty":{n:"Красота нимфы",t:"30 футов. Существо, начинающее ход в ауре, должно преуспеть в спасброске Воли КС {check:1}, иначе неземная красота королевы лампад на 1 минуту приводит его в {link:1|замешательство}. Пока существо в {link:2|замешательстве} от этого эффекта, его действия в {link:3|замешательстве} никогда не вредят королеве лампад."},"change-shape":{n:"Изменение формы",t:"Королевы лампад могут превращаться из исходного облика, похожего на обычную нимфу их вида, в любой облик гуманоида Маленького или Среднего размера и обратно; обычно они выбирают вариант своего облика, больше похожий на гуманоида."},"despairing-weep":{n:"Плач отчаяния",t:"Королева лампад заходится душераздирающим плачем, и окружающие невольно начинают всхлипывать вместе с ней. Каждое существо — не лампада — в пределах 120 футов, слышащее её плач, должно преуспеть в спасброске Воли КС {check:1}, иначе на него действует «Волна отчаяния»."},"focus-beauty":{n:"Сосредоточить красоту",t:"Королева лампад направляет свою красоту на цель в своей ауре. Существо должно совершить спасбросок Воли КС {check:1}. При провале на него действует аура красоты нимфы; если аура уже на него действовала, противоречивые чувства от красоты королевы усиливаются, и при получении урона цель больше не совершает чистую проверку, чтобы прекратить замешательство. Королева лампад может одним действием с трейтом концентрации направить чувства существа в {link:1|замешательстве} в определённое русло, и следующий ход оно потратит на безудержные рыдания, восторги перед королевой или иначе не совершит никаких действий, кроме переживания этих чувств. При любом результате спасброска цель получает временный иммунитет к Сосредоточению красоты до начала следующего хода королевы лампад."},inspiration:{n:"Вдохновение",t:"Королева лампад может вдохновить одно разумное существо, подарив ему знак своей благосклонности — обычно прядь волос. Пока существо носит этот знак и остаётся у королевы лампад в милости, оно получает бонус состояния +1 ко всем проверкам Ремесла, Выступления и спасброскам Воли. Если королева лампад дарует Вдохновение барду и она — муза этого барда, бард получает дополнительную пользу в зависимости от темы музы: муза знаний — ещё бонус состояния +1 ко всем проверкам Знания; муза маэстро — бонус состояния к проверкам Выступления для эффектов композиций возрастает до +2; муза эрудита — бонус состояния +4 к проверкам навыков без обучения; для всех остальных муз бонус к спасброскам Воли против фей возрастает до +2."}}},"ancient-whisper-dragon":{name:"Древний шепчущий дракон",f:{"cogitation-breath":{n:"Дыхание раздумий",t:"Дракон выдыхает сбивающие с толку миазмы, нанося {damage:1} ментального урона в конусе 50 футов (простой спасбросок Воли КС {check:1}). Существо, проваливающее спасбросок, {link:1|одурманено 1} ({link:2|одурманено 2} при критическом провале) на 1 минуту. Дракон не может снова использовать Дыхание раздумий 1d4 раунда."},"thought-whispers":{n:"Шёпот мыслей",t:"Дракон посылает разум искать чужие мысли и действует на всех существ в пределах 60 футов «Чтением мыслей» (КС Воли {check:1})."},"information-network":{n:"Сеть осведомителей",t:"Дракон может совершить проверку Общества, чтобы Вспомнить информацию, вместо проверки, чтобы Собрать информацию: он припоминает сведения от прежних осведомителей."},"diplomatic-solution":{n:"Дипломатическое решение",tr:"Дракон бросает инициативу",t:"Дракон выбирает целью всех видимых врагов в пределах 60 футов заклинанием «спокойствие», усиленным до ранга, равного половине уровня дракона с округлением вверх (спасбросок Воли КС {check:1}). Дракону не нужно Поддерживать этот эффект, но если он совершит враждебное действие против затронутых, эффект прерывается для всех существ."},"distracting-whisper":{n:"Отвлекающий шёпот",tr:"Дракона выбирают целью атаки",t:"Таинственный голос шепчет на ухо вызвавшему реакцию существу что-то тревожное: вызвавшая реакцию атака получает штраф обстоятельства −2."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Дыхание раздумий каждый раз, когда совершает критическое попадание Ударом."},"steal-knowledge":{n:"Похитить знание",t:`Дракон вырывает обрывок знаний из разума существа в пределах 60 футов, выбирая навык. Существо должно совершить спасбросок Воли КС {check:1}.
**Успех** Существо не затронуто.
**Провал** В течение следующей минуты существо получает штраф состояния −1 к проверкам этого навыка, а дракон — бонус состояния +1 к использованию этого навыка.
**Критический провал** Как провал, но штраф −2, а бонус +2.`},"unveil-secret":{n:"Раскрыть тайну",t:"Дракон проникает в разум существа в пределах 60 футов в поисках тайн и узнаёт что-то, чего существо стыдилось бы, если оно не преуспеет в спасброске Воли КС {check:1}. Цель становится {link:1|напугана 1} и не может уменьшить состояние {link:2|напуган} 1 минуту или пока дракон не раскроет тайну. Реакцией, когда существо совершает проверку, дракон может раскрыть его тайну, чтобы смутить его: существо бросает дважды и берёт худший результат; это эффект неудачи."}}},"astradaemon-void-daemon":{name:"Астрадаймон",f:{"soul-siphon":{n:"Высасывание душ",t:"30 футов. Астрадаймон черпает силу из душ недавно убитых. Если в его ауре умирает живое существо Маленького или большего размера, астрадаймон получает 5 временных ОЗ и бонус состояния +1 к броскам атаки и урона на 1 раунд, если только существо не убито способностью астрадаймона Пожрать душу. Бестелесная нежить и живые духи, странствующие вне тела, каждый раунд в ауре даймона получают {damage:1} урона духом: астрадаймон вытягивает из них клочки души."},"bent-light":{n:"Искривлённый свет",t:"Астрадаймон кажется смещённым относительно своего истинного положения, хотя находится в том же пространстве. Чтобы нацелиться на него, существа должны преуспеть в чистой проверке КС 11, как будто астрадаймон спрятан, хотя он остаётся наблюдаемым. Способности, которые действуют на чистую проверку против спрятанных существ, действуют и против искривлённого света."},"devour-soul":{n:"Пожрать душу",rq:"Астрадаймон ещё не использовал в этот ход действие с трейтом атаки",t:"Астрадаймон вытягивает и поглощает душу живого существа, которое держит {link:1|схваченным}. Существо должно преуспеть в спасброске Стойкости КС {check:1}, иначе мгновенно умирает. Если оно умирает, астрадаймон получает 10 временных ОЗ и бонус состояния +2 к броскам атаки и урона на 1 минуту (на 1 день, если жертва была 15-го уровня или выше). Убитую так жертву можно вернуть к жизни обычным образом. Выжившее существо получает временный иммунитет на 1 минуту."},"essence-drain":{n:"Иссушение сущности",t:"Попадая когтем, челюстями или хвостом, астрадаймон иссушает духовную и жизненную сущность цели. Цель получает {damage:1} урона пустотой, а астрадаймон восстанавливает столько же ОЗ. Цель должна преуспеть в спасброске Стойкости КС {check:1}, иначе становится {link:1|обречена 1} и {link:2|истощена 1}. Если цель уже была истощена или обречена, значения обоих состояний вместо этого увеличиваются на 1, но не выше 4."}}},"clockwork-dragon":{name:"Заводной дракон",f:{"wind-up":{n:"Завод",t:"1 неделя, КС {check:1}, ожидание"},"self-destruct":{n:"Самоуничтожение",t:`Заводной дракон обязан использовать эту реакцию, если создатель особо не запрограммировал его иначе
**Триггер** ОЗ заводного дракона опускаются до 0
**Эффект** Дракон со скрежетом замирает и издаёт громкое мерное тиканье. В начале того хода, который был бы его следующим, дракон взрывается, нанося {damage:1} колющего урона в 40-футовой эманации (простой спасбросок Рефлекса КС {check:1}). Соседнее существо может остановить самоуничтожение, преуспев в проверке Воровства КС {check:2}, чтобы Обезвредить устройство.`},"breathe-oil":{n:"Выдохнуть масло",t:"**Эффект** Заводной дракон выдыхает струю горящего масла, нанося {damage:1} урона огнём в конусе 40 футов (простой спасбросок Рефлекса КС {check:1}). Существа, провалившие спасбросок, покрываются горящим маслом и получают {damage:2} стойкого урона огнём. Заводной дракон не может снова Выдохнуть масло 2 раунда."},"draconic-frenzy":{n:"Драконье неистовство",t:"Заводной дракон наносит два Удара адамантиновыми когтями и один Удар крылом в любом порядке."},"spearing-tail":{n:"Хвост-копьё",t:"Заводной дракон атакует острым концом хвоста. Он наносит Удар хвостом по каждому существу на линии 20 футов, бросая атаку один раз и применяя результат к каждой цели. Каждое существо, получившее урон, также получает {damage:1} стойкого урона кровотечением (вдвое больше при критическом попадании). Для штрафа за множественную атаку дракона это считается двумя атаками."}}},"shemhazian-mutilation-demon":{name:"Шемхазиан",f:{"paralyzing-gaze":{n:"Парализующий взор",t:"30 футов. Существо — не демон, заканчивающее ход в ауре, должно совершить спасбросок Стойкости КС {check:1}. При провале оно {link:1|замедлено 1} на 1 раунд, при критическом провале — {link:2|парализовано} на 1 раунд."},"succor-vulnerability":{n:"Уязвимость к помощи",t:"Увечья, наносимые шемхазианом, — часть его самого, и он не выносит, когда их исцеляют. В первый раз за раунд, когда существо исцеляется от урона, нанесённого шемхазианом в его последний ход, демон получает {damage:1} ментального урона."},"tail-whip":{n:"Хлёст хвостом",tr:"Существо в досягаемости хвоста шемхазиана покидает клетку во время действия передвижения",t:"Шемхазиан пытается Опрокинуть это существо. При успехе существо также получает урон, как от попадания Ударом хвостом, а если оно летело — падает на 30 футов."},"enfeebling-bite":{n:"Ослабляющий укус",t:"Если Удар челюстями шемхазиана наносит существу урон, цель на 24 часа становится {link:1|ослаблена 3}. Цель может совершить спасбросок Стойкости КС {check:1}, чтобы ослабить это до {link:2|ослаблена 1} (или избежать эффекта при критическом успехе)."},"focused-gaze":{n:"Сосредоточенный взор",t:"Шемхазиан сосредотачивает взгляд на существе — не демоне, которое видит в пределах 30 футов. Если это существо ещё не {link:1|замедлено} парализующим взором шемхазиана, оно должно совершить спасбросок против парализующего взора. Если существо {link:2|замедлено}, оно должно преуспеть в спасброске Стойкости КС {check:1}, иначе становится {link:3|парализовано} на 1 раунд. Шемхазиан не может использовать эту способность против одного существа чаще раза в раунд."},rend:{n:"Раздирать",t:`коготь
В строке «Раздирать» указан один из Ударов монстра.
**Требования** Монстр попал по одному врагу двумя Ударами указанного вида подряд в одном раунде.
**Эффект** Монстр автоматически ещё раз наносит этому врагу урон этого Удара.`},rituals:{n:"Ритуалы",t:"КС {check:1}; демонический договор"}}},"ancient-coral-dragon":{name:"Древний коралловый дракон",f:{"hydraulic-breath":{n:"Водяное дыхание",t:"Дракон выдыхает струю воды под давлением, нанося {damage:1} дробящего урона в линии 120 футов (простой спасбросок Рефлекса КС {check:1}). Существа, критически провалившие спасбросок, отбрасываются на 10 футов и падают {link:1|ничком}. Дракон не может снова использовать Водяное дыхание 1d4 раунда."},"reef-armor":{n:"Доспех рифа",t:"Дракон окутывает себя защитной оболочкой из кораллов, получая 50 временных ОЗ и сопротивление 10 к колющему и рубящему урону, пока временные ОЗ не кончатся. Эффект длится 1 минуту, пока его не разрушат или пока дракон его не Отменит."},"reef-meld":{n:"Слияние с рифом",rq:"Коралловый дракон касается своего рифа",t:"Дракон сливается с рифом и исчезает вместе с не более чем восемью согласными существами во внепространственном месте, где не может ни влиять на внешний мир, ни испытывать его влияния. Эффект длится неограниченно или пока дракон его не Отменит. Слившись, дракон может за 1 минуту переместиться и выйти в любой точке своего рифа в пределах 10 миль."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"kaleidoscopic-display":{n:"Калейдоскоп",t:`90 футов. Коралловые наросты на теле дракона светятся и переливаются яркими красками, ошеломляя чувства: каждое существо, входящее в ауру или начинающее в ней ход, должно совершить спасбросок Стойкости КС {check:1}. При любом исходе существо получает временный иммунитет к калейдоскопу дракона на 1 минуту.
**Критический успех** Существо не затронуто.
**Успех** Существо {link:1|ослеплено светом} на 1 раунд.
**Провал** Существо {link:2|ослеплено} на 1 раунд.
**Критический провал** Существо {link:3|ослеплено} на 1 раунд и {link:4|ослеплено светом} на 1 минуту.`},"reef-bond":{n:"Связь с рифом",t:"Каждый коралловый дракон мистически связан с одним живым коралловым рифом. Если дракон уходит от рифа дальше чем на 3 мили, его {link:1|тошнит 1} и он не может от этого оправиться; значение {link:2|тошноты} растёт на 1 каждые 6 часов, если он не преуспеет в спасброске Стойкости КС {check:1}. Через 24 часа дракон становится {link:3|истощён 1}; истощение растёт на 1 каждые 24 часа. Если рифу нанесён серьёзный урон, дракон сразу узнаёт, где именно, но не источник и не природу вреда. Если риф будет уничтожен полностью, дракон немедленно умирает."},biomineralize:{n:"Биоминерализация",tr:"Дракона критически поражает рукопашное оружие без досягаемости или безоружная атака с рубящим или колющим уроном",t:"Из раны дракона бьёт струя крови и мгновенно застывает зазубренной ветвью острого коралла. Ветвь пронзает вызвавшее реакцию существо, нанося {damage:1} колющего урона (простой спасбросок Рефлекса КС {check:1}). При критическом провале существо также получает {damage:2} стойкого урона кровотечением. При любом исходе коралл затем рассыпается в пыль."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Водяное дыхание каждый раз, когда совершает критическое попадание Ударом."}}},bandersnatch:{name:"Бандерснэтч",f:{"planar-acclimation":{n:"Планарная привычка",t:"Бандерснэтч считает план, на котором находится, своим родным планом."},"confusing-gaze":{n:"Сбивающий с толку взор",t:"20 футов. Когда существо заканчивает ход в ауре, оно должно преуспеть в спасброске Воли КС {check:1}, иначе на 1 раунд впадает в {link:1|замешательство}."},"quick-recovery":{n:"Быстрое восстановление",t:"Бандерснэтч оправляется с пугающей быстротой. В конце хода он уменьшает на 1 значение одного своего изнуряющего состояния (кроме «при смерти»). Если он {link:1|ослеплён}, {link:2|ослеплён светом}, {link:3|оглох}, {link:4|утомлён}, {link:5|бежит} или {link:6|окаменел}, он может вместо этого преуспеть в чистой проверке КС 16, чтобы закончить одно из этих состояний по выбору; к другим состояниям без значения быстрое восстановление не применяется."},"reactive-strike":{n:"Реагирующий удар",t:`только хвостом.
**Триггер** Существо в досягаемости монстра использует действие воздействия или передвижения, совершает дистанционную атаку или покидает клетку во время действия передвижения.
**Эффект** Монстр совершает рукопашный Удар по вызвавшему реакцию существу. Если это критическое попадание, а триггером было действие воздействия, монстр срывает это действие. Этот Удар не увеличивает штраф за множественную атаку монстра, и штраф к нему не применяется.`},"focus-gaze":{n:"Сосредоточенный взор",t:"Бандерснэтч впивается взглядом в существо, которое видит в пределах 20 футов. Цель должна сразу совершить спасбросок Воли против Сбивающего с толку взора бандерснэтча. После спасброска существо получает временный иммунитет к этому взору до начала следующего хода бандерснэтча."},"frumious-charge":{n:"Брандашмыгий натиск",t:"Бандерснэтч Перемещается, не замечая сложной местности, а в конце перемещения наносит два Удара когтями."},pain:{n:"Боль",t:"Иглы бандерснэтча наносят исключительно болезненные раны. Раненое существо должно преуспеть в спасброске Стойкости КС {check:1}, иначе боль делает его {link:1|истощённым 1} ({link:2|истощённым 2} при критическом провале). Каждый следующий причиняющий боль Удар бандерснэтча при проваленном спасброске увеличивает истощение на 1, но не выше {link:3|истощения 4}."},"relentless-tracker":{n:"Неотступный следопыт",t:"Бандерснэтч может Выслеживать, двигаясь на полной скорости."}}},banshee:{name:"Банши",f:{"hears-heartbeats":{n:"Слышит сердцебиение",t:"Банши слышит сердцебиение в пределах 60 футов как неточное чувство."},"sunlight-powerlessness":{n:"Бессилие на солнце",t:"На солнечном свету банши {link:1|неуклюжа 2} и {link:2|ошеломлена 2}."},"vengeful-spite":{n:"Мстительная злоба",tr:"Враг критически попадает по банши, или банши критически проваливает спасбросок против наносящего урон эффекта врага",t:"Банши набрасывается на мучителя, нанося {damage:1} ментального урона (простой спасбросок Воли КС {check:1}) и применяя эффекты пугающего касания по результату того же спасброска Воли."},"spectral-ripple":{n:"Призрачная рябь",t:"Когда банши Перемещается хотя бы на 10 футов, она скрыта до начала своего следующего хода."},"terrifying-touch":{n:"Пугающее касание",t:"Существо, получившее урон от касания банши и ещё не {link:1|напуганное}, должно совершить спасбросок Воли КС {check:1} (КС {check:2}, если атака была критическим попаданием). При провале оно {link:2|напугано 2}; при критическом провале существо также сжимается от страха и {link:3|ошеломлено 4}. Если существо защищено от страха заклинанием или магическим предметом, касание банши сначала пытается противодействовать защите с эффектом «Рассеять магию» 9-го ранга."},wail:{n:"Вопль",t:"Банши испускает леденящие душу вопли проклятых (КС {check:1}). Этот Вопль преодолевает «Тишину» и подобные эффекты 5-го ранга и ниже. Банши может вместо этого использовать Вопль как деятельность в три действия, чтобы преодолеть такие эффекты до 8-го ранга. Вопль банши звучит 1 раунд, и любое существо, попадающее в это время в область, должно совершить спасбросок против эффекта. Один и тот же Вопль действует на существо не больше раза. Банши не может снова Вопить 1d4 раунда."}}},"eldritch-emeritus":{name:"Колдун-эмерит",f:{counterspell:{n:"Контрзаклинание",tr:"Существо сотворяет заклинание, которое подготовлено у колдуна-эмерита",t:"Эмерит тратит подготовленное заклинание, чтобы противостоять сотворению того же заклинания существом. Эмерит теряет ячейку, как если бы сотворил это заклинание. Затем эмерит пытается противодействовать заклинанию-триггеру."},"third-contingent-sequencer":{n:"Третий условный секвенсор",tr:"Существо атакует колдуна-эмерита или использует заклинание или способность, которая на него подействует",t:"Мгновенно складывается шедевр сложного колдовства и сотворяет на колдуна-эмерита «Огненный щит», «Обман» и «Стойкость горы» — каждое как арканное заклинание 8-го ранга."},"didactic-arcanism":{n:"Наглядный урок",rq:"Колдун-эмерит видел, как в предыдущий раунд существо Сотворило заклинание 7-го ранга или ниже, которое сотворяется от одного до трёх действий и входит в арканный список",t:"Колдун-эмерит освоил это заклинание 30 лет назад и с радостью покажет, как это делает настоящий мастер. Эмерит Сотворяет то же заклинание, но усиленное до 8-го ранга. Наглядный урок требует столько же действий, сколько исходное заклинание."},"steady-spellcasting":{n:"Твёрдое сотворение",t:"Если реакция должна сорвать действие колдуна-эмерита по сотворению заклинания, он совершает чистую проверку КС 15. При успехе действие не срывается."}}},"ancient-despair-dragon":{name:"Древний дракон отчаяния",f:{fearsense:{n:"Чутьё страха",t:"Дракон чувствует всех существ с состоянием {link:1|напуган} на указанном расстоянии."},"frightful-presence":{n:"Устрашающее присутствие",t:`60 футов, КС {check:1}
Существо, впервые оказавшееся в области, должно совершить спасбросок Воли.
При любом результате спасброска существо получает временный иммунитет к Устрашающему присутствию этого монстра на 1 минуту.
**Критический успех** Присутствие на существо не действует.
**Успех** Существо {link:1|напугано 1}.
**Провал** Существо {link:2|напугано 2}.
**Критический провал** Существо {link:3|напугано 4}.`},"consume-fear":{n:"Поглотить страх",tr:"Существо в пределах 60 футов теряет состояние {link:1|напуган}",t:"Дракон пирует страхом, покидающим тело существа, и получает 7d8 временных ОЗ на 1 минуту."},"unbidden-thoughts":{n:"Непрошеные мысли",tr:"По дракону критически попадает атака оружием или безоружная атака",t:"Разум атакующего наполняют видения худших страхов, захлёстывая чувства, и он должен выбрать: либо атака становится обычным успехом, либо критическое попадание остаётся, но существо становится {link:1|напугано 2}."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Визжащее дыхание каждый раз, когда совершает критическое попадание Ударом."},"look-behind-you":{n:"Обернись",tr:"Дракон успешно Прячется от существа в пределах 90 футов",t:"Дракон телепортируется в пространство прямо за спиной существа. Дракон сразу становится обнаруженным, если на выбранном месте нет укрытия или иного способа остаться спрятанным."},"shrieking-breath":{n:"Визжащее дыхание",t:"Дракон издаёт какофонию из всех криков, которые он вырвал у перепуганных врагов, нанося {damage:1} урона звуком в конусе 50 футов (простой спасбросок Воли КС {check:1}). Существа, провалившие спасбросок Воли, первое действие своего следующего хода тратят только на крик. Дракон не может снова использовать Визжащее дыхание 1d4 раунда."},"tongue-decoy":{n:"Язык-приманка",t:`Дракон отчаяния надувает несколько пузырей на конце языка, придавая им общий облик существа. На это уходит 1 минута, в течение которой дракон {link:1|застигнут врасплох}. Если дракон прекращает или его прерывают, пузыри сдуваются, и приходится начинать заново. Закончив, дракон может держать пузыри надутыми сколько угодно, а Отменой мгновенно сдуть их и втянуть язык. Надутый язык принимает общий облик животного или гуманоида Маленького или Среднего размера. Облик напоминает силуэт существа, но при внимательном взгляде и успешной проверке Восприятия КС {check:1} можно понять, что это язык. Пока язык надут, дракон может говорить через приманку, но говорить ему трудно: он получает штраф обстоятельства –4 к проверкам, связанным с речью, например к проверкам Обмана, чтобы Лгать. Язык может вытягиваться на 90 футов от тела дракона, и дракон может полностью вытянуть его в ходе надувания. Действием, с трейтами концентрации, воздействия и движения, дракон может передвинуть надутую часть языка на 15 футов. Вытянутый надутый конец языка занимает место как существо соответствующего размера, а остальной язык движению не мешает и его не перекрывает. Нюх дракона действует через реснички на конце языка, но иначе дракон никак не узнаёт, что находится рядом с языком.
Атаковать язык — то же, что атаковать дракона, но язык всегда {link:2|застигнут врасплох}. Получив любой урон, язык сразу сдувается и остаётся вытянутым. Пока язык вытянут, дракон {link:3|застигнут врасплох}, но может втянуть язык двумя Взаимодействиями подряд. Если язык получил урон, дракон не может снова использовать язык-приманку 1 день.`},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."}}},"ancient-phase-dragon":{name:"Древний фазовый дракон",f:{"unerring-location":{n:"Непогрешимое место",t:"Дракон автоматически пытается противодействовать любому эффекту телепортации, нацеленному на него (ранг противодействия 9, модификатор противодействия +32). Вместо этого дракон может выбрать, чтобы эффект подействовал как обычно. На других существ, на которых нацелен тот же эффект, он действует как обычно."},shoo:{n:"Кыш!",tr:"Враг в пределах 25 футов наносит дракону урон",t:"Дракон телепортирует существо на расстояние до 35 футов. Точка назначения должна быть на земле и в пространстве без опасностей."},"blinking-barrage":{n:"Мерцающий шквал",t:"Дракон вкладывает всё своё мастерство телепортации в поразительную серию ударов. Он телепортируется на расстояние до 60 футов в пространство рядом с существом и наносит ему Удар когтем. Так он может сделать до четырёх раз, каждый раз телепортируясь к другому существу. Каждая атака учитывается в штрафе за множественную атаку, но штраф растёт только после всех атак. До конца своего следующего хода дракон не может совершать действия с трейтом телепортации."},"dislocating-breath":{n:"Смещающее дыхание",t:"Как у молодого фазового дракона, но конус 50 футов, 17d6 урона силой, КС {check:1}, и существа телепортируются на 50 футов."},"phase-jump":{n:"Фазовый прыжок",t:"Дракон телепортируется на расстояние до 90 футов. Если он в воздухе, он сохраняет движение и не падает в конце хода, даже если не тратил действие на Полёт."},"portal-strike":{n:"Удар сквозь портал",t:"Дракон на мгновение открывает маленький портал и наносит Удар когтем по существу в пределах 90 футов. Цель {link:1|застигнута врасплох} против этого Удара."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Каждый раз, совершая критическое попадание Ударом, дракон выбирает: восстановить Смещающее дыхание или вернуть потраченное заклинание телепортации."}}},"enchanting-ritualist":{name:"Чарующий ритуалист",f:{"aura-of-contentment":{n:"Аура довольства",t:"30 футов. Существо, входящее в ауру или начинающее в ней ход, должно преуспеть в спасброске Воли КС {check:1}, иначе теряет желание делать что-либо, кроме как отдыхать и расслабляться. Враждебные действия против существ под действием ауры заканчивают эффект. Если существо в ауре преуспевает в спасброске Воли или становится целью враждебного действия, оно получает временный иммунитет к ауре довольства на 24 часа. Ритуалист может исключить существ из-под действия ауры."},rituals:{n:"Ритуалы",t:"КС {check:1}; астральная проекция, фантастический фасад, укрепляющий отвар, гейс, связь сердец, искупление, призыв духа, планарный слуга, воскрешение, связующий круг, общение, коллективные воспоминания, планарное смещение, вечный покой"},"fool-s-feast":{n:"Пир дураков",t:"Принявшие щедрость ритуалиста дорого платят, если он решит обернуться против них. Ритуалист получает бонус обстоятельства +4 к броскам атаки по любому существу, которое добровольно участвовало в одном из его заклинаний или ритуалов за последние 12 часов или получило от них пользу. Существо, не помогавшее проводить ритуал, тоже подходит, если получило пользу иначе — например, выпило порцию укрепляющего отвара. Когда чарующий ритуалист наносит такому существу урон Ударом, на цель действует «Проклятое превращение» 9-го ранга (КС {check:1}). Если Удар был критическим попаданием, существо получает степень успеха на одну хуже выпавшей. Преуспев в спасброске против этого заклинания, существо получает временный иммунитет на 24 часа."}}},"magma-worm":{name:"Магмовый червь",f:{"fire-healing":{n:"Исцеление огнём",t:"Пока магмовый червь касается огня или массы магмы не меньше себя размером, он получает быстрое исцеление 20. Когда на магмового червя действует магический эффект огня из любого источника, кроме него самого, червь восстанавливает ОЗ, равные половине урона огнём, который нанёс бы эффект."},"fire-breath":{n:"Огненное дыхание",t:"Магмовый червь выдыхает поток пламени конусом 60 футов, нанося {damage:1} урона огнём всем существам в области (простой спасбросок Рефлекса КС {check:1}). Он не может снова использовать Огненное дыхание 1d4 раунда."},"magma-worm-venom":{n:"Яд магмового червя",t:"**Спасбросок** Стойкость КС {check:1}; **Наибольшая длительность** 6 раундов; **Стадия 1** {damage:1} урона ядом и {link:1|истощён 1} (1 раунд); **Стадия 2** {damage:2} урона ядом и {link:2|истощён 1} (1 раунд); **Стадия 3** {damage:3} урона ядом и {link:3|истощён 2} (1 раунд)"},"rock-tunneler":{n:"Прокладчик туннелей",t:"Как у пещерного червя."},"swallow-whole":{n:"Проглатывание",t:`Огромное, 3d10+10 дробящего плюс {damage:1} огнём, Разрыв 36
Монстр пытается проглотить существо указанного размера или меньше, которое держит {link:4|схваченным} или {link:5|обездвиженным} челюстями или пастью. Если проглоченное существо — наибольшего указанного размера, монстр больше не может использовать Проглатывание. Если существо меньше, монстр обычно может проглотить ещё; сколько — решает Мастер. Монстр совершает проверку Атлетики против КС Рефлекса {link:6|схваченного} существа. При успехе он проглатывает существо. Пасть или челюсти монстра больше не держат проглоченное существо, так что монстр снова может наносить ими Удары или Захватывать. Атаковать проглоченных существ монстр не может.
Проглоченное существо {link:1|схвачено}, {link:2|замедлено 1} и должно задержать дыхание, иначе начинает задыхаться. Оно получает указанный урон, когда его проглатывают, и в конце каждого своего хода, пока остаётся проглоченным. Если жертва Высвобождается из состояния «{link:7|схвачен}» от этой способности, она выходит через пасть монстра; при этом освобождаются и другие существа, {link:8|схваченные} пастью или челюстями. Проглоченное существо может атаковать монстра, но только безоружными атаками или оружием лёгкой массы или меньше. Против этих атак монстр {link:3|застигнут врасплох}. Если монстр получает от одной атаки или заклинания колющий или рубящий урон не меньше указанного значения Разрыва, проглоченное существо прорезает себе выход. Существо, освободившееся Высвобождением или прорезав выход, сразу может дышать и покидает пространство монстра.
Если монстр умирает, проглоченное существо могут освободить существа рядом с трупом, потратив вместе 3 действия на то, чтобы вскрыть монстра оружием или безоружной атакой с колющим или рубящим уроном.`},inexorable:{n:"Неумолимый",t:"Как у пещерного червя."},"slough-skin":{n:"Сбросить кожу",t:"Как у пещерного червя."},"fast-swallow":{n:"Быстрое проглатывание",tr:"Червь Захватывает существо",t:"Червь использует Проглатывание."},thrash:{n:"Метаться",t:"Как у пещерного червя."}}},"ancient-rune-dragon":{name:"Древний рунный дракон",f:{"canceling-rune":{n:"Отменяющая руна",tr:"Дракон становится целью заклинания, требующего спасброска",t:"Дракон пытается разрушить основные руны заклинания: он пытается противодействовать ему (ранг противодействия 10, модификатор противодействия +33). При успехе заклинание не действует на дракона; на остальных — как обычно. Дракон не может снова использовать Отменяющую руну 1d4 раунда."},"runic-breath":{n:"Рунное дыхание",t:"Дракон выпускает сотни рун, взрывающихся при ударе, нанося {damage:1} урона в конусе 50 футов (простой спасбросок Рефлекса КС {check:1}). Тип урона определяется Изменчивыми рунами. На существ, провалившихся спасбросок, также действует взрывная руна. Дракон не может снова использовать Рунное дыхание 1d4 раунда."},"trail-of-runes":{n:"Рунный след",t:"Рунный дракон Перемещается, оставляя руны всюду, куда ступает. Он выбирает, оставлять взрывные или опутывающие руны. В каждом пространстве, через которое проходит дракон, включая занятые существами, появляется руна. Руны срабатывают автоматически, когда существо, кроме рунного дракона, входит в пространство или заканчивает в нём ход. В остальном руны убираются или исчезают как обычно."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон совершает два Удара когтями и один Удар хвостом в любом порядке."},"magic-sense":{n:"Чутьё магии",t:"Рунный дракон знает обо всех действующих магических способностях и эффектах на указанном расстоянии. Когда дракон Ищет, он получает на этом расстоянии эффект «Обнаружения магии» 4-го ранга (вдобавок к обычному эффекту Поиска)."},"runic-scales":{n:"Рунная чешуя",t:"Чешуя рунного дракона служит рунными камнями. Сам дракон не может пользоваться эффектами и способностями рун на чешуе, но может переносить эти руны на подходящие предметы. Перенос руны на предмет или с предмета занимает 1 минуту, в течение которой дракон {link:1|застигнут врасплох}. Перенос происходит автоматически без проверки, но если дракон прекращает его или его прерывают, руна уничтожается. На чешуе рунного дракона может быть сколько угодно рун, но обычно их лишь несколько одновременно."},"retributive-rune":{n:"Руна возмездия",tr:"Существо в пределах 15 футов наносит рунному дракону урон",t:"Вспышкой рунной магии рунный дракон использует на вызвавшем реакцию существе способность Взрывная руна и сразу её взрывает, если она не взорвалась сама."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Рунное дыхание каждый раз, когда совершает критическое попадание Ударом."},"detonating-rune":{n:"Взрывная руна",t:"Удары и способности рунного дракона могут оставлять на целях взрывную руну. Если существо должно получить взрывную руну, уже имея её, вместо второй руны срабатывает имеющаяся: она наносит цели {damage:1} урона и расходуется. Тип урона взрывной руны совпадает с нынешней Изменчивой руной дракона. Существо может Взаимодействием убрать руну. Невзорвавшиеся взрывные руны исчезают через 1 минуту."},"entangling-rune":{n:"Опутывающая руна",t:"Рунный дракон создаёт большую руну-ловушку во вспышке 10 футов в пределах 60 футов. Существо, кроме дракона, входящее в эту область или заканчивающее в ней ход, активирует руну, и она его опутывает. Существо должно преуспеть в спасброске Рефлекса КС {check:1}, иначе становится {link:1|неподвижно} на 1 минуту или пока не Высвободится. Руна удерживает лишь одно существо одновременно. Руна исчезает, когда существо преуспевает против неё, успешно Высвобождается из неё или через 1 минуту. Соседнее с руной существо может Взаимодействием убрать её."},"shifting-runes":{n:"Изменчивые руны",t:"Рунный дракон выбирает урон кислотой, холодом, электричеством, огнём или звуком. Руны на драконе меняются, образуя на чешуе руны этой энергии. Дракон получает иммунитет к этому типу урона, а его взрывные руны и Рунное дыхание наносят урон этого типа. Любой, кто обучен Аркане, сразу узнаёт энергию вытравленной руны без проверки."}}},"hesperid-queen":{name:"Королева гесперид",f:{"tied-to-the-land":{n:"Связана с землёй",t:"Королева гесперид неразрывно связана с уединённой местностью — например, островом или архипелагом, отдалённым побережьем или укромной долиной. Пока королева здорова, природа там необычайно стойка: королева автоматически пытается противодействовать заклинаниям и ритуалам, вредящим природе (например, «Порче»), с модификатором противодействия +37 и рангом противодействия 10. Но если королева гесперид заболевает телом или духом, со временем искажается или заболевает и охраняемая ею земля. Тогда исцеление королевы быстро исцеляет и весь край."},"nymph-s-beauty":{n:"Красота нимфы",t:"30 футов. Существо, начинающее ход в ауре, должно преуспеть в спасброске Воли КС {check:1}, иначе застывает в благоговении перед неземной красотой королевы гесперид и {link:1|ошеломлено} на 1 раунд."},"change-shape":{n:"Изменение формы",t:"Королевы гесперид могут превращаться из исходного облика, похожего на обычную нимфу их вида, в любой облик гуманоида Маленького или Среднего размера и обратно; обычно они выбирают вариант своего облика, больше похожий на гуманоида."},"create-golden-apple":{n:"Сотворить золотое яблоко",t:"Находясь в связанном с ней месте, геспериду может оплести золотым светом предмет, который держит или которого касается, объёмом до 20 кубических футов и массой до 80. Предмет сжимается в волшебное яблоко из золотого света лёгкой массы. Золотое яблоко возвращает исходную форму после целого дня вдали от связанного места гесперид или когда геспериду Отменяет эффект."},"focus-beauty":{n:"Сосредоточить красоту",t:"Королева гесперид направляет свою красоту на цель в своей ауре. Существо должно совершить спасбросок Воли КС {check:1}. При провале цель, на которую ещё не действовала аура, охватывают яркие видения блаженства и красоты. В течение 1 часа существо покидает владения королевы гесперид так быстро и прямо, как может, после чего забывает, что когда-либо добиралось до её владений, как это сделало и всё, что там произошло."},inspiration:{n:"Вдохновение",t:"Королева гесперид может вдохновить одно разумное существо, подарив ему знак своей благосклонности — обычно прядь волос. Пока существо носит этот знак и остаётся у королевы гесперид в милости, оно получает бонус состояния +1 ко всем проверкам Ремесла, Выступления и спасброскам Воли. Если королева гесперид дарует Вдохновение барду и она — муза этого барда, бард получает дополнительную пользу в зависимости от темы музы: муза знаний — ещё бонус состояния +1 ко всем проверкам Знания; муза маэстро — бонус состояния к проверкам Выступления для эффектов композиций возрастает до +2; муза эрудита — бонус состояния +4 к проверкам навыков без обучения; для всех остальных муз бонус к спасброскам Воли против фей возрастает до +2."}}},"obcisidaemon-obliteration-daemon":{name:"Обцисидаймон (даймон уничтожения)",f:{"cloak-of-souls":{n:"Плащ душ",t:"Обцисидаймон всегда окутан плащом из пленённых душ. Плащ вмещает семь душ, хотя у более могучих обцисидаймонов на усмотрение Мастера плащи вмещают больше. Уничтожение даймона освобождает души, но не возвращает умерших к жизни. Существо, чья душа заключена в этом плаще, нельзя воскресить иначе как ритуалом «Воскрешение» 9-го ранга или столь же могучей магией."},"scorched-earth":{n:"Выжженная земля",t:"60 футов. Любое существо, умершее в ауре и не втянутое в плащ душ обцисидаймона Наследованием души, должно совершить спасбросок Стойкости КС {check:1}. При провале тело существа (но не снаряжение) сразу обращается в тонкий слой пепла."},"consume-soul":{n:"Поглотить душу",t:"Обцисидаймон поглощает душу из своего плаща и получает один из следующих эффектов. Поглощённую так душу нельзя воскресить иначе как ритуалом «Желание» или столь же могучим эффектом."},"empower-spell":{n:"Усилить заклинание",t:"Обцисидаймон получает бонус состояния +2 к КС заклинаний и модификаторам атаки заклинаниями до конца своего следующего хода."},"empower-weapon":{n:"Усилить оружие",t:"До конца следующего хода обцисидаймона его оружие получает эффекты руны большего пламени, большего мороза, большего разряда или ранящей руны."},healing:{n:"Исцеление",t:"Даймон восстанавливает 8d8+64 ОЗ."},"inherit-soul":{n:"Наследовать душу",tr:"Обцисидаймон убивает существо",t:"Обцисидаймон пытается втянуть душу существа в свой плащ душ. Существо должно совершить спасбросок Стойкости КС {check:1}. При провале его душа поглощается и добавляется в плащ душ. Если плащ обцисидаймона больше не вмещает душ, даймон может свободным действием выпустить одну из них; иначе душа не поглощается."}}},"tempest-incarnate":{name:"Воплощённая буря",f:{"wind-rider":{n:"Наездник ветра",t:"Воплощённая буря не получает штрафов и не замечает сложной местности от сильного ветра. В полёте ей не нужно Летать каждый раунд, чтобы не упасть."},"hurricane-cloak":{n:"Плащ урагана",t:"10 футов. Существо, входящее в область, должно преуспеть в проверке Атлетики КС {check:1} (на земле) или Акробатики, чтобы Маневрировать в полёте (в полёте), иначе заканчивает перемещение. При критическом провале существо также отбрасывается на 5 футов и падает {link:1|ничком}. Дистанционные атаки снарядами и метательным оружием, проходящие через область, должны преуспеть в чистой проверке КС 5, иначе промахиваются. На огромные снаряды, например брошенные валуны, это не действует. Воплощённая буря может включить или выключить эту способность одним действием с трейтом концентрации."},"earthbound-vulnerability":{n:"Уязвимость к приземлению",t:"Когда по воплощённой буре попадает эффект, не дающий ей летать (например, «Приземление» или Сбивающий удар), или она проваливает против него спасбросок, она получает {damage:1} ментального урона в дополнение к обычным эффектам."},"intimidating-storm":{n:"Устрашающая буря",t:"Существо, проваливающее спасбросок против «Катаклизма» или «Гневной бури», сотворённых воплощённой бурей, становится {link:1|напугано 2} ({link:2|напугано 3} при критическом провале). Одно сотворение «Гневной бури» делает существо {link:3|напуганным} лишь один раз."},swiftness:{n:"Стремительность",t:"Перемещение воплощённой бури не вызывает реакций."}}},"ancient-requiem-dragon":{name:"Древний дракон-реквием",f:{"withhold-death":{n:"Удержать смерть",tr:"По дракону критически попадает атака",t:"Дракон противится ослаблению своей души и предотвращает часть урона. Он получает сопротивление 20 ко всему урону от этой атаки."},"dooming-breath":{n:"Обрекающее дыхание",t:"Из пасти дракона вырывается энергия души, нанося {damage:1} урона духом в линии 120 футов (простой спасбросок Рефлекса КС {check:1}). Нежить, провалившая спасбросок, также должна преуспеть в спасброске Воли КС {check:2}, иначе станет {link:1|обречена 1}. Если цель уже обречена, значение увеличивается на 1 (но не выше {link:2|обречённости 4}). Дракон не может снова использовать Обрекающее дыхание 1d4 раунда."},"redirect-river":{n:"Повернуть реку",t:"Дракон-реквием отводит малую часть посмертия, используя своё тело как духовную связь. Река разливается вокруг него, на 1 раунд заполняя 15-футовую эманацию, и становится сложной местностью для всех остальных существ. Кроме того, существа, начинающие ход в эманации или впервые за раунд входящие в неё, должны преуспеть в простом спасброске Стойкости КС {check:1}, иначе становятся {link:1|истощены 1} и {link:2|обречены 1}. Если цель уже истощена или обречена, значение увеличивается на 1 (но не выше 4). Дракон может Поддерживать эффект."},"soul-shield":{n:"Щит души",t:"Дракон-реквием своей жизненной сущностью создаёт щит духовной энергии вокруг существа в пределах 60 футов. Щит связывает дракона и существо, как «Разделить жизнь», но не заканчивается из-за расстояния и держится 1 час. Кроме того, существо получает сопротивление 10 к физическому урону и урону духом, которое применяется к половине получаемого им урона. Дракон может Отменить эффект."},"soul-journey":{n:"Путешествие души",t:"Дракон тратит 1 час на путь по планарным протокам в посмертие и попадает в любую его точку. Это действует как «Межпланарная телепортация», но дракон может прибыть точно куда захочет на любом основном плане."},"status-sight":{n:"Зрение состояния",t:"Дракон-реквием автоматически знает ОЗ всех существ, которых видит."},"soul-anchor":{n:"Якорь души",tr:"ОЗ существа в пределах 60 футов должны опуститься до 0",t:"Дракон приковывает душу существа к телу. У существа остаётся 1 ОЗ, оно становится {link:1|обречено 2} и на 1 минуту получает быстрое исцеление, равное уровню дракона. Затем существо получает временный иммунитет к Якорю души на 24 часа."},"draconic-frenzy":{n:"Драконье неистовство",t:"Дракон наносит два Удара когтями и один Удар хвостом в любом порядке."},"draconic-momentum":{n:"Драконий напор",t:"Дракон восстанавливает Обрекающее дыхание каждый раз, когда совершает критическое попадание Ударом."}}},"aeon-pleroma":{name:"Плерома",f:{envisioning:{n:"Видения",t:"100 футов. Плерома может мысленно общаться с любыми существами в ауре безмолвными психическими образами. Общий язык не нужен, хотя для не-эонов смысл послания эона бывает смутным и часто загадочным. Эон может так безупречно общаться с любым другим эоном на том же плане."},"reality-twist":{n:"Изгиб реальности",tr:"Плерома критически проваливает спасбросок",t:"Критический провал становится обычным провалом."},"generate-sphere":{n:"Породить сферу",t:"Плерома проявляет сферу энергии диаметром 2 фута — либо белую сферу творения над левой рукой, либо чёрную сферу забвения над правой. У этого действия трейт жизненной силы для сферы творения или трейт пустоты для сферы забвения. Сфера исчезает через 1 минуту, когда удаляется от плеромы дальше чем на 300 футов или когда плерома снова Порождает сферу этого вида. Сфера забвения, исчезая, просто пропадает, а сфера творения взрывается ослепительным светом: каждое существо в 30-футовой эманации должно преуспеть в спасброске Стойкости КС {check:1}, иначе навсегда {link:1|ослепнет}. Это эффект света."},"propel-sphere":{n:"Направить сферу",rq:"У плеромы есть действующая сфера творения или сфера забвения",t:`Плерома направляет одну из сфер на 10 футов в любом направлении, не замечая сложной и очень сложной местности. Сфера творения создаёт на пути новое вещество, которое плерома может проявить как обычную местность, сложную или очень сложную местность или куб твёрдого вещества (например, глины, дерева или камня). Сфера забвения уничтожает бесхозные предметы, которых касается, но крупные предметы разрушаются по одному 10-футовому кубу за раунд касания. Сфера может войти в пространство существа; тогда существо получает {damage:1} урона (спасбросок Стойкости КС {check:1}). Это эффект недееспособности.
**Успех** Существо не получает урона и выталкивается из сферы в ближайшее свободное пространство по выбору Мастера.
**Провал** Существо получает полный урон: жизненной силой от сферы творения или пустотой от сферы забвения, но он действует на существо любого вида, несмотря на обычные иммунитеты. Затем существо выталкивается из сферы, как при успехе. Существо, ОЗ которого опускаются до 0, не выталкивается, а погибает — сливается с новым веществом сферы творения или полностью уничтожается сферой забвения; вернуть его можно только ритуалом «Желание» или столь же могучим эффектом. Это эффект смерти.
**Критический провал** Как при провале, но существо получает двойной урон.`}}},"vrolikai-death-demon":{name:"Вроликай",f:{"death-stealing-gaze":{n:"Крадущий смерть взор",t:"30 футов. Когда существо — не демон заканчивает ход в ауре, оно должно совершить спасбросок Стойкости КС {check:1}. При провале оно становится {link:1|обречено 1}."},"black-flame-knives":{n:"Ножи чёрного пламени",t:"В каждой из четырёх рук вроликая появляется клинок в форме кинжала, словно из застывшего чёрного пламени. Это оружие действует как +2 большие разящие кинжалы, наносящие {damage:1} дополнительного урона пустотой. Через 1 минуту после того, как вроликай перестаёт их держать, они растворяются в небытии."},"consume-death":{n:"Поглотить смерть",t:`Вроликай направляет крадущий смерть взор на одну цель, которую видит в пределах 30 футов. Цель должна сразу совершить спасбросок Стойкости против крадущего смерть взора.
**Успех** Существо не затронуто.
**Провал** На существо действует крадущий смерть взор, и оно становится {link:1|истощено 1}. Если существо уже было {link:2|истощено} крадущим смерть взором до спасброска, проваленный спасбросок увеличивает истощение на 1, но не выше {link:3|истощения 4}. Вроликай получает 10 временных ОЗ, а истощённое существо получает временный иммунитет до начала следующего хода вроликая.
**Критический провал** Как при провале, но истощение увеличивается на 2.`},"focused-flames":{n:"Собранное пламя",t:`Вроликай атакует одну цель всеми ножами чёрного пламени. Демон наносит Удар ножом чёрного пламени со следующими дополнительными эффектами. Для штрафа за множественную атаку это считается столькими атаками, сколько ножей использовал вроликай.
**Критический успех** Цель получает дополнительно {damage:1} урона пустотой за каждый нож сверх первого (обычно {damage:2} дополнительного урона) и {damage:3} стойкого урона пустотой.
**Успех** Цель получает дополнительно {damage:4} урона пустотой за каждый нож сверх первого.
**Провал** Вроликай наносит урон, который его Удар ножом чёрного пламени обычно наносит при попадании.`},mindwarping:{n:"Искажение разума",t:`Жало вроликая искажает разум. Поражённое существо должно совершить спасбросок Воли КС {check:1}.
**Критический успех** Существо не затронуто.
**Успех** Существо на 1 минуту становится {link:1|одурманено 1}.
**Провал** Существо становится {link:2|одурманено 1}. Если оно уже {link:3|одурманено}, значение {link:4|одурманивания} вместо этого увеличивается на 1 (но не выше {link:5|одурманивания 4}).
**Критический провал** Как при провале, и существо на 1 минуту впадает в {link:6|замешательство}.`},rituals:{n:"Ритуалы",t:"КС {check:1}; демонический договор"}}},"elysian-titan":{name:"Элизийский титан",f:{"impossible-stature":{n:"Невозможный рост",t:"100 футов. Титаны искажают восприятие и расстояние вокруг себя, чтобы казаться ещё больше и внушительнее. Существо, входящее в эманацию или начинающее в ней ход, должно преуспеть в спасброске Воли КС {check:1}, иначе 1 раунд его движение к титану считается движением по сложной местности (по очень сложной при критическом провале)."},"titanic-grasp":{n:"Титаническая хватка",t:"Титан наносит Удар кулаком по существу, на которое действует его невозможный рост, даже если оно вне обычной досягаемости титана. При попадании титан автоматически Захватывает существо и, если оно вне досягаемости, подтягивает его к себе."},"wide-cleave":{n:"Широкий удар",t:"Титан наносит Удар рукопашным оружием по каждому врагу в своей досягаемости. Для штрафа за множественную атаку титана это считается тремя атаками, но штраф растёт только после всех атак."}}},ravener:{name:"Опустошитель",f:{"smoke-vision":{n:"Зрение сквозь дым",t:"Дым не мешает пепельному опустошителю видеть: он не получает состояние «скрыт» из-за дыма."},"cowering-fear":{n:"Сковывающий страх",t:"90 футов, КС {check:1}. Устрашающее присутствие опустошителя заставляет существ сжиматься от страха. Пока существо из-за устрашающего присутствия опустошителя хотя бы {link:1|напугано 2}, оно также {link:2|неподвижно} от страха."},"soul-ward":{n:"Защита души",t:"Неосязаемое поле некромантической энергии защищает опустошителя от полного уничтожения. У защиты души максимум 200 ОЗ. Когда ОЗ опустошителя должны опуститься ниже 1, весь урон сверх того, что опустил бы его до 1 ОЗ, наносится защите души. Если этот урон опускает ОЗ защиты души ниже 0, опустошитель уничтожается. ОЗ защиты души восстанавливаются только особыми способностями опустошителя, такими как Поглотить душу, Дыхание пустоты или Свирепые критические удары. Опустошитель, больше недели не питавшийся умирающим существом с помощью Поглотить душу, голодает, и его защита души теряет 1d4 ОЗ в день, пока он не насытится. Если защита души теряет все ОЗ, а у опустошителя ещё больше 1 ОЗ, он становится оболочкой опустошителя."},"reactive-strike":{n:"Реагирующий удар",t:`Только челюстями
**Триггер** Существо в досягаемости монстра использует действие воздействия или передвижения, совершает дистанционную атаку или покидает клетку во время действия передвижения.
**Эффект** Монстр совершает рукопашный Удар по вызвавшему реакцию существу. Если это критическое попадание, а триггером было действие воздействия, монстр срывает это действие. Этот Удар не увеличивает штраф за множественную атаку монстра, и штраф к нему не применяется.`},discorporate:{n:"Развоплотиться",tr:"Опустошитель получает лишний урон по защите души, но у неё остаётся хотя бы 51 ОЗ",t:"Опустошитель глубоко погружается в защиту души, обращая тело в энергию души, чтобы сбежать. Защита души получает {damage:1} урона, а физическое тело исчезает и через 1d4 часа появляется в случайном месте в пределах 1 мили от того, где он Развоплотился."},"all-becomes-flame":{n:"Всё станет пламенем",t:`Опустошитель проклинает существо в пределах 60 футов, заменяя его магию первородным пламенем. Существо должно совершить спасбросок Воли КС {check:1}. При любом результате цель получает временный иммунитет на 1 день.
**Критический успех** Существо не затронуто.
**Успех** Существо проклято на 1 раунд. Пока оно проклято, все сотворяемые им заклинания получают трейт огня, а их урон становится уроном огнём, каким бы ни был исходный тип или типы урона. Так же меняются магические предметы, которые держит или использует проклятая цель — например, урон холодом от руны мороза становится уроном огнём. Проклятое существо может действием с трейтом концентрации попытаться временно подавить проклятие: если оно преуспеет в спасброске Воли КС {check:2}, проклятие подавлено до конца его хода.
**Провал** Как при успехе, но проклятие длится 1 час.
**Критический провал** Как при успехе, но проклятие длится 1 день, а КС, чтобы подавить его, повышается до {check:3}.`},"consume-soul":{n:"Поглотить душу",t:"КС {check:1}"},"stoke-the-flames":{n:"Раздуть пламя",t:"Опустошитель усиливает огонь вокруг. Каждый враг в пределах 60 футов, получающий стойкий урон огнём, получает {damage:1} урона огнём."},"void-breath":{n:"Дыхание пустоты",t:"Опустошитель выдыхает поток некротического пламени, нанося {damage:1} урона огнём плюс {damage:2} стойкого урона пустотой (простой спасбросок Рефлекса КС {check:1}). Существо, провалившее спасбросок, также становится {link:1|истощено 1} ({link:2|истощено 2} при критическом провале). Если существо истощено Дыханием пустоты опустошителя, защита души опустошителя получает 5 ОЗ. Опустошитель не может снова использовать Дыхание пустоты 1d4 раунда."},"vicious-criticals":{n:"Свирепые критические удары",t:"Опустошитель считает бросок атаки критическим попаданием при выпадении 19 или 20, если атака успешна. Кроме того, каждый раз, когда опустошитель критически попадает одним из Ударов, цель должна преуспеть в спасброске Стойкости, иначе получает состояние {link:1|истощён 1}. Если цель уже истощена, её истощение вместо этого увеличивается на 1, но не выше {link:2|истощения 4}. Каждый раз, когда опустошитель так истощает существо, его защита души получает 5 ОЗ."}}},"thanatotic-titan":{name:"Танатотический титан",f:{"impossible-stature":{n:"Невозможный рост",t:"100 футов. Титаны искажают восприятие и расстояние вокруг себя, чтобы казаться ещё больше и внушительнее. Существо, входящее в эманацию или начинающее в ней ход, должно преуспеть в спасброске Воли КС {check:1}, иначе 1 раунд его движение к титану считается движением по сложной местности (по очень сложной при критическом провале)."},"reactive-strike":{n:"Реагирующий удар",t:"Титан может использовать Реагирующий удар и когда существо в его досягаемости использует действие концентрации, вдобавок к обычному триггеру. Он срывает действия при любом попадании, а не только при критическом, — в том числе действия концентрации."},"divine-rituals":{n:"Сакральные ритуалы",t:"КС {check:1}; планарный слуга, воскрешение"},godslayer:{n:"Богоубийца",tr:"Титан наносит урон существу, способному использовать сакральные заклинания или способности",t:`Существо должно совершить спасбросок Воли КС {check:1}.
**Критический успех** Существо не затронуто.
**Успех** Существо не может использовать сакральные заклинания и способности 1 раунд и {link:1|напугано 2}. Отменить этот эффект может только могучая несакральная магия, например «Проявление».
**Провал** Как при успехе, но длительность 1 минута.
**Критический провал** Как при успехе, но длительность не ограничена.`},"titanic-charge":{n:"Титанический натиск",t:"Титан дважды Перемещается и наносит рукопашный Удар. При попадании титан может свободным действием сотворить «Землетрясение» с центром на цели."},"void-explosion":{n:"Взрыв пустоты",t:"Если Удар титана сгустком пустоты не критический провал, сгусток взрывается, нанося {damage:1} урона пустотой всем существам во вспышке 20 футов (простой спасбросок Рефлекса КС {check:1})."},"wide-cleave":{n:"Широкий удар",t:"Титан наносит Удар рукопашным оружием по каждому врагу в своей досягаемости. Для штрафа за множественную атаку титана это считается тремя атаками, но штраф растёт только после всех атак."},trample:{n:"Растоптать",t:`Огромные или меньше, нога, КС {check:1}
Монстр Перемещается на расстояние до удвоенной скорости и может проходить через клетки существ указанного размера, растаптывая каждое существо, в чью клетку входит. За одно использование монстр может растоптать одно и то же существо только один раз. Монстр наносит урон указанного Удара, но растоптанные существа могут совершить простой спасбросок Рефлекса против указанного КС (без урона при критическом успехе, половина урона при успехе, двойной урон при критическом провале).`}}},"green-man":{name:"Зелёный человек",f:{"green-tongue":{n:"Зелёный язык",t:"Зелёный человек может общаться с растениями, как заклинанием «Речь растений», и использовать Дипломатию, чтобы Производить впечатление на растения и Просить их о чём-то."},plantsense:{n:"Чутьё растений",t:"Зелёный человек чувствует жизненную силу через растения. Он воспринимает жизненную сущность живого существа или нежити в пределах 60 футов от себя, но может этим точным чувством воспринимать и любое живое существо или нежить в пределах 60 футов от любого растительного вещества в пределах 120 футов от себя. Так он видит живое сквозь сплошное растительное вещество, а также сквозь другие преграды, если по ту сторону есть растения."},"green-caress":{n:"Зелёная ласка",t:`60 футов. Живые существа в области, кроме растений, медленно превращаются в растения — не существа. Зелёный человек может исключить существ из этого эффекта, но должен знать о существе и его местонахождении. Существо — не растение в области должно совершить спасбросок Стойкости КС {check:1} непосредственно перед началом своего хода.
**Критический успех** Существо не затронуто, а если оно {link:1|замедлено} зелёной лаской, значение {link:2|замедления} уменьшается на 2.
**Успех** Существо не затронуто, а если оно {link:3|замедлено} зелёной лаской, значение {link:4|замедления} уменьшается на 1.
**Провал** Существо становится {link:5|замедлено 1}, а если уже было {link:6|замедлено} зелёной лаской, значение {link:7|замедления} увеличивается на 1: тело всё больше превращается в растение. Если существо оказывается {link:8|замедлено} так, что у него не остаётся действий на ход, оно становится неодушевлённым растением — это можно обратить только «Проявлением» или столь же могучей магией.
**Критический провал** Как при провале, но существо становится {link:9|замедлено 2} (или значение состояния увеличивается на 2).`},"root-in-place":{n:"Укоренить",tr:"Существо в досягаемости зелёного человека использует действие передвижения или покидает клетку во время действия передвижения",t:"Зелёный человек хлещет, чтобы удержать врага на месте. Он наносит Удар лозой по этому существу. При попадании зелёный человек срывает действие. Если существо Летало, когда его действие сорвалось, оно падает."},rituals:{n:"Ритуалы",t:"КС {check:1}; пробудить животное, общение, управление погодой, рост растений, зов природы; зелёные ритуалы"},embed:{n:"Врасти",t:"Шипы зелёного человека врастают в любое существо, которому наносят урон, и пускают корни в землю. У цели, получившей урон от шипа, Скорости уменьшаются вдвое, и она не может делать Шаг, Летать или иначе отрываться от земли, пока шип не извлекут. Чтобы извлечь шип, нужно 3 Взаимодействия, не обязательно подряд. Если существо, совершающее последнее из них, не преуспевает в проверке Медицины КС {check:1} в рамках этого действия, цель получает {damage:1} колющего урона при извлечении шипа."},"focus-vines":{n:"Собрать лозы",t:"Зелёный человек направляет все лозы против одного досаждающего врага и наносит один Удар лозой. При успехе цель получает {damage:1} дополнительного дробящего урона и трижды подвергается Поглощению магии. Даже при провале цель получает обычные эффекты попадания Удара лозой, но при критическом провале лозы полностью промахиваются."},"green-grab":{n:"Зелёная хватка",t:"Зелёный человек может использовать Улучшенный захват против существа любого размера."},"green-rituals":{n:"Зелёные ритуалы",t:"Зелёный человек может проводить все свои ритуалы без помощников, опираясь на собственную природную связь с жизненной сущностью духов природы. Его ритуалы «Пробудить животное» и «Зов природы» действуют на растения, а не на обычный круг целей. Большинство зелёных людей знают и ритуал создания разных леших, а возможно, и магию создания арборийцев или ещё более могучих растительных существ."},"vine-forest":{n:"Лес лоз",t:"Зелёный человек хлещет всеми шестью лозами по множеству противников. Он наносит до шести Ударов лозой, каждый по другой цели; для штрафа за множественную атаку это одна атака, и штраф растёт только после всех атак."},"absorb-magic":{n:"Поглотить магию",t:"Лозы зелёного человека вытягивают магию и превращают её в его жизненную сущность. При успешном Ударе лозой зелёный человек пытается противодействовать одному действующему на цель заклинанию (обычно тому, что ему досаждает, или случайному, если он не знает конкретных эффектов) с рангом противодействия 10 и модификатором +38. Если эффект подавлен, зелёный человек получает 30 временных ОЗ на 10 минут."}}},"hekatonkheires-titan":{name:"Гекатонхейр",f:{"reactive-strike":{n:"Реагирующий удар",t:"В свой ход гекатонхейр получает 99 лишних реакций, которые может использовать только на Реагирующие удары."},"demolish-veil":{n:"Сокрушить завесу",tr:"Титан сотворяет «Межпланарную телепортацию»",fq:"раз в месяц",t:"Титан прибывает в буре из разбитых планарных барьеров. Это действует как «Гневная буря» 10-го ранга."},"hundred-dimension-grasp":{n:"Хватка ста измерений",t:"Титан тянется между реальностями, подтаскивая врагов. Он совершает проверку Атлетики и сравнивает результат с КС Стойкости всех врагов в пределах 120 футов. При успехе враг телепортируется в любую клетку по выбору титана в пределах 120 футов; при критическом успехе он также {link:1|парализован} на 1 раунд. Любого врага, оказавшегося в пределах 30 футов, титан может Захватить свободным действием."},"hundred-handed-whirlwind":{n:"Сторукий вихрь",t:"Титан обрушивает на противников удары, обычные и межпланарные. Он наносит один Удар пустым оружием по каждому врагу в досягаемости. Даже при проваленной атаке (но не критическом провале) титан наносит цели {damage:1} урона силой. Для штрафа за множественную атаку титана это считается тремя атаками, но штраф растёт только после всех атак."},"send-beyond":{n:"Отправить за грань",rq:"Титан держит существо {link:1|схваченным} или {link:2|обездвиженным}",t:"Титан вталкивает существо в кошмарное царство, полное лишённых света рук и глаз. Это действует как «Затруднение» (КС {check:1}). Титан не может использовать Отправить за грань 1d4 раунда."},"shape-emptiness":{n:"Вылепить пустоту",t:"Титан лепит оружие из межзвёздной тьмы. Это пустое оружие — оружие +3 высшее разящее любой формы. Титана нельзя обезоружить, лишив этого оружия, и оно наносит {damage:1} дополнительного урона силой. Если пустое оружие Отпустить, оно исчезает."},"impossible-stature":{n:"Невозможный рост",t:"100 футов. Титаны искажают восприятие и расстояние вокруг себя, чтобы казаться ещё больше и внушительнее. Существо, входящее в эманацию или начинающее в ней ход, должно преуспеть в спасброске Воли КС {check:1}, иначе 1 раунд его движение к титану считается движением по сложной местности (по очень сложной при критическом провале)."}}}},Pe={fist:"кулак",shortsword:"короткий меч",jaws:"челюсти",sap:"дубинка",crossbow:"арбалет",dagger:"кинжал",tusk:"клык",tail:"хвост","light hammer":"лёгкий молот",claw:"коготь","bastard sword":"полуторный меч",javelin:"дротик",sling:"праща",beak:"клюв",hatchet:"топорик",dogslicer:"собакорез","big boom gun":"большая бабахалка",whip:"кнут",bola:"бола",shortbow:"короткий лук",shock:"разряд","wraith touch":"касание рэйфа",greataxe:"секира",rock:"камень",horsechopper:"конеруб",warhammer:"боевой молот","dragon jaws":"драконьи челюсти","lion jaws":"львиные челюсти","goat horns":"козлиные рога",club:"дубина",fangs:"клыки","bo staff":"посох бо","composite longbow":"составной длинный лук","mountain sword":"горный меч",foot:"нога",bone:"кость",horn:"рог",wing:"крыло","light mace":"лёгкая булава","adamantine claw":"адамантиновый коготь","adamantine jaws":"адамантиновые челюсти","alchemical grenade":"алхимическая граната","earthen fist":"земляной кулак","light wisp":"огонёк света","arcane beam":"арканный луч",arquebus:"аркебуза","battle axe":"боевой топор","black flame knife":"нож чёрного пламени",body:"тело",bristles:"щетина",claws:"когти","composite shortbow":"составной короткий лук",corpse:"труп","cutting gale":"режущий шквал","empty weapon":"пустое оружие","enchanting wisps":"чарующие огоньки",falchion:"фальшион",firebolt:"огненная стрела","flaming coal":"пылающий уголь",forehead:"лоб",gauntlet:"латная перчатка","ghost claw":"призрачный коготь","ghostly hand":"призрачная рука",glaive:"глефа",greatclub:"палица",greatpick:"большая кирка",halberd:"алебарда",hand:"рука","hand crossbow":"ручной арбалет","heavy crossbow":"тяжёлый арбалет","hunk of meat":"кусок мяса","ice shard":"ледяной осколок","ice staff":"ледяной посох","integrated weapon":"встроенное оружие",longsword:"длинный меч",mace:"булава",machete:"мачете",mandibles:"жвалы",morningstar:"моргенштерн","piercing flash":"пронзающая вспышка","piggy clod":"свиной ком",pincer:"клешня","plated fist":"латный кулак",pseudopod:"ложноножка",quill:"игла",rapier:"рапира",regurgitate:"отрыгивание",scimitar:"скимитар",scythe:"коса",sickle:"серп","slime ball":"комок слизи","sludge tendril":"щупальце нечистот",spear:"копьё","spirit pitch":"бросок духа",spitfire:"огненный плевок",staff:"посох",starknife:"звёздный нож",stinger:"жало","stone fist":"каменный кулак","sunset ray":"закатный луч","sunset ribbon":"закатная лента",tendril:"щупальце",thorn:"шип",tongue:"язык",torch:"факел","touch of creation":"касание творения","touch of destruction":"касание разрушения",trident:"трезубец","upper jaw":"верхняя челюсть",vine:"лоза","void chunk":"сгусток пустоты","war flail":"боевой цеп"},xe={"+1 breastplate":"+1 кираса","+1 full plate":"+1 латы","+1 greataxe":"+1 секира","+1 horsechopper":"+1 конеруб","+1 shortsword":"+1 короткий меч","+1 striking bo staff":"+1 разящий посох бо","+1 striking composite longbow (20 arrows)":"+1 разящий составной длинный лук (20 стрел)",backpack:"рюкзак","bastard sword":"полуторный меч","battered crown (or other symbol of authority)":"помятая корона (или другой символ власти)","big boom gun (10 rounds)":"большая бабахалка (10 зарядов)",bola:"бола","bundle of fireworks":"связка фейерверков",club:"дубина","crossbow (10 bolts)":"арбалет (10 болтов)","crossbow (20 bolts)":"арбалет (20 болтов)","cultist garb (functions as leather armor)":"облачение культиста (как кожаный доспех)",dagger:"кинжал",dogslicer:"собакорез","formula book (containing formulas for three 1st- or 2nd-level snares)":"книга формул (формулы трёх силков 1-го или 2-го уровня)","graveknight’s shield (hardness 8, hp 64, bt 32)":"щит рыцаря могилы (Твёрдость 8, ОЗ 64, ПП 32)","hampering snare":"сдерживающий силок",hatchet:"топорик","hide armor":"шкурный доспех","hooded robe":"мантия с капюшоном",javelin:"дротик","leather armor":"кожаный доспех","lesser healing potion":"малое зелье лечения","light hammer":"лёгкий молот","light mace":"лёгкая булава","moderate glue bomb":"средняя клеевая бомба",net:"сеть","occult text":"оккультный текст",sap:"дубинка","scale mail":"чешуйчатый доспех","shortbow (20 arrows)":"короткий лук (20 стрел)",shortsword:"короткий меч","signal whistle":"сигнальный свисток","sling (10 bullets)":"праща (10 пуль)","spellbook (contains all prepared spells plus earthbind, revealing light, sleep, tailwind)":"книга заклинаний (все подготовленные заклинания, а также земные оковы, разоблачающий свет, сон, попутный ветер)","studded leather":"проклёпанная кожа",warhammer:"боевой молот",whip:"кнут","+1 bastard sword":"+1 полуторный меч","+1 leather armor":"+1 кожаный доспех","+1 longsword":"+1 длинный меч","+1 rapier":"+1 рапира","+1 resilient breastplate":"+1 стойкая кираса","+1 resilient explorer’s clothing":"+1 стойкая одежда путешественника","+1 resilient full plate":"+1 стойкие латы","+1 resilient leather armor":"+1 стойкий кожаный доспех","+1 resilient studded leather":"+1 стойкая клёпаная кожа","+1 staff":"+1 посох","+1 striking composite shortbow (20 arrows)":"+1 разящий составной короткий лук (20 стрел)","+1 striking greataxe":"+1 разящая секира","+1 striking hand crossbow (10 bolts)":"+1 разящий ручной арбалет (10 болтов)","+1 striking hand crossbow (20 bolts)":"+1 разящий ручной арбалет (20 болтов)","+1 striking mace":"+1 разящая булава","+1 striking rapier":"+1 разящая рапира","+1 striking returning spear":"+1 разящее возвращающееся копьё","+1 striking returning trident":"+1 разящий возвращающийся трезубец","+1 striking scimitar":"+1 разящий скимитар","+1 striking scythe":"+1 разящая коса","+1 striking war flail":"+1 разящий боевой цеп","+1 striking wounding sickle":"+1 разящий ранящий серп","+2 greater resilient breastplate":"+2 большая стойкая кираса","+2 greater resilient explorer’s clothing":"+2 большая стойкая одежда путешественника","+2 greater resilient full plate":"+2 большие стойкие латы","+2 greater striking club":"+2 большая разящая дубина","+2 greater striking halberd":"+2 большая разящая алебарда","+2 greater striking handwraps of mighty blows":"+2 большие разящие обмотки могучих ударов","+2 greater striking major staff of fire":"+2 большой разящий высший посох огня","+2 resilient full plate":"+2 стойкие латы","+2 striking light mace":"+2 разящая лёгкая булава","+2 striking scimitar":"+2 разящий скимитар","+2 striking starknife":"+2 разящий звёздный нож","+3 greater striking greatpick":"+3 большая разящая большая кирка","+3 greater striking halberd":"+3 большая разящая алебарда","3 common runes of 14th level or lower etched upon their scales":"3 обычные руны 14-го уровня или ниже, вытравленные на чешуе","3 common runes of 5th level or lower etched upon their scales":"3 обычные руны 5-го уровня или ниже, вытравленные на чешуе","3 common runes of 9th level or lower etched upon their scales":"3 обычные руны 9-го уровня или ниже, вытравленные на чешуе","alchemist’s toolkit":"набор алхимика","arquebus (20 cartridges)":"аркебуза (20 зарядов)","artisan’s toolkit (blacksmithing)":"набор ремесленника (кузнечное дело)","battle axe":"боевой топор","black onyx gems worth 300 gp":"чёрные ониксы на 300 зм",breastplate:"кираса","ceremonial robes":"церемониальные одеяния","chain shirt":"кольчужная рубаха","climbing kit":"набор для лазания","composite shortbow (10 arrows)":"составной короткий лук (10 стрел)","composite shortbow (20 arrows)":"составной короткий лук (20 стрел)",daggers:"кинжалы","disguise kit":"набор для маскировки","doubling rings":"удваивающие кольца",falchion:"фальшион","fine clothes":"изысканная одежда","formula book":"книга формул","full plate":"латы","full plate with livery":"латы с ливреей","giant centipede venom":"яд гигантской сколопендры",greataxe:"секира",greatclub:"палица","greater bands of force":"большие браслеты силы","hand crossbow (20 bolts)":"ручной арбалет (20 болтов)","healer’s toolkit":"набор целителя","heavy crossbow (10 bolts)":"тяжёлый арбалет (10 болтов)","heavy crossbow (20 bolts)":"тяжёлый арбалет (20 болтов)","indecipherable book of sigils (spellbook)":"нечитаемая книга символов (книга заклинаний)","invisibility potion":"зелье невидимости","juggernaut armor":"доспех джаггернаута","lesser darkvision elixir":"малый эликсир тёмного зрения","lethargy poison":"яд вялости","machete (see sidebar)":"мачете",matchstick:"спичка","minor potion of healing":"малейшее зелье лечения","moderate potion of healing":"среднее зелье лечения",morningstar:"моргенштерн","ornate ritual book":"украшенная книга ритуалов","piggy clod":"свиной ком","potion of flying":"зелье полёта","repair toolkit":"набор для починки",scimitar:"скимитар","scroll of fly":"свиток «Полёта»",sickle:"серп",silencer:"глушитель","simple manacles":"простые кандалы",sling:"праща","somewhat disheveled accolade robe":"слегка помятая мантия почёта","soul gem":"камень души",spear:"копьё",spellbook:"книга заклинаний",staff:"посох","steel shield (hardness 0)":"стальной щит (твёрдость 0)","steel shield (hardness 5, hp 20, bt 10)":"стальной щит (твёрдость 5, ОЗ 20, ПП 10)","studded leather armor":"клёпаный кожаный доспех","thieves’ toolkit":"воровские инструменты",torch:"факел","war flail":"боевой цеп"},se={Charm:"Очаровать",Clairaudience:"Яснослышание",Clairvoyance:"Ясновидение",Command:"Приказ",Daze:"Ступор","Detect Magic":"Обнаружение магии","Dispel Magic":"Рассеять магию","Embed Message":"Вложить сообщение",Fly:"Полёт","Force Barrage":"Шквал силы",Frostbite:"Обморожение",Haste:"Ускорение",Ignition:"Воспламенение",Light:"Свет",Mending:"Починка",Message:"Сообщение",Prestidigitation:"Престидижитация","Read Aura":"Чтение ауры","See The Unseen":"Увидеть невидимое",Slow:"Замедление",Suggestion:"Внушение","Sure Strike":"Верный удар","Tangle Vine":"Оплетающая лоза","Telekinetic Haul":"Телекинетическая перевозка",Translocate:"Смещение",Ventriloquism:"Чревовещание","Void Warp":"Искажение пустотой","Ant Haul":"Муравьиная ноша",Enlarge:"Увеличение","Magic Passage":"Магический проход",Petrify:"Окаменение","Pummeling Rubble":"Град обломков","Speak With Stones":"Разговор с камнями","Summon Plant Or Fungus":"Призыв растения или гриба","Wall Of Stone":"Каменная стена","Air Bubble":"Воздушный пузырь",Alarm:"Тревога","Animal Messenger":"Звериный посланник","Arctic Rift":"Арктический разлом",Augury:"Знамение",Bane:"Порча",Banishment:"Изгнание","Bind Undead":"Подчинить нежить",Bless:"Благословение","Blessed Boundary":"Благословенная граница",Blindness:"Слепота","Blood Vendetta":"Кровная месть","Breath Of Life":"Дыхание жизни",Calm:"Успокоение","Canticle Of Everlasting Grief":"Песнь вечной скорби",Cataclysm:"Катаклизм","Caustic Blast":"Едкий взрыв","Chain Lightning":"Цепная молния","Cleanse Affliction":"Очищение от недуга","Cleanse Cuisine":"Очищение пищи","Clear Mind":"Ясный разум",Confusion:"Замешательство","Control Water":"Управление водой","Create Food":"Сотворение пищи","Create Water":"Сотворение воды",Creation:"Сотворение","Cursed Metamorphosis":"Проклятое превращение",Darkness:"Тьма",Darkvision:"Тёмное зрение","Detect Poison":"Обнаружение яда","Detonate Magic":"Подрыв магии","Detonate Magic (items that grant flight only)":"Подрыв магии (только предметы, дающие полёт)",Disintegrate:"Распад","Divine Decree":"Божественный указ","Divine Lance":"Божественное копьё","Divine Wrath":"Божественный гнев",Dominate:"Подчинение","Dream Message":"Послание во сне","Dreaming Potential":"Потенциал сновидений",Earthbind:"Приземление",Earthquake:"Землетрясение","Electric Arc":"Электрическая дуга","Energy Absorption":"Поглощение энергии","Energy Aegis":"Эгида от энергии",Enfeeble:"Ослабление",Enthrall:"Пленить внимание","Environmental Endurance":"Стойкость к среде",Execute:"Казнь","Falling Star":"Падающая звезда","Falling Stars":"Падающие звёзды","False Vision":"Ложное видение",Fear:"Страх","Field Of Life":"Поле жизни",Figment:"Фантом",Fireball:"Огненный шар","Fleet Step":"Быстрый шаг",Flicker:"Мерцание","Floating Flame":"Парящее пламя","Force Bolt":"Снаряд силы",Foresight:"Предвидение","Gecko Grip":"Хватка геккона","Gentle Landing":"Мягкое приземление","Ghostly Carrier":"Призрачный носильщик","Ghostly Weapon":"Призрачное оружие",Grease:"Смазка","Grim Tendrils":"Мрачные щупальца",Guidance:"Наставление","Gust Of Wind":"Порыв ветра",Hallucination:"Галлюцинация",Harm:"Вред",Heal:"Исцеление","Healer’s Blessing":"Благословение целителя",Heroism:"Героизм","Hidden Mind":"Скрытый разум","Holy Light":"Святой свет","Honeyed Words":"Медовые речи","Howling Blizzard":"Воющая метель","Hydraulic Torrent":"Водяной поток",Hypercognition:"Сверхпознание",Hypnotize:"Гипноз","Ice Storm":"Ледяная буря","Ill Omen":"Дурной знак","Illusory Disguise":"Иллюзорная маскировка","Illusory Object":"Иллюзорный предмет","Impaling Spike":"Пронзающий шип","Infuse Vitality":"Наполнить жизненной силой","Interplanar Teleport":"Межпланарная телепортация","Interplanar Teleport (self and mount only)":"Межпланарная телепортация (только себя и скакуна)","Interplanar Teleport (to or from the Ethereal Plane only)":"Межпланарная телепортация (только на Эфирный план или с него)",Invisibility:"Невидимость","Invoke Spirits":"Призыв духов",Knock:"Отпирание","Know The Way":"Знать путь","Laughing Fit":"Приступ смеха",Levitate:"Левитация","Lightning Bolt":"Молния",Locate:"Поиск",Lock:"Замок",Manifestation:"Проявление","Mariner’s Curse":"Проклятие морехода","Mask Of Terror":"Маска ужаса",Massacre:"Бойня",Migration:"Миграция","Mind Probe":"Зондирование разума","Mind Reading":"Чтение мыслей",Mirage:"Мираж",Mislead:"Обман",Mist:"Туман","Mountain Resilience":"Стойкость горы","Mystic Armor":"Мистическая броня","Nature’s Pathway":"Тропа природы","Never Mind":"Неважно","One With Stone":"Единство с камнем","Outcast’s Curse":"Проклятие изгоя","Overwhelming Presence":"Подавляющее присутствие",Paralyze:"Паралич",Paranoia:"Паранойя","Peaceful Rest":"Мирный покой",Phantasmagoria:"Фантасмагория","Phantasmal Calamity":"Призрачное бедствие","Phantasmal Minion":"Призрачный прислужник","Phantom Pain":"Фантомная боль",Pinpoint:"Точное местоположение","Planar Seal":"Планарная печать","Planar Tether":"Планарная привязь",Possession:"Одержимость","Project Image":"Проекция образа","Punishing Winds":"Карающие ветра",Quandary:"Затруднение","Read Magic":"Чтение магии","Read Omens":"Чтение знамений",Regenerate:"Регенерация",Repulsion:"Отталкивание","Resist Energy":"Сопротивление энергии",Retrocognition:"Ретропознание","Revealing Light":"Разоблачающий свет",Revival:"Возрождение","Rewrite Memory":"Переписать память","Ring Of Truth":"Звон правды","Safe Passage":"Безопасный проход","Scouting Eye":"Глаз разведчика",Scrying:"Наблюдение","Seize Soul":"Захват души",Sending:"Послание","Shape Stone":"Придать форму камню","Shape Wood":"Придать форму дереву",Shield:"Щит",Sigil:"Знак",Sleep:"Сон",Slither:"Скольжение",Soothe:"Успокоить","Spell Riposte":"Ответный удар заклинанием",Spellwrack:"Мука заклинаний","Spirit Blast":"Взрыв духа","Spirit Song":"Песнь духов","Spiritual Epidemic":"Духовная эпидемия","Spiritual Guardian":"Духовный страж",Stabilize:"Стабилизация",Status:"Состояние",Stupefy:"Отупение","Summon Elemental (air or water only)":"Призыв элементаля (только воздуха или воды)",Sunburst:"Солнечная вспышка",Synesthesia:"Синестезия","Talking Corpse":"Говорящий труп","Telekinetic Hand":"Телекинетическая рука","Telekinetic Maneuver":"Телекинетический приём","Telekinetic Projectile":"Телекинетический снаряд","Telepathic Demand":"Телепатическое требование",Teleport:"Телепортация","Toxic Cloud":"Ядовитое облако",Translate:"Перевод",Truesight:"Истинное зрение",Truespeech:"Истинная речь","Uncontrollable Dance":"Неудержимый танец","Unfettered Movement":"Свобода движения","Unfettered Pack":"Свободная стая","Unrelenting Observation":"Неусыпное наблюдение","Vampiric Exsanguination":"Вампирическое обескровливание","Vampiric Feast":"Вампирический пир","Vanishing Tracks":"Исчезающие следы","Veil Of Privacy":"Покров уединения","Vision Of Death":"Видение смерти","Vital Beacon":"Маяк жизни","Vitality Lash":"Хлыст жизненной силы","Volcanic Eruption":"Извержение вулкана","Wall Of Force":"Стена силы","Wall Of Thorns":"Стена шипов","Wall Of Wind":"Стена ветра","Water Breathing":"Подводное дыхание","Water Walk":"Хождение по воде","Wave Of Despair":"Волна отчаяния","Weapon Storm":"Буря оружия","Wrathful Storm":"Гневная буря","Zealous Conviction":"Ревностная убеждённость"},Z={"void healing":"исцеление пустотой","(+8 to find concealed objects)":"(+8 на поиск спрятанных предметов)","(or +2 vs. higher-ranking members of the cult)":"(или +2 против старших членов культа)","(+9 to Seek for traps)":"(+9 к Поиску ловушек)","+1 circumstance to all defenses vs. traps":"+1 обстоятельства ко всем защитам против ловушек","fueled by spite, void healing":"подпитка злобой, исцеление пустотой","regeneration 15 (deactivated by fire or sonic)":"регенерация 15 (отключается огнём или звуком)","ice passage":"ледяной путь","arctic passage":"арктический путь","+4 status to all saves vs. fear and dreams":"+4 состояния ко всем спасброскам против страха и снов","(26 with shield raised)":"(26 с поднятым щитом)","rejuvenation, void healing":"возрождение, исцеление пустотой","(+17 to Sense Motive)":"(+17, чтобы Понять намерение)","telepathy 100 feet":"телепатия 100 футов","+2 status to all saves vs. occult":"+2 состояния ко всем спасброскам против оккультного","regeneration 20 (deactivated by electricity or fire)":"регенерация 20 (отключается электричеством или огнём)","telepathy 60 feet":"телепатия 60 футов","fast healing 10, plagued coffin restoration, void healing":"быстрое исцеление 10, восстановление в чумном гробу, исцеление пустотой","smoke vision":"зрение сквозь дым","+2 status to all saves vs. primal":"+2 состояния ко всем спасброскам против природного","Legal Lore":"Знание законов","Cult Lore (for the cultist’s own cult)":"Знание культа (своего культа)","Underworld Lore":"Знание преступного мира","Warfare Lore":"Знание войны","in water":"в воде","in snow":"в снегу","2d6 energy damage (see draconic bite)":"2d6 урона энергией (см. «Драконий укус»)","(+11 to find traps)":"(+11 на поиск ловушек)","(+16 against damaging effects)":"(+16 против эффектов с уроном)","(+23 to Sense Motive)":"(+23, чтобы Понять намерение)","(+23 vs. damaging effects)":"(+23 против эффектов с уроном)","(+24 to Sense Motive)":"(+24, чтобы Понять намерение)","(+30 to Sense Motive)":"(+30, чтобы Понять намерение)","(+31 to Sense Motive)":"(+31, чтобы Понять намерение)","(+9 to Sense Motive)":"(+9, чтобы Понять намерение)","(13 when broken); construct armor":"(13, когда сломана); броня конструкта","(15 when broken); construct armor":"(15, когда сломана); броня конструкта","(21 with shield raised)":"(21 с поднятым щитом)","(22 vs. traps)":"(22 против ловушек)","(22 when broken); construct armor":"(22, когда сломана); броня конструкта","(27 with shield raised)":"(27 с поднятым щитом)","(35 when broken); construct armor":"(35, когда сломана); броня конструкта","(4 segments); thresholds 120 (3 segments), 60 (2 segments)":"(4 сегмента); пороги 120 (3 сегмента), 60 (2 сегмента)","(fast healing 15)":"(быстрое исцеление 15)","+1 circumstance to all saves vs. traps":"+1 обстоятельства ко всем спасброскам против ловушек","+1 status to all saves vs. magic":"+1 состояния ко всем спасброскам против магии","+1 status to all saves vs. vitality":"+1 состояния ко всем спасброскам против жизненной силы","+1 to all saves vs. magic":"+1 ко всем спасброскам против магии","+2 circumstance to all saves vs. disease":"+2 обстоятельства ко всем спасброскам против болезней","+2 status to all saves vs. arcane":"+2 состояния ко всем спасброскам против арканного","+2 status to all saves vs. disease":"+2 состояния ко всем спасброскам против болезней","+2 status to all saves vs. occult, hidden mind":"+2 состояния ко всем спасброскам против оккультного, скрытый разум","+4 status to all saves vs. mental":"+4 состояния ко всем спасброскам против ментального","+4 status to all saves vs. mental or divine":"+4 состояния ко всем спасброскам против ментального или божественного","1 acid":"1 кислотой","10 splash damage of the same type":"10 урона брызгами того же типа","bear empathy":"медвежья эмпатия","bloodsense (imprecise) 90 feet":"чутьё крови (неточное) 90 футов","fearsense (precise) 60 feet":"чутьё страха (точное) 60 футов","fire healing":"исцеление огнём","forest passage":"лесной путь","green tongue":"зелёный язык","hears heartbeats (imprecise) 60 feet":"слышит сердцебиение (неточное) 60 футов","ice burrow 20 feet":"ледяное рытьё 20 футов","ice climb 25 feet":"лазание по льду 25 футов","in coral reefs":"в коралловых рифах","in undergrowth or rocky areas":"в подлеске или на камнях","in urban environments":"в городе","magic sense (imprecise) 60 feet":"чутьё магии (неточное) 60 футов","no vision":"без зрения","plantsense 60 feet":"чутьё растений 60 футов","rat empathy":"крысиная эмпатия","ravenspeaker, truespeech":"речь воронов, истинная речь","regeneration 20 (deactivated by spirit)":"регенерация 20 (отключается уроном духом)","regeneration 40 (deactivated by electricity or fire)":"регенерация 40 (отключается электричеством или огнём)","see integrated weapon":"см. «Встроенное оружие»","see the unseen, snow vision":"увидеть невидимое, снежное зрение","smoke vision, soulsense 60 feet":"зрение сквозь дым, чутьё душ 60 футов","spiritsense (imprecise) 60 feet":"чутьё духов (неточное) 60 футов","status sight":"зрение состояния","storm passage":"путь сквозь бурю",stormsight:"штормовое зрение","swamp passage":"болотный путь","climb on stone only":"лазание только по камню","speak with stones":"разговор с камнями","swift sneak":"быстрая скрытность",swiftness:"стремительность","telepathy 100 feet, truespeech":"телепатия 100 футов, истинная речь","telepathy 90 feet, truespeech":"телепатия 90 футов, истинная речь","thresholds 120 (3 segments), 60 (2 segments)":"пороги 120 (3 сегмента), 60 (2 сегмента)","to Climb":"чтобы Карабкаться","to Climb or Swim":"чтобы Карабкаться или Плавать","to Craft alchemical items":"чтобы Мастерить алхимические предметы","to Leap":"чтобы Прыгать","to Maneuver in Flight":"чтобы Маневрировать в полёте","to Swim":"чтобы Плавать","to Track":"чтобы Выслеживать","to disarm magic staves and wands":"чтобы обезоружить от магических посохов и жезлов","troop movement":"перемещение отряда","unfettered movement":"свобода движения","varies (see ability)":"по-разному (см. способность)","voice of the storm":"голос бури","vs. plants":"против растений","with spirits":"с духами","with vermin":"с паразитами","wolf empathy":"волчья эмпатия","can’t speak any language":"не говорит ни на каком языке","three additional mortal languages; telepathy 100 feet, truespeech":"ещё три языка смертных; телепатия 100 футов, истинная речь","five additional common languages":"ещё пять распространённых языков","seven additional common languages":"ещё семь распространённых языков","up to 6 additional languages":"до 6 других языков","all common languages, 5 additional languages":"все распространённые языки, ещё 5 языков","–2 to all saves vs. curses":"–2 ко всем спасброскам против проклятий","Academia Lore":"Знание академии","Architecture Lore":"Знание архитектуры","Cult Lore (applies to the leader’s own cult)":"Знание культа (своего культа)","Desert Lore":"Знание пустыни","Engineering Lore":"Знание инженерии","Forest Lore":"Знание леса","Fortune-Telling Lore":"Знание гаданий","Linguistics Lore":"Знание языкознания","Local Court Lore":"Знание местного двора","Lore (any four specific locations)":"Знание (любые четыре определённых места)","Lore (any one related to their trade)":"Знание (любое одно по своему ремеслу)","Lore (any three specific locations)":"Знание (любые три определённых места)","Lore (any two specific locations)":"Знание (любые два определённых места)","Military Lore":"Знание военного дела","Plague Lore":"Знание чумы","Plane of Fire Lore":"Знание Плана Огня","River of Souls Lore":"Знание Реки Душ","Rune Lore":"Знание рун","Siege Lore":"Знание осад","Spirits Lore":"Знание духов","Styx Lore":"Знание Стикса","Weather Lore":"Знание погоды","any one Lore":"любое одно Знание"};function qe(n,u){const o={},i={},f={},m={},H={},k=(l,v)=>{l&&v&&(H[l]=v)};for(const l of n){if(!l.id.startsWith(Q))continue;const v=Re[l.id.slice(Q.length)];if(v){o[le(l)]={name:v.name};for(const e of l.features){const s=v.f[e.key],z=(s==null?void 0:s.n)??Ie[e.name];z&&(i[ce(l,e)]=z),s&&(k(e.text,s.t),k(e.trigger,s.tr),k(e.requirements,s.rq),k(e.frequency,s.fq))}for(const e of l.strikes){const s=Pe[e.name.toLowerCase()];s&&(m[`strike:${e.name.toLowerCase()}`]=s),k(e.effectText,e.effectText&&Z[e.effectText])}for(const e of l.items){const s=xe[e.name.toLowerCase()];s&&(m[`item:${e.name.toLowerCase()}`]=s)}for(const e of[...l.spellcasting,...l.rituals?[l.rituals]:[]])for(const s of e.spells)se[s.name]&&(f[s.name]={name:se[s.name]});for(const e of[l.perception.details,l.languages.details,l.ac.details,l.hp.details,l.speed.details,l.saves.all,l.saves.fortitude.details,l.saves.reflex.details,l.saves.will.details])k(e,e&&Z[e]);for(const e of l.skills){e.lore&&k(e.key,Z[e.key]);for(const s of e.special??[])k(s.label,Z[s.label])}}}return{format:ue,version:1,system:de.id,language:he,title:u,monsters:o,names:i,spells:f,terms:m,texts:H}}const Fe={"Monster Core":"pathfinder-monster-core","Monster Core 2":"pathfinder-monster-core-2","NPC Core":"pathfinder-npc-core"};function Le(){return fe(Me).map(n=>ge(Te(n),me("en"),`${Q}${n.slug}`,[],Fe[n.book]))}export{Le as builtinCreatures,qe as builtinPackRu};
