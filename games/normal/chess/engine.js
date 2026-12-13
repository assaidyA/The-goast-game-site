const INF=1e6, MATE=100000;
const VAL=[0,100,320,330,500,900,0];
const PST={
1:[0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
2:[-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
3:[-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
4:[0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
5:[-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
6:[-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
};
const KEG=[];for(let i=0;i<64;i++){const r=i>>3,c=i&7;KEG[i]=Math.round((3.5-Math.max(Math.abs(r-3.5),Math.abs(c-3.5)))*14-20);}
const LEVELS={
1:{depth:1,time:300,rand:0.35,noise:120},
2:{depth:2,time:500,rand:0.08,noise:50},
3:{depth:3,time:1200,rand:0,noise:8},
4:{depth:6,time:2500,rand:0,noise:0},
5:{depth:9,time:4500,rand:0,noise:0}
};
const N_OFF=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const K_OFF=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const B_DIR=[[-1,-1],[-1,1],[1,-1],[1,1]];
const R_DIR=[[-1,0],[1,0],[0,-1],[0,1]];

class Pos{
  constructor(){this.reset();}
  reset(){
    this.b=new Int8Array(64);
    const back=[4,2,3,5,6,3,2,4];
    for(let c=0;c<8;c++){this.b[c]=-back[c];this.b[8+c]=-1;this.b[48+c]=1;this.b[56+c]=back[c];}
    this.turn=1;this.castle=15;this.ep=-1;this.half=0;this.full=1;this.st=[];
    this.k=[60,4];
  }
  findKings(){this.k=[60,4];for(let i=0;i<64;i++){if(this.b[i]===6)this.k[0]=i;else if(this.b[i]===-6)this.k[1]=i;}}
  export(){return {b:Array.from(this.b),turn:this.turn,castle:this.castle,ep:this.ep,half:this.half,full:this.full};}
  import(s){this.b=Int8Array.from(s.b);this.turn=s.turn;this.castle=s.castle;this.ep=s.ep;this.half=s.half;this.full=s.full||1;this.st=[];this.findKings();}
  setFen(fen){
    const p=fen.split(' ');this.b=new Int8Array(64);
    const map={p:1,n:2,b:3,r:4,q:5,k:6};let i=0;
    for(const ch of p[0]){
      if(ch==='/')continue;
      if(ch>='1'&&ch<='8'){i+=+ch;continue;}
      const lo=ch.toLowerCase();this.b[i++]=(ch===lo?-1:1)*map[lo];
    }
    this.turn=p[1]==='b'?-1:1;
    this.castle=0;const cs=p[2]||'-';
    if(cs.includes('K'))this.castle|=1;if(cs.includes('Q'))this.castle|=2;if(cs.includes('k'))this.castle|=4;if(cs.includes('q'))this.castle|=8;
    this.ep=(p[3]&&p[3]!=='-')?(8-(+p[3][1]))*8+(p[3].charCodeAt(0)-97):-1;
    this.half=+p[4]||0;this.full=+p[5]||1;this.st=[];this.findKings();
  }
  key(){
    let s='';for(let i=0;i<64;i++)s+=String.fromCharCode(this.b[i]+8+65);
    return s+this.turn+this.castle+this.epEffective();
  }
  epEffective(){
    if(this.ep<0)return -1;
    const t=this.turn,r=this.ep>>3,c=this.ep&7,pr=r+(t===1?1:-1);
    if(c>0&&this.b[pr*8+c-1]===t)return this.ep;
    if(c<7&&this.b[pr*8+c+1]===t)return this.ep;
    return -1;
  }
  attacked(sq,by){
    const b=this.b,r=sq>>3,c=sq&7;
    const pr=r+(by===1?1:-1);
    if(pr>=0&&pr<8){
      if(c>0&&b[pr*8+c-1]===by)return true;
      if(c<7&&b[pr*8+c+1]===by)return true;
    }
    for(let i=0;i<8;i++){
      const nr=r+N_OFF[i][0],nc=c+N_OFF[i][1];
      if(nr>=0&&nr<8&&nc>=0&&nc<8&&b[nr*8+nc]===2*by)return true;
      const kr=r+K_OFF[i][0],kc=c+K_OFF[i][1];
      if(kr>=0&&kr<8&&kc>=0&&kc<8&&b[kr*8+kc]===6*by)return true;
    }
    for(let d=0;d<4;d++){
      let nr=r+B_DIR[d][0],nc=c+B_DIR[d][1];
      while(nr>=0&&nr<8&&nc>=0&&nc<8){
        const p=b[nr*8+nc];
        if(p!==0){if(p===3*by||p===5*by)return true;break;}
        nr+=B_DIR[d][0];nc+=B_DIR[d][1];
      }
      nr=r+R_DIR[d][0];nc=c+R_DIR[d][1];
      while(nr>=0&&nr<8&&nc>=0&&nc<8){
        const p=b[nr*8+nc];
        if(p!==0){if(p===4*by||p===5*by)return true;break;}
        nr+=R_DIR[d][0];nc+=R_DIR[d][1];
      }
    }
    return false;
  }
  inCheck(){return this.attacked(this.k[this.turn===1?0:1],-this.turn);}
  gen(caps){
    const b=this.b,t=this.turn,ms=[];
    for(let s=0;s<64;s++){
      const p=b[s];
      if(p===0||(p>0)!==(t>0))continue;
      const ty=p>0?p:-p,r=s>>3,c=s&7;
      if(ty===1){
        const dir=-t,nr=r+dir;
        if(nr<0||nr>7)continue;
        const promo=nr===(t===1?0:7);
        const add=(to,cap)=>{
          if(promo){for(const q of [5,4,3,2])ms.push({f:s,t:to,p:1,c:cap,pr:q,fl:0});}
          else ms.push({f:s,t:to,p:1,c:cap,pr:0,fl:0});
        };
        if(!caps||promo){
          if(b[nr*8+c]===0){
            add(nr*8+c,0);
            if(!caps&&r===(t===1?6:1)&&b[(nr+dir)*8+c]===0)ms.push({f:s,t:(nr+dir)*8+c,p:1,c:0,pr:0,fl:0});
          }
        }
        for(const dc of [-1,1]){
          const nc=c+dc;if(nc<0||nc>7)continue;
          const to=nr*8+nc,tp=b[to];
          if(tp!==0&&(tp>0)!==(t>0))add(to,tp>0?tp:-tp);
          else if(tp===0&&to===this.ep)ms.push({f:s,t:to,p:1,c:1,pr:0,fl:1});
        }
      }else if(ty===2||ty===6){
        const offs=ty===2?N_OFF:K_OFF;
        for(let i=0;i<8;i++){
          const nr=r+offs[i][0],nc=c+offs[i][1];
          if(nr<0||nr>7||nc<0||nc>7)continue;
          const to=nr*8+nc,tp=b[to];
          if(tp===0){if(!caps)ms.push({f:s,t:to,p:ty,c:0,pr:0,fl:0});}
          else if((tp>0)!==(t>0))ms.push({f:s,t:to,p:ty,c:tp>0?tp:-tp,pr:0,fl:0});
        }
        if(ty===6&&!caps){
          if(t===1&&s===60){
            if((this.castle&1)&&b[61]===0&&b[62]===0&&b[63]===4&&!this.attacked(60,-1)&&!this.attacked(61,-1)&&!this.attacked(62,-1))ms.push({f:60,t:62,p:6,c:0,pr:0,fl:2});
            if((this.castle&2)&&b[59]===0&&b[58]===0&&b[57]===0&&b[56]===4&&!this.attacked(60,-1)&&!this.attacked(59,-1)&&!this.attacked(58,-1))ms.push({f:60,t:58,p:6,c:0,pr:0,fl:3});
          }else if(t===-1&&s===4){
            if((this.castle&4)&&b[5]===0&&b[6]===0&&b[7]===-4&&!this.attacked(4,1)&&!this.attacked(5,1)&&!this.attacked(6,1))ms.push({f:4,t:6,p:6,c:0,pr:0,fl:2});
            if((this.castle&8)&&b[3]===0&&b[2]===0&&b[1]===0&&b[0]===-4&&!this.attacked(4,1)&&!this.attacked(3,1)&&!this.attacked(2,1))ms.push({f:4,t:2,p:6,c:0,pr:0,fl:3});
          }
        }
      }else{
        const dirs=ty===3?B_DIR:ty===4?R_DIR:B_DIR.concat(R_DIR);
        for(let d=0;d<dirs.length;d++){
          let nr=r+dirs[d][0],nc=c+dirs[d][1];
          while(nr>=0&&nr<8&&nc>=0&&nc<8){
            const to=nr*8+nc,tp=b[to];
            if(tp===0){if(!caps)ms.push({f:s,t:to,p:ty,c:0,pr:0,fl:0});}
            else{if((tp>0)!==(t>0))ms.push({f:s,t:to,p:ty,c:tp>0?tp:-tp,pr:0,fl:0});break;}
            nr+=dirs[d][0];nc+=dirs[d][1];
          }
        }
      }
    }
    return ms;
  }
  make(m){
    const b=this.b,t=this.turn;
    this.st.push({castle:this.castle,ep:this.ep,half:this.half});
    const piece=b[m.f];
    b[m.f]=0;
    b[m.t]=m.pr?m.pr*t:piece;
    if(m.fl===1)b[(m.f&~7)|(m.t&7)]=0;
    else if(m.fl===2){b[m.f+1]=b[m.f+3];b[m.f+3]=0;}
    else if(m.fl===3){b[m.f-1]=b[m.f-4];b[m.f-4]=0;}
    if(m.p===6){this.castle&=(t===1?~3:~12);this.k[t===1?0:1]=m.t;}
    if(m.f===63||m.t===63)this.castle&=~1;
    if(m.f===56||m.t===56)this.castle&=~2;
    if(m.f===7||m.t===7)this.castle&=~4;
    if(m.f===0||m.t===0)this.castle&=~8;
    this.ep=(m.p===1&&Math.abs(m.t-m.f)===16)?(m.f+m.t)>>1:-1;
    this.half=(m.p===1||m.c)?0:this.half+1;
    if(t===-1)this.full++;
    this.turn=-t;
  }
  undo(m){
    const b=this.b,s=this.st.pop();
    this.turn=-this.turn;const t=this.turn;
    if(t===-1)this.full--;
    b[m.f]=m.p*t;
    if(m.fl===1){b[m.t]=0;b[(m.f&~7)|(m.t&7)]=-t;}
    else b[m.t]=m.c?-t*m.c:0;
    if(m.fl===2){b[m.f+3]=b[m.f+1];b[m.f+1]=0;}
    else if(m.fl===3){b[m.f-4]=b[m.f-1];b[m.f-1]=0;}
    if(m.p===6)this.k[t===1?0:1]=m.f;
    this.castle=s.castle;this.ep=s.ep;this.half=s.half;
  }
  legal(){
    const out=[],me=this.turn,ki=me===1?0:1;
    for(const m of this.gen(false)){
      this.make(m);
      if(!this.attacked(this.k[ki],-me))out.push(m);
      this.undo(m);
    }
    return out;
  }
  evaluate(){
    let s=0,mat=0;const b=this.b;
    for(let i=0;i<64;i++){const p=b[i];if(p){const a=p>0?p:-p;if(a>1&&a<6)mat+=VAL[a];}}
    const eg=mat<=1800;
    for(let i=0;i<64;i++){
      const p=b[i];if(!p)continue;
      const a=p>0?p:-p;let v=VAL[a];
      const pt=(a===6&&eg)?KEG:PST[a];
      if(pt)v+=p>0?pt[i]:pt[i^56];
      s+=p>0?v:-v;
    }
    return this.turn===1?s:-s;
  }
  order(ms){
    for(const m of ms)m.s=(m.c?1000+10*VAL[m.c]-VAL[m.p]/10:0)+(m.pr?VAL[m.pr]:0);
    ms.sort((a,b)=>b.s-a.s);
  }
  tick(){
    if((this.nodes++&1023)===0&&this.useTime&&Date.now()>this.deadline)this.abort=true;
    return this.abort;
  }
  qs(alpha,beta){
    if(this.tick())return 0;
    const me=this.turn,ki=me===1?0:1;
    const stand=this.evaluate();
    if(stand>=beta)return stand;
    if(stand>alpha)alpha=stand;
    const ms=this.gen(true);this.order(ms);
    for(const m of ms){
      this.make(m);
      if(this.attacked(this.k[ki],-me)){this.undo(m);continue;}
      const sc=-this.qs(-beta,-alpha);
      this.undo(m);
      if(this.abort)return 0;
      if(sc>=beta)return sc;
      if(sc>alpha)alpha=sc;
    }
    return alpha;
  }
  search(d,alpha,beta,ply){
    if(this.tick())return 0;
    if(this.half>=100)return 0;
    const me=this.turn,ki=me===1?0:1;
    const chk=this.attacked(this.k[ki],-me);
    if(chk&&ply<14)d++;
    if(d<=0)return this.qs(alpha,beta);
    const ms=this.gen(false);this.order(ms);
    let legal=0,best=-INF;
    for(const m of ms){
      this.make(m);
      if(this.attacked(this.k[ki],-me)){this.undo(m);continue;}
      legal++;
      const sc=-this.search(d-1,-beta,-alpha,ply+1);
      this.undo(m);
      if(this.abort)return 0;
      if(sc>best){best=sc;if(sc>alpha)alpha=sc;if(alpha>=beta)break;}
    }
    if(!legal)return chk?-MATE+ply:0;
    return best;
  }
  bestMove(level){
    const cfg=LEVELS[level]||LEVELS[3];
    const moves=this.legal();
    if(!moves.length)return null;
    if(moves.length===1||Math.random()<cfg.rand)return moves[Math.floor(Math.random()*moves.length)];
    this.nodes=0;this.abort=false;this.deadline=Date.now()+cfg.time;
    let best=moves[0];this.order(moves);
    for(let d=1;d<=cfg.depth;d++){
      this.useTime=d>1;
      let alpha=-INF,bs=-INF,cur=null;
      for(const m of moves){
        this.make(m);
        const s=cfg.noise?-this.search(d-1,-INF,INF,1):-this.search(d-1,-INF,-alpha,1);
        this.undo(m);
        if(this.abort)break;
        const v=s+(cfg.noise?(Math.random()*2-1)*cfg.noise:0);
        if(v>bs){bs=v;cur=m;}
        if(!cfg.noise&&v>alpha)alpha=v;
      }
      if(this.abort)break;
      best=cur;
      moves.sort((a,b)=>(b===cur)-(a===cur));
      if(Math.abs(bs)>MATE-100)break;
    }
    return best;
  }
}
