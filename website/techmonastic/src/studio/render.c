// small path tracer for studio pictures of ceramics: rt scene width height spp out.ppm
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <omp.h>
typedef struct{float x,y,z;}V;
static inline V v(float x,float y,float z){V r={x,y,z};return r;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);} static inline V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline float len(V a){return sqrtf(dot(a,a));} static inline V nrm(V a){return mul(a,1/len(a));}
static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;} static inline float mixf(float a,float b,float t){return a+(b-a)*t;} static inline V mixv(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
static inline float sst(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
typedef struct{uint64_t s;}R; static inline float rn(R*r){r->s^=r->s<<13;r->s^=r->s>>7;r->s^=r->s<<17;return (float)((r->s>>40)/(double)(1<<24));}
static float h3(int x,int y,int z){uint32_t h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/(float)0xffffff;}
static float noise(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float fx=p.x-x,fy=p.y-y,fz=p.z-z;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);float r=0;for(int i=0;i<8;i++)r+=h3(x+(i&1),y+((i>>1)&1),z+(i>>2))*((i&1)?fx:1-fx)*(((i>>1)&1)?fy:1-fy)*((i>>2)?fz:1-fz);return r;}
// lathe shapes keep an exact 2D distance table
#define G 384
typedef struct{float*g;float R,H,m;}Prof;
static Prof prof(const float*pt,int n,float th,float rings){Prof P;float R=0,H=0;for(int i=0;i<n;i++){if(pt[2*i]>R)R=pt[2*i];if(pt[2*i+1]>H)H=pt[2*i+1];}P.m=.35f;P.R=R+P.m;P.H=H+2*P.m;P.g=malloc(sizeof(float)*G*G);
 int M=(n-1)*24+1;float*c=malloc(sizeof(float)*2*M);for(int i=0;i<M;i++){int k=i/24;if(k>n-2)k=n-2;float t=(i-k*24)/24.f;const float*a=pt+2*(k?k-1:0),*b=pt+2*k,*d=pt+2*(k+1),*e=pt+2*(k<n-2?k+2:k+1);for(int j=0;j<2;j++)c[2*i+j]=.5f*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);if(rings>0&&c[2*i]>.2f)c[2*i]+=rings*sinf(c[2*i+1]*34);if(c[2*i]<0)c[2*i]=0;}
 #pragma omp parallel for
 for(int y=0;y<G;y++)for(int x=0;x<G;x++){float px=x*P.R/(G-1),py=y*P.H/(G-1)-P.m,b=1e9;for(int i=0;i<M-1;i++){float ax=c[2*i],ay=c[2*i+1],bx=c[2*i+2]-ax,by=c[2*i+3]-ay,t=cl(((px-ax)*bx+(py-ay)*by)/(bx*bx+by*by+1e-12f),0,1),dx=px-ax-bx*t,dy=py-ay-by*t,d=dx*dx+dy*dy;if(d<b)b=d;}P.g[y*G+x]=sqrtf(b)-th;}
 free(c);return P;}
static inline float pd(const Prof*P,float r,float y){float gx=r/P->R*(G-1),gy=(y+P->m)/P->H*(G-1),o=0;if(gx>G-1.001f){float d=(gx-(G-1.001f))*P->R/(G-1);o+=d*d;gx=G-1.001f;}if(gy<0){float d=-gy*P->H/(G-1);o+=d*d;gy=0;}else if(gy>G-1.001f){float d=(gy-(G-1.001f))*P->H/(G-1);o+=d*d;gy=G-1.001f;}
 int x=gx,yy=gy;float fx=gx-x,fy=gy-yy;const float*g=P->g+yy*G+x;float d=(g[0]*(1-fx)+g[1]*fx)*(1-fy)+(g[G]*(1-fx)+g[G+1]*fx)*fy;return o>0?sqrtf(o)+(d>0?d*.7f:0):d;}
enum{LATHE,MUG,STEM,DISC,SLAB};
static float K=1;static _Thread_local int hide=0;
typedef struct{int t;Prof P;V p;float br;V bc;V a,b;float glaze,gr,spk;int seed;V s0,s1,s2;int nl;float ls;float cr,ch;V ca[11];V lc[16],ld[16],ln[16];float lz[16];float k;int g;float flip;V hs;}O;
static O ob[40];static int no=0;static V wallc,floorc;static float WZ=4.2f;static float gj=.10f,gw=1.45f,gh=1.5f,gu=0,gv=0;static int gobo=1,gi0=-1,gi1=1,gk0=-1,gk1=1;static V sunc,skyc,boxc,L;static float expo=1;
static float leaf(V p,V c,V d,V n,float s){V q=sub(p,c);V sd=cross(d,n);V l=v(dot(q,d)-s,dot(q,n)+.12f*(dot(q,d)-s)*(dot(q,d)-s)/s,dot(q,sd));V r=v(s,.035f*s+.012f,s*.52f);V a=v(l.x/r.x,l.y/r.y,l.z/r.z),b=v(a.x/r.x,a.y/r.y,a.z/r.z);float k0=len(a),k1=len(b);return k1>1e-6f?k0*(k0-1)/k1:-.01f;}
static V bez(const O*o,float t){return add(add(mul(o->s0,(1-t)*(1-t)),mul(o->s1,2*t*(1-t))),mul(o->s2,t*t));}
static float od(const O*o,V p){V q=sub(p,o->bc);float b=len(q)-o->br;if(b>.12f)return b;
 q=mul(sub(p,o->p),1/o->k);if(o->t==SLAB){float R=.2f;V a=v(fabsf(q.x)-o->hs.x+R,fabsf(q.y)-o->hs.y+R,0);float d2=sqrtf(fmaxf(a.x,0)*fmaxf(a.x,0)+fmaxf(a.y,0)*fmaxf(a.y,0))+fminf(fmaxf(a.x,a.y),0)-R,dz=fabsf(q.z)-o->hs.z;d2+=.02f;dz+=.02f;return fminf(fmaxf(d2,dz),0)+sqrtf(fmaxf(d2,0)*fmaxf(d2,0)+fmaxf(dz,0)*fmaxf(dz,0))-.02f;}float r=sqrtf(q.x*q.x+q.z*q.z);
 if(o->t==LATHE)return o->k*pd(&o->P,r,q.y);
 if(o->t==DISC){float dx=r-o->cr,dy=fabsf(q.y-o->ch*.5f)-o->ch*.5f+.03f;dx+=.03f;return fminf(fmaxf(dx,dy),0)+sqrtf(fmaxf(dx,0)*fmaxf(dx,0)+fmaxf(dy,0)*fmaxf(dy,0))-.03f;}
 if(o->t==MUG){float d=pd(&o->P,r,q.y);float an=o->flip,ca=cosf(an),sa=sinf(an);V h=v(q.x*ca-q.z*sa,q.y-.80f,q.x*sa+q.z*ca);h.x-=.66f;float ex=h.x/1.0f,ey=h.y/1.12f;float rr=sqrtf(ex*ex+ey*ey)-.40f;float e=sqrtf(rr*rr+h.z*h.z*.55f)-.085f;if(r<.66f)e=fmaxf(e,.66f-r);float k=.07f,hh=cl(.5f+.5f*(d-e)/k,0,1);return o->k*(mixf(d,e,hh)-k*hh*(1-hh));}
 float best=1e9;for(int i=1;i<=10;i++){V ba=sub(o->ca[i],o->ca[i-1]),pa=sub(p,o->ca[i-1]);float t=cl(dot(pa,ba)/dot(ba,ba),0,1);float d=len(sub(pa,mul(ba,t)))-.022f;if(d<best)best=d;}
 for(int i=0;i<o->nl;i++){V m=sub(p,add(o->lc[i],mul(o->ld[i],o->lz[i])));float e=len(m)-1.08f*o->lz[i];if(e<best){if(e<.05f)e=leaf(p,o->lc[i],o->ld[i],o->ln[i],o->lz[i]);if(e<best)best=e;}}
 return best;}
static void prep(O*o){for(int i=0;i<=10;i++)o->ca[i]=bez(o,i/10.f);for(int i=0;i<o->nl;i++){float t=.30f+.70f*i/(o->nl-1);V c=bez(o,t),tn=nrm(sub(bez(o,fminf(t+.02f,1.02f)),bez(o,t-.02f)));float an=i*2.4f+o->seed;V sd=nrm(cross(tn,v(.3f,.1f,1)));V up=cross(sd,tn);V out=add(mul(sd,cosf(an)),mul(up,sinf(an)));V d=nrm(add(mul(out,.85f),mul(tn,i==o->nl-1?2.f:.6f)));o->lc[i]=c;o->ld[i]=d;o->ln[i]=nrm(sub(tn,mul(d,dot(tn,d))));o->lz[i]=o->ls*(1.05f-.45f*t);}}
static inline float cyc(V p){float r=2.2f,z=p.z+WZ;if(z<r&&p.y<r)return r-sqrtf((z-r)*(z-r)+(p.y-r)*(p.y-r));return fminf(p.y,z);}
static float map(V p,int*id){float d=cyc(p);int k=-1;for(int i=0;i<no;i++){if(hide&&(ob[i].g&hide))continue;float e=od(ob+i,p);if(e<d){d=e;k=i;}}if(id)*id=k;return d;}
static int march(V o,V d,float tm,float*T,int*id){float t=.004f;for(int i=0;i<220&&t<tm;i++){V p=add(o,mul(d,t));float h=map(p,id);if(h<.0008f+.00012f*t){*T=t;return 1;}t+=h*.93f;if(p.y>14||p.z>17||fabsf(p.x)>16)return 0;}return 0;}
static V normal(V p,int id){float e=.004f;float dd[6];for(int i=0;i<6;i++){V q=p;float s=(i&1)?-e:e;if(i<2)q.x+=s;else if(i<4)q.y+=s;else q.z+=s;dd[i]=id<0?cyc(q):od(ob+id,q);}return nrm(v(dd[0]-dd[1],dd[2]-dd[3],dd[4]-dd[5]));}
static V albedo(V p,int id,float*gl,float*ro){*gl=0;*ro=.5f;if(id<0){float t=sst(.2f,2.4f,p.y);return mixv(floorc,wallc,t);}
 O*o=ob+id;V q=mul(sub(p,o->p),1/o->k);p=q;if(o->t==SLAB){*gl=0;return o->a;}if(o->t==STEM){float n=noise(mul(p,3.f));*gl=1;*ro=.45f;return mixv(o->a,o->b,n);}
 if(o->t==DISC){*gl=1;*ro=.3f;return o->a;}
 float edge=o->glaze+.05f*noise(mul(p,2.2f))+.02f*noise(mul(p,9));float g=sst(edge-.012f,edge+.012f,q.y);float cloud=noise(add(mul(p,1.6f),v(o->seed,3,1)));V a=mul(o->a,.90f+.20f*cloud);a=mixv(a,mul(o->a,.72f),.5f*sst(edge+.12f,edge,q.y));V c=mixv(o->b,a,g);
 if(o->spk>0){V s=mul(add(p,v(o->seed*7,0,0)),26);int ix=floorf(s.x),iy=floorf(s.y),iz=floorf(s.z);if(h3(ix,iy,iz)<o->spk){float dx=s.x-ix-.5f,dy=s.y-iy-.5f,dz=s.z-iz-.5f;float r=.18f+.3f*h3(iz,ix,iy);if(dx*dx+dy*dy+dz*dz<r*r)c=mul(c,.38f);}}
 *gl=g;*ro=mixf(.6f,o->gr,g);return c;}
static float pane(V p,R*r){if(!gobo)return 1;V T=nrm(cross(v(0,1,0),L)),B=cross(L,T);float j=gj;float u=dot(p,T)+j*(rn(r)+rn(r)-1),w=dot(p,B)+j*(rn(r)+rn(r)-1);u-=-.35f;w-=1.45f;float W=gw,H=gh,m=.09f;u-=gu;w-=gv;float a=0;for(int i=gi0;i<=gi1;i++)for(int k=gk0;k<=gk1;k++){float cu=i*(W+m*2),cw=k*(H+m*2);if(fabsf(u-cu)<W*.5f+.0f&&fabsf(w-cw)<H*.5f)a=1;}
 if(gobo==2){for(int i=0;i<16;i++){float t=i/15.f,cu=-2.4f+3.2f*t,cw=2.2f-1.6f*t+.5f*sinf(t*3),an=(i&1)?1.1f:-.7f,dx=u-cu,dy=w-cw,x=dx*cosf(an)+dy*sinf(an)-.42f,y=-dx*sinf(an)+dy*cosf(an);if(x*x/.2f+y*y/.022f<1)a*=.12f;}}return a;}
static V sky(V d){float t=cl(d.y*.5f+.5f,0,1);V c=mul(skyc,.35f+.75f*t);float a=dot(d,nrm(v(-.80f,.45f,.42f)));c=add(c,mul(boxc,sst(.80f,.90f,a)));float b=dot(d,nrm(v(.75f,.35f,.6f)));return add(c,mul(boxc,.14f*sst(.86f,.95f,b)));}
static V hemi(V n,R*r){float a=6.2831853f*rn(r),z=2*rn(r)-1,s=sqrtf(fmaxf(0,1-z*z));V u=add(n,v(s*cosf(a),s*sinf(a),z));float l=len(u);return l<1e-4f?n:mul(u,1/l);}
static int matte=0,hidden=0;
static V trace(V o,V d,R*r,V*al,V*nn,float*dep){*dep=-1;V c=v(0,0,0),th=v(1,1,1);for(int b=0;b<5;b++){float t;int id;hide=b?0:hidden;int ht=march(o,d,60,&t,&id);hide=0;if(b==0&&matte&&(!ht||id<0||!(ob[id].g&matte)))return v(0,0,0);if(!ht){if(b==0){*al=wallc;*nn=v(0,0,1);*dep=40;}return add(c,had(th,sky(d)));}
 V p=add(o,mul(d,t)),n=normal(p,id);if(dot(n,d)>0)n=mul(n,-1);float gl,ro;V a=albedo(p,id,&gl,&ro);if(b==0){*al=a;*nn=n;*dep=t;}
 V q=add(p,mul(n,.006f));float co=fmaxf(0,-dot(n,d)),F=gl*(.045f+.955f*powf(1-co,5))*(1-.5f*ro);
 float P=(b==0&&gl>.3f)?fmaxf(F,.35f):F;if(rn(r)<P){th=mul(th,F/P);V rf=sub(d,mul(n,2*dot(d,n)));V m=hemi(rf,r);d=nrm(add(mul(rf,1-ro*ro),mul(m,ro*ro)));if(dot(d,n)<=0)return c;o=q;
  if(gobo){float sp=dot(d,L);if(sp>1-.02f*(ro+.1f)){}}continue;}
 th=mul(th,(1-F)/(1-P));th=had(th,a);V Lj=nrm(add(L,mul(hemi(L,r),.018f)));float nl=dot(n,Lj);if(nl>0){float g=pane(p,r);if(g>0){float T;int k;if(!march(q,Lj,30,&T,&k))c=add(c,mul(had(th,sunc),nl*g));}}
 float pm=fmaxf(th.x,fmaxf(th.y,th.z));if(b>1){if(rn(r)>pm)return c;th=mul(th,1/pm);}
 d=hemi(n,r);o=q;}return c;}
static V srgb(int h){V c=v((h>>16&255)/255.f,(h>>8&255)/255.f,(h&255)/255.f);c.x=powf(c.x,2.2f);c.y=powf(c.y,2.2f);c.z=powf(c.z,2.2f);return c;}
static const float VASE[]={0,.06f,.5f,.06f,.68f,.12f,.92f,.7f,1.06f,1.35f,.96f,2.0f,.62f,2.55f,.42f,2.95f,.40f,3.3f,.54f,3.6f};
static const float MOON[]={0,.06f,.42f,.06f,.62f,.14f,1.02f,.62f,1.18f,1.15f,1.0f,1.72f,.58f,2.1f,.36f,2.22f,.33f,2.4f,.42f,2.56f};
static const float BOWL[]={0,.16f,.5f,.14f,.62f,.16f,1.0f,.4f,1.32f,.8f,1.48f,1.22f};
static const float CUP[]={0,.08f,.5f,.08f,.63f,.14f,.68f,.36f,.69f,.9f,.70f,1.42f};
static const float BOTT[]={0,.06f,.5f,.06f,.66f,.12f,.74f,.6f,.72f,1.3f,.52f,1.8f,.25f,2.12f,.2f,2.5f,.21f,2.8f,.3f,2.98f};
static const float PLATE[]={0,.1f,.7f,.1f,.95f,.13f,1.35f,.26f,1.62f,.42f};
static const float CLAY[]={0,.12f,.7f,.12f,.86f,.2f,1.06f,.7f,1.12f,1.2f,1.02f,1.72f,1.0f,2.1f,1.1f,2.35f};
#define N(a) (sizeof(a)/8)
static O*put(int t,const float*pt,int n,float th,float rg,V p,int a,int b,float glz,float gr,float spk){O*o=ob+no;memset(o,0,sizeof*o);o->t=t;o->P=prof(pt,n,th,rg);o->p=p;o->a=srgb(a);o->b=srgb(b);o->glaze=glz;o->gr=gr;o->spk=spk;o->seed=no+1;float H=o->P.H-2*o->P.m,Rr=o->P.R-o->P.m;if(t==MUG)Rr=1.2f;o->k=K;o->flip=-.35f;o->bc=add(p,v(0,H*.5f*K,0));o->br=K*(sqrtf(H*H*.25f+Rr*Rr)+.08f);no++;return o;}
static void stem(V a,V b,V c,int nl,float ls,int seed,int c1,int c2){O*o=ob+no;memset(o,0,sizeof*o);o->t=STEM;o->k=1;o->s0=a;o->s1=b;o->s2=c;o->nl=nl;o->ls=ls;o->seed=seed;o->a=srgb(c1);o->b=srgb(c2);V m=mul(add(a,c),.5f);o->bc=m;o->br=len(sub(a,c))*.5f+2.1f*ls+.3f;prep(o);no++;}
#define CLY 0xb08a6a
int main(int ac,char**av){const char*sc=av[1];int W=atoi(av[2]),H=atoi(av[3]),S=atoi(av[4]);
 L=nrm(v(-.62f,.62f,.62f));sunc=mul(v(1.0f,.93f,.82f),1.95f);skyc=mul(v(.90f,.95f,1.03f),.80f);boxc=v(1.6f,1.6f,1.6f);wallc=floorc=srgb(0xeef1f3);
 V eye=v(0,2.6f,15),at=v(0,1.7f,0);float fov=20,ap=.05f,foc=0;int BL=0x2b69a6,GR=0x778246,OR=0xcf6a26,CR=0xe9e1d3;
 #define VS(x,z,c,s) put(LATHE,VASE,N(VASE),.055f,0,v(x,0,z),c,CLY,.42f,.22f,s)
 if(!strcmp(sc,"hero")){at=v(-1.15f,2.2f,0);eye=v(-.7f,2.9f,17);fov=22.5f;gobo=2;gi0=-2;gk1=2;wallc=floorc=srgb(0xeef1f3);VS(.95f,-.5f,BL,.02f);stem(v(.95f,1.2f,-.5f),v(.9f,4.2f,-.5f),v(-.75f,5.0f,-.2f),12,.34f,2,0x6f7f4a,0x93a06a);stem(v(1.0f,1.2f,-.5f),v(1.1f,4.4f,-.6f),v(2.4f,5.2f,-.7f),11,.34f,5,0x66774a,0x8c9a66);stem(v(.98f,1.2f,-.45f),v(1.0f,4.6f,-.5f),v(.75f,5.9f,-.7f),12,.30f,9,0x74844f,0x9aa66f);
  put(LATHE,BOWL,N(BOWL),.05f,0,v(-1.2f,0,1.45f),GR,CLY,.34f,.25f,.03f);put(MUG,CUP,N(CUP),.05f,0,v(2.65f,0,.75f),OR,CLY,.3f,.22f,.03f);put(LATHE,BOTT,N(BOTT),.05f,0,v(2.75f,0,-1.25f),CR,CLY,.3f,.35f,.05f);}
 else if(!strcmp(sc,"vase")){VS(0,0,BL,.02f);at=v(0,1.75f,0);fov=19;}
 else if(!strcmp(sc,"moon")){put(LATHE,MOON,N(MOON),.055f,0,v(0,0,0),CR,CLY,.45f,.4f,.07f);stem(v(0,1.2f,0),v(0,3.1f,0),v(.9f,3.7f,.1f),9,.26f,3,0x6f7f4a,0x93a06a);at=v(.1f,1.75f,0);fov=19;wallc=floorc=srgb(0xeef1f3);}
 else if(!strcmp(sc,"mug")){put(MUG,CUP,N(CUP),.05f,0,v(-.25f,0,0),OR,CLY,.3f,.22f,.03f);at=v(0,.85f,0);eye=v(0,2.4f,15);fov=11.5f;}
 else if(!strcmp(sc,"bowl")){put(LATHE,BOWL,N(BOWL),.05f,0,v(0,0,0),GR,CLY,.34f,.25f,.03f);at=v(0,.75f,0);eye=v(0,4.4f,14);fov=14.5f;wallc=floorc=srgb(0xeef1f3);}
 else if(!strcmp(sc,"bottle")){put(LATHE,BOTT,N(BOTT),.05f,0,v(-.45f,0,0),CR,CLY,.3f,.35f,.05f);put(LATHE,CUP,N(CUP),.05f,0,v(1.0f,0,.6f),0x2b3a42,CLY,.3f,.3f,.02f);at=v(.25f,1.45f,0);fov=17;wallc=floorc=srgb(0xeef1f3);}
 else if(!strcmp(sc,"plates")){int c[4]={BL,CR,GR,CR};for(int i=0;i<4;i++)put(LATHE,PLATE,N(PLATE),.05f,0,v(0,i*.17f,0),c[i],CLY,.02f,.25f,.04f);put(LATHE,BOWL,N(BOWL),.05f,0,v(0,.72f,0),OR,CLY,.3f,.25f,.03f);at=v(0,.95f,0);eye=v(0,3.6f,15);fov=15;wallc=floorc=srgb(0xeef1f3);}
 else if(!strcmp(sc,"wheel")){gobo=1;WZ=5.5f;wallc=srgb(0xe9f0f6);floorc=srgb(0xe3eaf0);O*o=ob+no;memset(o,0,sizeof*o);o->t=DISC;o->k=1;o->cr=2.35f;o->ch=.22f;o->p=v(0,.55f,0);o->a=srgb(0x8d979e);o->b=o->a;o->bc=v(0,.6f,0);o->br=2.5f;no++;
  put(LATHE,CLAY,N(CLAY),.075f,.012f,v(0,.77f,0),0x9a6a4b,0x9a6a4b,-1,.28f,0);put(LATHE,BOWL,N(BOWL),.05f,0,v(-3.4f,0,-1.4f),CR,CLY,.34f,.25f,.03f);VS(3.6f,-2.2f,BL,.02f);at=v(0,1.75f,0);eye=v(.6f,4.6f,14);fov=22;ap=.10f;}
 int room=!strncmp(sc,"room",4);float x0=0,x1=1,y0=0,y1=1;
 if(room){K=1;gobo=1;gj=.17f;BL=0x245d99;OR=0xc4601f;WZ=3.2f;wallc=floorc=srgb(0xdce6ee);sunc=mul(v(1.0f,.94f,.84f),1.25f);skyc=mul(v(.93f,.97f,1.02f),1.12f);boxc=v(1.5f,1.5f,1.5f);gw=3.1f;gh=3.0f;gu=.4f;gv=.5f;gi0=-4;gi1=3;gk0=-1;gk1=2;
  O*o=ob+no;memset(o,0,sizeof*o);o->t=SLAB;o->k=1;o->g=8;o->hs=v(3.9f,2.5f,.07f);o->p=v(3.9f,2.5f,-.07f);o->bc=o->p;o->br=4.7f;o->a=v(.86f,.86f,.86f);no++;
  K=.66f;put(LATHE,MOON,N(MOON),.055f,0,v(8.2f,0,1),0xe6ddcf,CLY,.45f,.4f,.05f)->g=1;
  stem(v(8.2f,.9f,1),v(8.15f,3.2f,1),v(7.78f,4.45f,1.1f),11,.36f,2,0x5f7040,0x86945c);ob[no-1].g=2;stem(v(8.24f,.9f,1),v(8.3f,3.4f,.9f),v(9.1f,4.2f,.8f),11,.36f,5,0x586a40,0x7f8f5a);ob[no-1].g=2;stem(v(8.2f,.9f,1),v(8.25f,3.6f,1),v(8.42f,5.1f,.9f),11,.34f,9,0x667742,0x8c9a62);ob[no-1].g=2;
  K=.50f;put(LATHE,BOWL,N(BOWL),.05f,0,v(8.35f,0,2.65f),BL,CLY,.34f,.25f,.03f)->g=1;K=.60f;O*m=put(MUG,CUP,N(CUP),.05f,0,v(-.32f,0,1.2f),OR,CLY,.3f,.22f,.03f);m->g=4;m->flip=3.45f;
  if(!strcmp(sc,"room")){hidden=7;x0=-10;x1=13;y0=-2.6f;y1=7.4f;}
  else if(!strcmp(sc,"room-vase")){matte=1;x0=7.2f;x1=10.6f;y0=-.8f;y1=2.4f;}
  else if(!strcmp(sc,"room-stem")){matte=2;x0=7.2f;x1=10.6f;y0=1.4f;y1=6.2f;}
  else if(!strcmp(sc,"room-mug")){matte=4;x0=-1.75f;x1=.45f;y0=-.4f;y1=1.4f;}
  else{x0=-4;x1=11;y0=-1.6f;y1=6.8f;}
  eye=v(3.9f,2.9f,17);at=v(3.9f,2.9f,0);ap=.03f;}
 V f=nrm(sub(at,eye)),rt=nrm(cross(f,v(0,1,0))),up=cross(rt,f);float k=tanf(fov*.0087266f),fd=len(sub(at,eye))+foc;
 float*C=calloc(W*H*3,4),*A=calloc(W*H*3,4),*NN=calloc(W*H*3,4),*D=calloc(W*H,4),*AL=calloc(W*H,4);
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){R r={0x9E3779B97F4A7C15ull*(y*(uint64_t)W+x+1)};for(int i=0;i<6;i++)rn(&r);V c=v(0,0,0),aa=c,na=c;float da=0;int hit=0;for(int s=0;s<S;s++){float sx=((x+rn(&r))/W*2-1)*k*W/H,sy=(1-(y+rn(&r))/H*2)*k;if(room){sx=(mixf(x0,x1,(x+rn(&r))/W)-eye.x)/17;sy=(mixf(y1,y0,(y+rn(&r))/H)-eye.y)/17;}V d=add(f,add(mul(rt,sx),mul(up,sy)));V fp=add(eye,mul(d,fd));float a=6.2831853f*rn(&r),q=ap*sqrtf(rn(&r));V o=add(eye,add(mul(rt,q*cosf(a)),mul(up,q*sinf(a))));V al,nn;float de;V cc=trace(o,nrm(sub(fp,o)),&r,&al,&nn,&de);if(matte&&de<0)continue;hit++;float mx=fmaxf(cc.x,fmaxf(cc.y,cc.z));if(mx>6)cc=mul(cc,6/mx);c=add(c,cc);aa=add(aa,al);na=add(na,nn);da+=de;}
  int i=(y*W+x);AL[i]=hit/(float)S;if(!hit){D[i]=-9;continue;}int S=hit;C[3*i]=c.x/S;C[3*i+1]=c.y/S;C[3*i+2]=c.z/S;A[3*i]=aa.x/S;A[3*i+1]=aa.y/S;A[3*i+2]=aa.z/S;NN[3*i]=na.x/S;NN[3*i+1]=na.y/S;NN[3*i+2]=na.z/S;D[i]=da/S;}
 // a-trous denoise on light without surface colour
 for(int i=0;i<W*H*3;i++)C[i]/=A[i]+.02f;float*T=malloc(W*H*12);float kr[3]={.375f,.25f,.0625f};int passes=S>300?3:S>100?4:5;
 for(int it=0;it<passes;it++){int st=1<<it;float sg=.55f/sqrtf(S/16.f)*(it?1.f/(1<<(it-1)):2);if(sg<.03f)sg=.03f;
  #pragma omp parallel for
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){int i=y*W+x;float w=0,c[3]={0,0,0};for(int j=-2;j<=2;j++)for(int l=-2;l<=2;l++){int X=x+l*st,Y=y+j*st;if(X<0||Y<0||X>=W||Y>=H)continue;int q=Y*W+X;float dn=0,dc=0,dl=0;for(int e=0;e<3;e++){float a=NN[3*i+e]-NN[3*q+e];dn+=a*a;a=A[3*i+e]-A[3*q+e];dl+=a*a;a=C[3*i+e]-C[3*q+e];dc+=a*a;}float ww=kr[abs(j)]*kr[abs(l)]*expf(-dn/.02f-dl/.004f-dc/(sg*sg)-fabsf(D[i]-D[q])/(.15f*st));w+=ww;for(int e=0;e<3;e++)c[e]+=ww*C[3*q+e];}for(int e=0;e<3;e++)T[3*i+e]=c[e]/w;}
  float*t=C;C=T;T=t;}
 FILE*o=fopen(av[5],"wb");fprintf(o,"P6 %d %d 255\n",W,H);for(int i=0;i<W*H;i++){float c[3],pk=0,mn=1e9;for(int e=0;e<3;e++){c[e]=C[3*i+e]*(A[3*i+e]+.02f)*expo*.92f;if(c[e]<mn)mn=c[e];}float of=mn<.08f?mn-6.25f*mn*mn:.04f;of*=.4f;for(int e=0;e<3;e++){c[e]-=of;if(c[e]>pk)pk=c[e];}float sc0=.72f;if(pk>sc0){float d=1-sc0,np=1-d*d/(pk+d-sc0);for(int e=0;e<3;e++)c[e]*=np/pk;float g=1-1/(.15f*(pk-np)+1);for(int e=0;e<3;e++)c[e]=mixf(c[e],np,g);}
  for(int e=0;e<3;e++){float s=powf(cl(c[e],0,1),1/2.2f);fputc((int)(cl(s,0,1)*255+.5f),o);}}fclose(o);if(matte){char nm[300];snprintf(nm,300,"%s.pgm",av[5]);o=fopen(nm,"wb");fprintf(o,"P5 %d %d 255\n",W,H);for(int i=0;i<W*H;i++)fputc((int)(AL[i]*255+.5f),o);fclose(o);}return 0;}
