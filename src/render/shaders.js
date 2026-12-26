// Same near plane for body and glare. A larger near plane preserves depth
// precision at inspection distances. The inverse lives in postprocess.js.
const airDepth14='dot(eye,eye)>6400.?1.17391304*q.z-67.826087:dot(eye,eye)>1600.?1.04*q.z-7.8:1.001*q.z-.39';
const vertex=`attribute vec3 p,n;attribute vec4 c;attribute vec2 uv;
uniform vec3 eye,off;uniform float outside,spin,deploy,flip,fly13;uniform vec3 origin13;uniform vec3 hub;uniform mat3 cam;uniform vec2 size;
varying vec3 P,N;varying vec4 C;varying vec2 T;
void main(){
P=p+off;N=n;C=c;T=uv;
if(fly13>0.){
  float theta=fly13*4.8;
  mat2 roll=mat2(cos(theta),sin(theta),-sin(theta),cos(theta));
  vec3 local=p-origin13;
  local.xy=roll*local.xy;local.xz=roll*local.xz;N.xy=roll*N.xy;N.xz=roll*N.xz;
  P=origin13+local+vec3(sign(origin13.x)*3.9*fly13,fly13*(2.75-3.6*fly13),fly13*fly13*10.);
}
if(flip>.5){P.xz=off.xz-p.xz;N.xz=-N.xz;}
if(spin>0.){
 mat2 M=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
 P.xy=hub.xy+M*(P.xy-hub.xy);N.xy=M*N.xy;
}
if(deploy>0.){
 float a=deploy*1.36;
 if(abs(P.x)>2.0){float side=sign(P.x);vec2 pivot=vec2(side*5.42,-1.56);P.xy=pivot+mat2(cos(a),-side*sin(a),side*sin(a),cos(a))*(P.xy-pivot);}
 else {vec2 pivot=vec2(-2.95,P.z<-10.?-22.31:2.84);P.yz=pivot+mat2(cos(a),sin(a),-sin(a),cos(a))*(P.yz-pivot);}
 P.y+=deploy*.68;
}vec3 q=(P-eye)*cam;
gl_Position=vec4(q.xy/size,(outside>.5&&outside<2.5)?(${airDepth14}):1.00067*q.z-.05002,q.z);
}`;
const common=`precision highp float;
uniform vec3 eye;
uniform mat3 cam;
uniform vec2 size;
uniform float outside,clock,flash,torch,loss,dawn,phase,alarm,light,distort;
uniform sampler2D atlas,noiseMap,extra,lining,liveMap19;uniform float memoryCabin,landingLight;
float sat(float a){return clamp(a,0.,1.);}
float n2(vec2 p){return texture2D(noiseMap,(p+.5)/256.).r;}
float grain(){return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5;}
uniform float blink,srLamp13,xen13,impact13,breach13,heat13;
`+sunBasis+`
uniform sampler2D sunMap,skyClouds;
float square(float a){return a*a;}
float ramp(float x){return .5+.5*x;}
float fadeSpec(float ndv){return pow(1.-sat(ndv),4.);}
vec2 cloudUV(vec3 d){return vec2(atan(d.x,-d.z)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);}
vec3 cloudLight(vec3 d){
 vec4 a=texture2D(skyClouds,cloudUV(d),2.);
 vec3 air=mix(vec3(.099,.181,.267),vec3(.54,.665,.708),sat(.59+d.y));
 air+=vec3(.81,.509,.326)*exp(-abs(d.y)*13.);
 return air*(1.-a.r*.48)+vec3(.41,.51,.56)*a.g+.17*dawn;
}
float sunTest(vec3 coord,vec2 delta){
 float depth=dot(texture2D(sunMap,coord.xy+delta/2048.).rg,vec2(1.,1./255.));
 return smoothstep(-.00051,.00012,depth-coord.z);
}
float sunlight(vec3 p,vec3 N){
 vec3 q=.5+.5*projectSun(p+N*.052);q.z-=.00065;
 float sum=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sum+=sunTest(q,vec2(float(i),float(j))*1.12);
 return sum/9.;
}
vec3 shoulder(vec3 c){
 c=max(c,vec3(.0));
 return min(c,vec3(.727))+.299*(1.-exp(-max(c-.727,vec3(0.))/.299));
}
`;
const fragment=common+`
varying vec3 P,N;varying vec4 C;varying vec2 T;
void main(){
vec3 E=eye-P;float d=length(E);vec3 V=E/d;vec3 normal=dot(N,V)>0.?N:-N;
if(outside>2.5){
 // The wing is drawn in cabin coordinates. Only rays through BOTH
 // clear apertures may reach the observer. Keep the whole cabin on
 // one projection, including the flight-deck depth post-process.
 if(P.x<2.77||P.x<=eye.x)discard;
 vec2 slope=(P.yz-eye.yz)/(P.x-eye.x);
 vec2 ref=eye.yz-vec2(${windowY},${windowZ});
 float tilt=${portSlope.toFixed(7)};
 float denom=1.+tilt*slope.x;
 if(denom<=0.)discard;
 vec2 aperture0=abs(ref+slope*((2.525-eye.x-tilt*ref.x)/denom))-vec2(.091,.044);
 vec2 aperture1=abs(ref+slope*((${portOuter.toFixed(7)}-eye.x-tilt*ref.x)/denom))-vec2(.081,.027);
 if(length(max(aperture0,vec2(0.)))>.084||length(max(aperture1,vec2(0.)))>.084)discard;

}
float front=1.-smoothstep(1.95,3.1,P.z);
vec3 base=C.rgb;
if(T.y>3.)base*=texture2D(liveMap19,2.*(T-vec2(0.,3.))).rgb;else if(T.y>2.)base*=texture2D(lining,T-vec2(0.,2.)).rgb;else if(T.y>1.)base*=texture2D(extra,T-vec2(0.,1.)).rgb;
else if(T.x>0.)base*=texture2D(atlas,T).rgb;
normal=normalize(normal);
if(outside>.5){
 vec3 p=P-(outside>2.5?vec3(0.,${hull14.floor},${offset14.toFixed(5)}):vec3(0.));
 if(breach13!=0.&&p.x*breach13>1.15){
   bool big=breach13< -1.5;
   vec2 delta=abs(p.yz-(big?vec2(${leafY14.toFixed(6)},${(doorZ-offset14).toFixed(6)}):vec2(${exitY14.toFixed(6)},${(exits13[0]-offset14).toFixed(6)})))-
     (big?vec2(${(doorH/2-.11).toFixed(5)},${(doorW/2-.11).toFixed(5)}):vec2(${(hull14.height/2-.11).toFixed(5)},${(hull14.widths[0]/2-.11).toFixed(5)}));
   float rim=length(max(delta,0.))+min(max(delta.x,delta.y),0.)-.101;
   if(rim<.037){
    vec3 hole=vec3(.009,.012,.019)+.065*vec3(1.,.51,.28)*smoothstep(-.19,-.01,rim);
    hole+=vec3(.48,.19,.08)*step(.91,fract(p.z*2.))*step(.8,p.y)*step(1.61,p.y);
    gl_FragColor=vec4(mix(hole,vec3(.18,.188,.207),step(.0,rim)),1.);return;
   }
 }
 vec3 N=normal,R=reflect(-V,N);
 if(memoryCabin>.5&&T.x<0.&&base.b>base.r*1.32&&base.r>base.g*1.3)base=vec3(.81,.052,.122);
 if(p.z< -29.12&&T.x>0.&&C.a==0.){
   float cap=1.-smoothstep(-.083,.002,p.z+29.457+.114*p.y);
   vec3 enamel=mix(vec3(.864,.888,.906),vec3(.957,.965,.962),smoothstep(-1.6,.11,p.y));
   enamel=mix(enamel,vec3(.676,.685,.687),1.-smoothstep(-1.087,-1.022,p.y));
   base=mix(base,enamel,.955*cap);
 }
 float v=sat(dot(N,V)),hemi=ramp(N.y),edge=fadeSpec(v);
 float metallic=step(C.a,-.24);
 float glass=step(.51,C.a)*(1.-step(.9,C.a));
 float lambert=sat(dot(N,key)),vis=lambert>0.?sunlight(p,N):0.;
 float S=sat(dot(R,key)),s2=sat(dot(R,normalize(vec3(.59,.184,.753))));
 vec3 env=cloudLight(R);
 float horizon=exp(-abs(R.y-.006)*39.);
 float rough=n2((p.xz+p.y*vec2(.731,.338))*12.);
 vec3 specCol=mix(vec3(.83,.947,1.06),vec3(1.17,.857,.627),dawn);
 vec3 sun=specCol*vis;
 vec3 rim=vec3(1.,.511,.268);
 vec3 ambient=mix(vec3(.141,.171,.225),vec3(.272,.354,.468),hemi)+dawn*vec3(.18,.147,.115);
 float root=exp(-abs(abs(p.x)-2.87)*1.5-abs(p.y+1.28)*1.14)*smoothstep(-12.,-7.,p.z)*(1.-smoothstep(4.,10.,p.z));
 float saddle=exp(-abs(p.x)*1.1-abs(p.y-3.002)*1.22)*smoothstep(13.,19.,p.z);
 float wingShade=exp(-abs(p.z-1.42)*.49)*exp(-abs(abs(p.x)-5.1)*.136)*(1.-smoothstep(-3.,-1.,p.y));
 float insideFan=(1.-smoothstep(1.06,1.252,min(length(vec2(abs(p.x)-8.91,p.y+2.662)),length(vec2(p.x,p.y-4.52)))))*max((1.-smoothstep(1.,2.,abs(p.z+6.891))),smoothstep(17.,19.,p.z));
 float ao=1.-.405*root-.482*saddle-.55*wingShade;
 ao*=1.-insideFan*.392;
 float tailLight=exp(-.043*square(p.z-21.)-.034*square(p.y-5.45))*smoothstep(1.5,3.85,p.y);
 vec3 diffuse=ambient*ao+sun*(.585*lambert)+vec3(.41,.55,.75)*flash;
 diffuse+=vec3(.519,.427,.334)*tailLight*(1.-.75*insideFan);
 diffuse+=vec3(.358,.211,.184)*smoothstep(.0,.98,dot(N,vec3(.57,.33,.75)));
 vec3 rgb=base*diffuse;
 if(p.z< -27.7&&T.x>0.){
  float seam=p.z+29.457+.114*p.y;
  float band=1.-smoothstep(-.011,.006,seam);
  rgb=mix(rgb,rgb*vec3(.987,.983,.97)+.003,band);
  float aa=clamp(d*.00051,.004,.186);
  float line=exp(-abs(seam)/aa)*.0033/aa;
  float a=atan(p.y+.086,abs(p.x)+.0001),r=length(vec2(p.x,p.y+.086));
  float conductor=exp(-abs(sin(a*4.1))*(r+.2)/(.016+aa))*.006/aa;
  rgb*=1.-.53*line-.012*band*rough-.154*band*conductor*smoothstep(.13,.34,r);

 }
 if(p.x>7.25&&p.x<9.24&&p.z> -7.12&&p.z< -3.76&&p.y< -1.22&&p.y> -2.31){
  float soot=exp(-abs(p.y+1.79-.079*(p.z+6.))*12.)*smoothstep(-7.12,-6.6,p.z)*(1.-smoothstep(-5.08,-3.76,p.z));
  rgb*=1.-soot*(.31+.206*rough);
 }
 rgb+=env*ao*(.039+.31*edge+.129*metallic)*(1.-.78*insideFan);
 rgb+=sun*(.132*pow(S,19.)+.483*pow(S,180.)+.323*metallic*pow(S,71.));
 rgb+=rim*(.106*pow(s2,19.)+.554*pow(s2,144.))+.054*horizon*env;
 rgb+=vec3(.117,.167,.211)*exp(-square(R.y+.17)*710.)*(.14+.61*edge+.51*metallic);
 if(C.a< -1.61)rgb=base*(ambient+.46*specCol*max(N.y,0.));
 if(C.a< -2.1){
   float shade=.4+.48*hemi;
   rgb=base*shade+env*(.019+.062*edge)+specCol*.047*pow(S,52.)+.026*horizon;
 }
 if(glass>.5){
   vec2 uv=vec2(abs(p.x),p.y);
   float fleck=n2(uv*vec2(112.,91.)+p.z*.54);
   float reflection=smoothstep(-.22,.23,R.y);
   rgb=mix(vec3(.011,.029,.053),vec3(.061,.125,.193),reflection)+env*(.033+.173*edge)+specCol*pow(S,12.)*.32;
   rgb+=vec3(.48,.235,.056)*exp(-abs(p.y-1.01)*9.)*(.09+.44*fleck)*step(p.z,-24.);
   rgb+=vec3(.067,.104,.119)*horizon;
   rgb+=vec3(.014,.028,.045)*smoothstep(.88,1.56,p.y);
   float seat=1.-smoothstep(.165,.233,length((vec2(abs(p.x),p.y)-vec2(.577,1.199))*vec2(1.,1.39)));
   rgb*=.925+.048*fleck-.22*seat*step(p.z,-27.);
   rgb+=vec3(.026,.022,.018)*smoothstep(.15,.96,edge);
 }
 rgb+=base*vec3(.97,.075,.016)*exp(-length(p-vec3(0.,3.1,-7.8))*1.5)*step(.87,sin(clock*5.1))*blink;
 rgb+=landingLight*vec3(.215,.156,.094)*exp(-abs(abs(p.x)-2.92)*1.04-abs(p.z+5.45)*.51-abs(p.y+.71)*1.51);
 rgb*=.991+.015*rough;
 float inTube=(1.-smoothstep(1.175,1.245,length(vec2(p.x,p.y-4.52))))*smoothstep(17.09,18.36,p.z)*(1.-smoothstep(25.5,26.,p.z));
 rgb*=1.-inTube*.797;
 if(C.a>1.05){
   // The unlit reflector still picks up the sky. Only the deployed lamp casts a bloom.
   vec3 reflector=vec3(.118,.137,.158)+.27*env+.27*sun*pow(S,17.)+edge*.083;
   rgb=mix(reflector,base*1.83,landingLight);
 }else if(C.a>.89)rgb=base*1.7;
 rgb=mix(rgb,vec3(.251,.38,.483),1.-exp(-d*.00079));
 if(heat13>.01){
  float r=length(p-vec3(8.91,-2.34,-4.6));
  rgb+=vec3(1.4,.263,.021)*heat13*(.68+.32*sin(clock*18.+p.z)) * exp(-.54*r);
  rgb*=1.-.63*exp(-.65*r);
 }
 rgb+=vec3(.09,.23,.194)*xen13*(.4+.5*hemi);
 gl_FragColor=vec4(shoulder(rgb)+grain()*.0058,1.);return;
}

// Analytic reflection in the lavatory. In the glass the vacant plate
// and retracted bolt persist even after the real latch has moved.
if(abs(C.a+3.626)<.002){
 vec2 a=P.zy+(P.zy-eye.zy)*(1.32/max(.08,eye.x-P.x));
 vec2 p=a-vec2(5.37,1.377);
 float stain=n2(P.zy*34.)*.055+n2(P.zy*132.)*.012;
 vec3 mirror=vec3(.42,.523,.542)*(.93+.22*a.y-.24*abs(p.x));
 if(abs(p.x)>.488)mirror*=.62;
 if(abs(abs(p.x)-.489)<.016)mirror*=.35;
 if(abs(p.x+.295)<.05&&abs(p.y+.348)<.13)mirror*=.38;
 if(abs(p.x)<.27&&abs(p.y-.112)<.044)mirror=texture2D(atlas,(vec2(1295.5,2036.)+vec2(p.x/.54,-(p.y-.112)/.088)*vec2(162.,22.))/2048.).rgb;
 if(abs(p.x)<.151&&abs(p.y+.159)<.085)mirror*=.52;
 if(abs(p.x)<.125&&abs(p.y+.2)<.026)mirror*=.26;
 if(abs(p.x+.083)<.034&&abs(p.y+.2)<.023)mirror=vec3(.65,.67,.64);
 if(abs(p.x)<.117&&abs(p.y)<.051)mirror*=.29;
 if(abs(p.x)<.105&&abs(p.y)<.041)mirror=texture2D(atlas,(vec2(768.,538.)+vec2(p.x/.21,-p.y/.082)*vec2(164.,70.))/2048.).rgb;
 float mist=.09+.32*smoothstep(.24,.37,length((P.zy-vec2(5.138,1.58))*vec2(.8,1.)))+stain;
 mirror=mix(mirror,vec3(.47,.602,.64)+stain,mist);
 gl_FragColor=vec4(mirror*clamp(light,.72,1.12)+grain()*.014,1.);return;
}
float ax=abs(P.x),ny=normal.y;
vec3 N=normal,R=reflect(-V,N);
float nv=sat(dot(N,V)),fres=fadeSpec(nv);
float memory=memoryCabin*step(2.79,P.z);
float aisle=memory>.5?abs(ax-1.38):ax;
float grit=n2(vec2(P.x+P.y,P.z-P.y)*82.)-.5;
float foil=n2(vec2(P.x-P.y*.81,P.z+P.y*.32)*14.);
float pulse=.871+.122*sin(clock*2.3+P.z*.25);
float dist=length(eye-P);
float cone=dot(-V,cam[2]);
float hand=(.12*smoothstep(.773,.962,cone)+smoothstep(.914,.982,cone)+.12*smoothstep(.982,.998,cone))*torch/(1.13+d*d*.077);
float ambientOcclusion=.58+.42*smoothstep(.0,.54,P.y);
vec3 rgb=vec3(0.);
if(P.z<2.825){
 vec3 L=vec3(sign(P.x)*.684,1.805,-.21)-P;
 float lamp=1./(1.+dot(L,L)*.91);
 vec3 u=normalize(L);
 float deskLight=exp(-abs(P.y-1.052)*8.2-abs(P.z+.523)*3.37);
 float lower=exp(-abs(P.y-.781)*3.66-abs(P.z+.27)*2.12);
 float glareshield=1.-.46*exp(-abs(P.y-1.089)*32.)*smoothstep(-.4,.42,-P.z);
 float moonLit=max(.08,dot(N,normalize(vec3(-.5,.24,-1.))));
 float ceilingGlow=exp(-square((P.y-1.846)*5.41)-square((P.z+.012)*1.89));
 vec3 warmKey=vec3(1.,.658,.351);
 vec3 lightRGB=vec3(.153,.173,.224)+vec3(.135,.165,.224)*ramp(ny);
 lightRGB+=vec3(.085,.126,.21)*moonLit*(.51+flash*4.+dawn*2.);
 lightRGB+=warmKey*(lamp*(.18+.68*max(0.,dot(N,u)))+.28*ceilingGlow);
 lightRGB+=warmKey*(.61*deskLight+.14*exp(-ax*1.18));
 lightRGB+=vec3(.074,.296,.295)*lower;
 lightRGB=mix(lightRGB,vec3(.738,.108,.035)*pulse,.58*alarm);
 rgb=base*lightRGB*ambientOcclusion*light*glareshield;
 rgb+=lamp*warmKey*.198*pow(sat(dot(R,u)),18.)+vec3(.092,.159,.212)*fres;
 rgb+=vec3(.145,.189,.211)*pow(sat(dot(R,normalize(vec3(-.47,.53,-.69)))),16.)*(.34+dawn+flash);
 if(T.y>3.&&T.y<3.25)rgb+=vec3(.043,.101,.142)*fres;
}else{
 float service=1.-smoothstep(7.15,7.67,P.z);
 float nearFloor=1.-smoothstep(.036,.147,P.y);
 float row=floor((P.z-4.22)/2.228+.5),z=P.z-4.22-2.228*row;
 vec3 warm=vec3(1.,.473,.169);
 vec3 cool=vec3(.569,.825,.976);
 float wet=0.,sheen=0.;
 vec3 lamps=vec3(0.),spec=vec3(0.);
 if(memory<.5){
  vec3 fill=vec3(.111,.151,.181)+.124*cool*ramp(ny);
  float splash=exp(-square((ax-.424)*4.2))*(1.-smoothstep(1.99,2.34,P.y));
  float trench=1.-.71*smoothstep(.284,.441,ax)*nearFloor*(1.-service);
  float reflection=0.;
  for(int i=-1;i<=1;i++){
   float j=row+float(i);
   float e=mod(j,5.);
   float emergency=step(abs(e-3.),.1);
   float power=mix(1.,.029,step(abs(e),.1)*step(2.,j)*step(j,17.));
   float a=z-float(i)*2.228;
   vec3 delta=vec3(.443-ax,2.588-P.y,-sign(a)*max(abs(a)-.4,0.));
   vec3 L=normalize(delta*vec3(sign(P.x),1.,1.));
   float incidence=sat(dot(N,L));
   float strength=1./(.44+dot(delta,delta)*.59);
   // The furthest lamp leaves the three-lamp neighbourhood at a
   // half-bay. Fade it continuously instead of cutting across 06R.
   power*=1.-smoothstep(2.228,3.342,abs(a));
   vec3 tint=mix(cool,warm,emergency*.86);
   float hood=.23+.77*smoothstep(-.086,.451,delta.y);
   lamps+=tint*(.211+.981*incidence)*strength*hood*power;
   if(i==0||a*a<4.)spec+=tint*power*pow(sat(dot(R,L)),37.)*.127*strength;
   if(R.y>.01&&nearFloor>.01){
    vec2 q=P.xz+R.xz*(2.593-P.y)/R.y;
    float strip=abs(abs(q.x)-.443);
    float rz=abs(q.y-4.22-j*2.228);
    reflection+=power*exp(-strip*11.-max(rz-.63,0.)*2.64);
   }
  }
  vec3 serviceGlow=vec3(.454,.251,.107)*exp(-abs(ax-.83)*1.73-abs(P.y-2.05)*1.45);
  serviceGlow+=vec3(.71,.44,.238)*exp(-length(vec3(P.x-1.238,P.y-1.932,min(abs(P.z-5.088),abs(P.z-6.378))))*1.42);
  serviceGlow+=vec3(.35,.57,.63)*exp(-length(P-vec3(-1.947,1.88,5.13))*1.433);
  serviceGlow+=vec3(.51,.396,.209)*exp(-length(P-vec3(-.859,1.47,6.74))*2.62);
  lamps+=service*(serviceGlow+.039);
  lamps+=vec3(.087,.28,.439)*exp(-length(P-vec3(2.614,${windowY},${windowZ}))*1.192)*(.94+dawn+flash);
  float doorway=exp(-abs(P.z-${doorZ})*.951-abs(P.x+2.226)*.917);
  lamps+=warm*.217*doorway+vec3(.178,.206,.19)*exp(-length(P-vec3(-1.828,2.168,${doorZ}))*1.68);
  float pools=.76+.24*smoothstep(.03,.732,abs(z));
  float softShadow=mix(1.,pools,.27+.63*splash);
  ambientOcclusion=trench*softShadow*(.698+.302*smoothstep(.018,.38,P.y));
  fill+=vec3(.087,.039,.015)*exp(-square((P.z-7.4)*.98));
  rgb=base*(fill+lamps*(.857+.129*foil))*ambientOcclusion;
  rgb+=spec+nearFloor*cool*reflection*(.031+.155*fres)*(.43+foil)*trench;
  rgb+=warm*exp(-abs(P.z-47.956)*1.45-abs(P.x)*1.14)*.091;
  rgb+=.092*fres*cool;
  if(C.a<-.17)rgb+=cool*pow(sat(dot(normalize(vec3(-sign(P.x)*.5,.614,.4)),R)),14.)*.093;
 }else{
  float uplight=exp(-square((P.y-2.289)*4.91))*exp(-square((ax-1.314)*2.21));
  float valance=exp(-abs(P.y-1.695)*5.9-abs(ax-2.245)*2.93);
  float w=mod(P.z-4.66+.3175,.635)-.3175;
  vec3 dir=vec3(sign(P.x)*2.393,1.115,P.z-w)-P;
  float skyLit=exp(-abs(dir.x)*1.25-abs(dir.y)*1.87-abs(w)*1.97)*(.312+.72*sat(dot(normal,normalize(dir))));
  float stripe=mod(P.z-3.965+.692,1.383)-.692;
  float entry=exp(-abs(P.z-${exits13[1].toFixed(6)})*1.046)+exp(-abs(P.z-${exits13[2].toFixed(6)})*1.098)+exp(-abs(P.z-${exits13[0].toFixed(6)})*1.1)+exp(-abs(P.z-${exits13[3].toFixed(6)})*1.09);
  float angle=sat(dot(N,normalize(vec3(sign(P.x)*1.352-P.x,2.241-P.y,-stripe))));
  vec3 read=vec3(1.,.675,.343);
  vec3 ceiling=vec3(.13,.146,.184)+read*(.11+.221*angle+.613*uplight+.616*valance);
  ceiling+=vec3(.62,.147,.05)*entry*exp(-abs(P.y-2.09)*1.151);
  ceiling+=vec3(.24,.466,.718)*skyLit*(1.26+flash*1.879);
  float warmSpots=.711+.38*cos(P.z*1.646)+.24*cos(P.z*.691);
  ceiling+=vec3(.168,.26,.422)*ramp(ny)*(.56+.388*cos(P.z*.884));
  ceiling+=read*.098*exp(-abs(aisle)*1.629);
  float occl=.502+.498*smoothstep(.084,.887,P.y);
  rgb=base*ceiling*occl*(.623+.389*warmSpots);
  rgb+=vec3(.095,.133,.186)*fres*occl+read*.068*pow(angle,17.)*warmSpots;
  if(C.a< -1.1){
   float cloud=n2(vec2(P.z*15.+clock*.45,P.y*31.));
   rgb=vec3(.021,.071,.128)+vec3(.21,.389,.591)*exp(-abs(P.y-1.115)*8.1)*(.55+.37*cloud+flash);
  }
 }
 if(memory>.5&&srLamp13!=0.){
   if(srLamp13>1.5)rgb=mix(rgb,vec3(.78,.96,1.12)*dot(rgb,vec3(.38,.47,.15)),.71);
   else{
    float dark=step(.0,srLamp13*P.x);
    float chase=.5+.5*sin(P.z*.88+sign(P.x)*clock*1.4);
    rgb*=1.-.61*dark;
    rgb+=vec3(.37,.264,.138)*(1.-dark)*(.48+.52*chase)*exp(-abs(ax-1.41)*4.4);
   }
 }
 float alert=alarm*(memory>.5?(srLamp13>1.5?.02:.238):.827);
 rgb=mix(rgb,rgb*vec3(1.01,.26,.18)+base*vec3(.611,.072,.018)*pulse,alert);
 rgb*=light;
}
rgb*=.997+.074*grit;
if(C.a<-.59&&C.a> -1.1){
 float nap=n2(vec2(P.x+P.z*.37,P.y+P.z)*632.)-.5;
 rgb*=.96+.103*grit+.144*nap;
 rgb+=base*.033*pow(1.-nv,2.);
}
// Two shielded panel lamps wash the MIP and the curved throttle quadrant.
if(P.z<.7&&P.y<1.32){
 vec3 dp=(vec3(abs(P.x),P.y,P.z)-vec3(.34,1.035,-.544))*vec3(2.18,3.9,3.25);
 vec3 dq=(P-vec3(.0,.621,-.004))*vec3(3.8,5.1,2.7);
 vec3 da=(vec3(abs(P.x),P.y,P.z)-vec3(.805,1.024,-.588))*vec3(3.92,6.1,4.1);
 float spill=exp(-dot(dp,dp))*.74+exp(-dot(dq,dq))*.78+exp(-dot(da,da))*.36;
 rgb+=(base+.067)*vec3(.97,.635,.326)*spill*mix(light,1.,.25)*sat(dot(normal,normalize(vec3(.04,1.,.68)))+.17);
}
float emissive=clamp(C.a,0.,1.);
float ePow=C.a>1.?clamp(light*.897+.112,.155,1.):1.;
rgb=mix(rgb,base*max(1.,C.a)*ePow,emissive);
rgb+=hand*(base+.087)*vec3(.978,.916,.75)*max(nv,.377)*1.491*(1.-emissive*.872);
float fog=1.-exp(-d*d*(.00127+loss*.0021));
vec3 deep=mix(vec3(.027,.052,.068),vec3(.098,.033,.025),alarm);
rgb=mix(shoulder(rgb),deep,fog*.981);
rgb+=vec3(.06,.19,.13)*xen13*sat(1.-P.z*.33)*(.61+.27*sin(clock*.8));
rgb+=grain()*.0075;
gl_FragColor=vec4(rgb,1.);

}`;
const skyvertex=`attribute vec2 p;varying vec2 pos;
void main(){pos=p;gl_Position=vec4(p,.99999,1.);}`;
const skyfragment=common+`
uniform mat3 glassCam;
uniform vec3 stripCam17;
uniform float runway17,drift17;
varying vec2 pos;
float fb(vec2 p){
float v=0.,a=.53;
for(int i=0;i<6;i++){v+=a*n2(p);p=mat2(1.7,1.19,-1.19,1.7)*p+vec2(6.3,1.1);a*=.493;}return v;}
void main(){
vec3 dir=normalize(cam*vec3(pos*size,1.));vec3 v=dir;
float bank=sin(clock*.14)*.013+distort;
v.xy=mat2(cos(bank),-sin(bank),sin(bank),cos(bank))*v.xy;
float h=v.y+.045+.003*sin(clock*.24);
vec3 vec=normalize(v+vec3(0.,.045,0.));
vec3 moon=normalize(vec3(-.435,.203,-.889));
float ds=length(vec-moon);
float night=1.-dawn;
vec2 p=v.xz/(abs(h)+.055);p+=vec2(.006,-.025)*clock;
vec2 panel=cloudUV(vec);
float swirl=fb(vec.xz*6.+vec.y*11.+vec2(0.,clock*.022));
vec3 drift=normalize(vec+vec3(.014*sin(clock*.05),.0017*sin(clock*.35+v.x),-.126*sin(clock*.068))*abs(h)+.009*(swirl-.5));
vec2 cuv=cloudUV(drift);
vec4 deck=mix(texture2D(skyClouds,cuv,.37),texture2D(skyClouds,vec2(fract(cuv.x+.5)-.5,cuv.y),.37),smoothstep(.32,.41,abs(cuv.x-.5)));
float a=abs(h),haze=exp(-a*8.);
vec3 deep=mix(vec3(.007,.017,.048),vec3(.052,.172,.293),dawn);
vec3 horizon=mix(vec3(.158,.269,.372),vec3(.826,.587,.431),dawn);
vec3 azimuth=mix(vec3(.581,.348,.235),vec3(1.,.761,.496),dawn);
float rift=smoothstep(.29,.818,swirl);
vec3 col=mix(deep,horizon,sat(exp(-a*6.949)+.11*haze));
float localSky=fb(vec.xz*3.15+vec.y*1.61);
col+=azimuth*exp(-a*37.)*(.096+.57*dawn)*(.18+1.52*rift);
vec2 cell=panel*vec2(4912.,2608.);
float stars=n2(floor(cell));vec2 deltaStar=fract(cell)-.5;
float starfall=exp(-dot(deltaStar,deltaStar)*29.);
col+=vec3(.54,.578,.623)*step(.998,stars)*starfall*smoothstep(.096,.39,h)*night;

vec3 ice=mix(vec3(.664,.821,.978),vec3(1.,.699,.392),dawn);
col+=ice*(.588/(1.+ds*ds*172.)+.184/(1.+ds*ds*9.)+1.-smoothstep(.012,.014,ds));
float den=deck.r,lit=deck.g;
float fine=fb(vec.xz*75.+vec.y*42.+clock*.015)-.53;
float streak=fb(vec.xz*vec2(5.2,6.9)+vec.y*42.+swirl*.5+clock*.014);
vec3 shade=mix(vec3(.014,.029,.062),vec3(.077,.115,.172),dawn);
vec3 edge=mix(vec3(.16,.233,.311),vec3(.512,.369,.269),dawn);
float lighten=.394+.358*localSky+fine*.66+swirl*.519;
vec3 cloud=shade*den+edge*lit*lighten;
cloud+=ice*(lit*.46+den*.071)/(1.+13.*ds*ds);
cloud+=horizon*deck.b*.36+vec3(.138,.213,.241)*max(fine,0.)*.29*den;
cloud+=azimuth*(den*.23+lit*.77)*(.036+.307*dawn)*exp(-a*3.97)*(.28+1.9*rift);
cloud+=edge*deck.a*(.39+fine*.69);
float mass=smoothstep(.011,.137,a)*(h<0.?1.:.69+.257*rift);
if(h<0.){
 vec3 sea=mix(vec3(.006,.019,.043),vec3(.129,.194,.267),dawn);
 float sw=fb(p*vec2(22.,37.));
 vec3 water=sea+ice*(.029+.067*exp(-abs(vec.x+.468)*14.))*sw;
 col=mix(col,water,smoothstep(.018,.139,a));
 float city=step(.998,n2(floor(p*vec2(329.,341.))))*smoothstep(.42,.66,streak);
 col+=vec3(.472,.25,.129)*city*smoothstep(.051,.179,a);
}
col=mix(col,col*(1.-den)+cloud,mass);
col+=vec3(.067,.092,.121)*exp(-a*35.)*(.61+.79*rift);
float mist=smoothstep(.41,.733,streak)*(.564+.3*swirl);
col=mix(col,mix(vec3(.019,.035,.078),vec3(.215,.233,.294),dawn),.72*mist*exp(-a*3.116));
col+=vec3(.195,.377,.648)*flash*(.46+den*.629+lit*1.14);
if(flash>.066){
 float spread=mod(floor(clock*.048),2.)<1.?-.81:.343;
 float line=vec.x-spread-.116*h+.039*(fb(vec2(4.,h*20.))-.51)+.023*(fb(vec2(11.,h*103.))-.55);
 float burst=smoothstep(-.15,.13,h)*(1.-smoothstep(.14,.42,h));
 col+=vec3(.46,.687,1.)*burst*flash*(exp(-abs(line)*19.)+.69*exp(-abs(line)*97.)+2.*exp(-abs(line)*478.));
}

if(phase>.01&&h<0.&&v.z<0.){
 float scale=max(.001,-h)*(.3+phase*1.85);
 float t=abs(v.x)/scale;
 float l=fract(1./scale+clock*1.9);
 vec3 runway=mix(vec3(.018,.022,.035),vec3(.105,.11,.12),step(t,.64));
 runway+=vec3(1.,.87,.56)*smoothstep(.66,.99,l)*(1.-smoothstep(.02,.096,abs(t-.6)));
 runway+=vec3(.89)*step(t,.017)*step(.45,l);
 col=mix(col,runway,phase);
}

if(outside<.5){
 vec3 paneDir=normalize(glassCam*vec3(pos*size,1.));
 float rain=n2(floor((paneDir.xy+vec2(.013,-.26)*clock+paneDir.z*.31)*vec2(490.,55.)));
 vec2 pane=paneDir.xy/(.84+abs(paneDir.z)*.43);
 float fine=n2(pane*vec2(128.,73.)+vec2(.05,-.25)*clock);
 float droplet=smoothstep(.866,.984,fine)*(.15+.85*n2(floor(pane*18.)));
 col+=.09*step(.991,rain)*night+vec3(.145,.18,.213)*droplet*night*(.6+.45*flash);
 float ghost=n2(floor((pane+eye.xy*.029)*vec2(100.,34.)));
 float reflectPanel=exp(-144.*(pane.y-.048)*(pane.y-.048))*step(.86,ghost)*smoothstep(.42,.81,abs(paneDir.z));
 col+=vec3(.059,.036,.015)*reflectPanel*night;
}
// Wet runway in world space. Local marks pass under the gear at a continuous
// rate across cuts. The wheel contact plane and the film use the same pose.
if(runway17>0.){
 float t=runway17;
 float haze=smoothstep(-.12,.12,dir.y);
 vec3 mist=vec3(.32,.397,.49);
 col=mix(mist,col,haze*.85);
 float az=atan(dir.x,-dir.z);
 float horizon=.007+.052*n2(vec2(floor(az*109.),21.));
 float lights=step(.87,n2(floor(vec2(az*224.,dir.y*133.))));
 if(dir.y>-.012&&dir.y<horizon)col=mix(col,vec3(.089,.116,.157)+lights*vec3(.51,.298,.135),.66);
 if(dir.y<-.001){
  vec2 p=stripCam17.xz+dir.xz*stripCam17.y/(-dir.y);
  float x=abs(p.x),s=p.y-68.*t+1.4*t*t;
  float far17=length(p-stripCam17.xz);
  float noise17=n2(vec2(2.63*p.x,.15*s))*.57+n2(vec2(.47*p.x,.047*s))*.43;
  float dashes=1.-smoothstep(14.7,15.3,abs(mod(s,50.)-25.));
  float stripe=(1.-smoothstep(.4,.52,x))*dashes+1.-smoothstep(.16,.21,abs(x-22.3));
  stripe+=step(6.4,x)*step(x,9.74)*(1.-smoothstep(9.8,10.2,abs(mod(s+37.,151.)-75.)));
  vec3 bitumen=vec3(.072,.094,.119)*(.73+noise17*.54);
  bitumen*=1.-.46*exp(-abs(x-5.3)*.83);
  bitumen+=.46*stripe*vec3(.88,.91,.89);
  vec3 ground=mix(bitumen,vec3(.052,.079,.062)*(.56+noise17),smoothstep(23.92,24.16,x));
  float edge=length(vec2(x-23.,abs(mod(s,25.)-12.5)));
  float centre=length(vec2(x,abs(mod(s+5.,15.)-7.5)));
  float lamp=min(centre,edge);
  float lobe=exp(-min(abs(x-23.),x)*1.73);
  float mirror=pow(1.+dir.y,5.);
  ground=mix(ground,mist,(.12+mirror*.36)*(.58+noise17*.59));
  ground+=vec3(1.28,.94,.52)*(1.63*exp(-lamp*3.)+.13*lobe*mirror);
  ground*=1.-.57*exp(-pow(abs(p.x)*.159,2.)-pow(abs(p.y+2.)*.045,2.))*(.94+.06*noise17);
  col=mix(ground,mist,.82*smoothstep(59.,720.,far17));
 }
}
if(impact13>.5&&dir.y<0.){
 vec2 surf=dir.xz/max(.022,-dir.y)*vec2(13.,46.);
 float swell=fb(surf+vec2(clock*1.3,-clock*4.7));
 float chop=n2(surf*3.3+vec2(clock*2.7,clock*7.));
 float peak=smoothstep(.635,.845,swell*.83+chop*.17);
 float lane=exp(-3.95*abs(dir.x-.23+.24*(swell-.45)));
 vec3 sea=vec3(.019,.049,.079)+vec3(.053,.12,.16)*swell
          +vec3(.48,.66,.83)*peak*(.35+lane)+lane*chop*vec3(.119,.177,.199);
 col=mix(col,sea,smoothstep(.002,.089,-dir.y));
}
if(xen13>.001){
 vec2 arg=vec2(atan(dir.x,-dir.z),asin(clamp(dir.y,-1.,1.)));
 float bands=fb(arg*vec2(4.,13.)+vec2(.031*clock,.5*sin(.1*clock)));
 float corona=length(dir-normalize(vec3(.3,.202,-.95)));
 vec3 hazeX=mix(vec3(.026,.04,.105),vec3(.031,.664,.513),smoothstep(.22,.83,bands));
 hazeX+=vec3(1.29,.472,.137)*exp(-abs(corona-.145)*28.);
 hazeX*=.1+.9*smoothstep(.139,.145,corona);
 hazeX+=vec3(.155,.265,.12)*exp(-abs(arg.y+.1)*5.)+vec3(.76,.83,.52)*step(.993,n2(floor(arg*490.)));
 for(int j=0;j<3;j++){
  float f=float(j);vec2 cell=arg*vec2(2.4+f*1.9,3.8+1.2*f)+vec2(.06*clock*(f-1.),.051*sin(clock*.34+f));
  float seed=n2(floor(cell)+f*43.);
  vec2 st=fract(cell)-.5;
  st.x+=.042*seed+.053*(bands-.5)+.031*sin(st.y*24.+seed*98.);
  float r=(.074+.28*seed)*max(.0,1.-abs(st.x)*(4.8+sin(st.y*31.)*1.4));
  float crags=fb(st*11.+seed);
  float shard=min(.051+bands*.16-st.y,st.y+r-.104*crags)-.036*sin(st.x*14.+seed*10.);
  shard-=.036*crags;
  if(seed>.67&&abs(st.x)<.192&&shard>0.)hazeX=mix(hazeX,vec3(.017,.036,.05)+vec3(.13,.24,.16)*crags*crags+vec3(.37,.142,.051)*exp(-shard*55.),.84);
 }
 float polar=1.-smoothstep(2.74,3.14159,abs(arg.x));
 float vapor=bands;if(polar<1.)vapor=fb(dir.yx*vec2(5.,7.)+vec2(.04*clock,.05*sin(clock*.39)));
 hazeX=mix(mix(vec3(.013,.059,.098),vec3(.09,.585,.469),vapor),hazeX,polar);
 // The seam opens from the clouds and passes over the aircraft.
 float tide=arg.y+.12*sin(arg.x*3.+clock*.6)+.145*(mix(vapor,bands,polar)-.46);
 if(xen13<.999){
  float edge=tide+(xen13-.5)*3.95;
  float reveal=smoothstep(-.36,.36,edge);
  float tear=exp(-abs(edge)*24.)*(.55+.95*bands);
  col=mix(col,hazeX,reveal)+vec3(.42,1.14,.78)*tear;
 }else col=hazeX;
 if(drift17>0.){
  float ghostSea=dot(dir,normalize(vec3(.73*sin(clock*.57),1.,.16)));
  float lights=pow(max(0.,cos(arg.x*44.)),26.)*exp(-abs(ghostSea)*157.);
  col+=drift17*(vec3(.31,.64,.72)*exp(-abs(ghostSea)*29.)+vec3(1.6,.88,.42)*lights);
 }
}
gl_FragColor=vec4(shoulder(col)+grain()*.012,1.);
}`;
