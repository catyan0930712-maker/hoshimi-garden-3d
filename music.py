"""星见庭 · 银杏落在星图上  |  original procedural score and sound design.
Python 3 + NumPy. Writes the 48 kHz stereo master in the current directory.
"""
import wave, numpy as np
from math import pi
S=48000
rng=np.random.default_rng(928)
mix=np.zeros((S*90,2),np.float64)
def timeline(sec):return np.arange(round(S*sec))/S
def put(at,y,pan=0):
 i=round(at*S)
 if i<0:y=y[-i:];i=0
 n=min(len(y),len(mix)-i)
 if n>0:mix[i:i+n]+=y[:n,None]*np.sqrt([.5-.47*pan,.5+.47*pan])
def freq(m):return 440*2**((m-69)/12)
def fade(t,d,a=.01,b=.2):return np.minimum(1,t/a)*np.clip((d-t)/b,0,1)
def note(at,m,d=1,v=1,pan=0):
 f=freq(m);length=d+1.7;t=timeline(length);y=np.zeros_like(t)
 # Two imperfectly tuned strings and a softer, slightly sharp upper register.
 decay=1.72*(261/f)**.30
 for k,level in enumerate([1,.49,.29,.125,.072,.031,.022,.012,.006],1):
  a=2*pi*f*k*(1+.000054*k*k)*t
  env=np.exp(-t*(1+.36*(k-1))/decay)
  y+=level*env*(.60*np.sin(a)+.40*np.sin(a*1.0014+.13*k))
 y*=np.minimum(1,t/.007)*np.exp(-np.maximum(0,t-d)*4.2)*fade(t,length,.005,.28)
 y+=.063*rng.normal(size=len(t))*np.exp(-t*124)*np.minimum(1,t/.002)
 put(at,.089*v*y,pan)
def glass(at,m,v,pan=0):
 t=timeline(4.7);f=freq(m);a=2*pi*f*t
 y=sum(k*np.sin(a*r)*np.exp(-t*b) for k,r,b in [(1,1,1.53),(.32,2.006,2.61),(.11,2.74,4.25),(.13,4.13,5.7),(.13,1.002,1.2)])
 put(at,.047*v*y*fade(t,4.7,.006,.32),pan)
def bow(at,m,d,v,pan):
 t=timeline(d);f=freq(m);y=np.zeros_like(t)
 for k in range(4):
  phase=2*pi*rng.random();p=2*pi*f*(1+(k-1.5)*.0022)*t+.055*np.sin(2*pi*(4.6+k*.15)*t+phase)+phase
  y+=(np.sin(p)+.29*np.sin(2*p)+.16*np.sin(3*p)+.063*np.sin(4*p))/3
 y*=np.sin(pi*np.clip(t/d,0,1))**.85*(.94+.06*np.sin(t*4+phase))
 put(at,.032*v*y,pan)
# Four beats per bar. The high line leaves room for birds and the glass bell.
harm={'D':[38,45,54,61,64,69],'A':[33,45,52,59,61,69],'G':[31,43,50,57,59,66],'B':[35,42,50,57,62,66],'F':[30,42,49,57,61,64],'E':[40,47,55,59,62,66],'S':[33,45,52,55,62,64],'T':[38,45,54,57,62,66]}
changes='D G B A G D E S D G F B E A G D B F G S D G F B E S G A T T'.split()
mel=[
 [(1,69,1),(2.5,74,.5),(3,76,1)],
 [(0,78,2),(2.5,76,.5),(3,74,1)],
 [(0,73,1),(1,71,2),(3.5,69,.5)],
 [(0,76,2.7)],
 [(0,74,1.5),(1.5,71,.5),(2,69,1.7)],
 [(0,66,2),(2.5,69,.5),(3,74,.9)],
 [(0,76,1),(1.5,74,.5),(2,71,1.5)],
 [(0,69,2.2),(3,64,.72)],
 [(0,66,1.4),(1.5,69,.5),(2,74,1.6)],
 [(0,78,1.7),(2,81,1),(3,78,.8)],
 [(0,76,2.5),(3,73,.88)],
 [(0,74,1.5),(1.5,76,.5),(2,78,1.6)],
 [(0,79,1),(1,78,.75),(2,74,1.5)],
 [(0,76,2.3),(3,69,.9)],
 [(0,71,1.4),(1.5,74,.5),(2,78,1.4)],
 [(0,76,1),(1,74,2.1)],
 [(0,69,1.45),(2,66,1.45)],
 [(0,64,1.6),(2.5,69,1.1)],
 [(0,71,1.7),(2,74,1.6)],
 [(0,76,2),(2.5,78,.5),(3,81,.6)],
 [(.53,86,2.9)],
 [(0,81,1.55),(2,78,1),(3,76,.8)],
 [(0,73,1.5),(2,69,1.7)],
 [(0,71,1.4),(1.5,73,.5),(2,74,1.8)],
 [(0,76,1),(1.5,74,.5),(2,71,1.6)],
 [(0,69,2.8),(3,64,.8)],
 [(0,66,1.25),(1.5,69,.5),(2,74,1.6)],
 [(0,76,1.5),(1.5,81,.5),(2,78,1),(3,76,.87)],
 [(0,74,3.2)],[]]
for i,key in enumerate(changes):
 base=3*i+.01;ch=harm[key];strength=.77 if 15<=i<20 else 1
 if i<29:
  note(base,ch[0]+12,2.45,.67*strength,-.21)
  pattern=[(0,2),(.5,3),(1,4),(2,3),(2.5,4),(3.5,3)] if i%2==0 else [(0,2),(1,3),(1.5,4),(2.5,5),(3,3)]
  if i in [0,7,15,16,17,18,19,20,28]:pattern=pattern[:3]
  for j,(b,k) in enumerate(pattern):note(base+b*.75+rng.uniform(.008,.035),ch[k],1.44,.38*strength*(1-.035*j),-.35+.12*k)
  for k,p in [(0,-.28),(2,.33),(4,-.44)]:
   if i>=2:bow(base-.47,ch[k]+(12 if k==0 else 0),4.3,(.87 if i in range(8,15) or i>=20 else .46)*strength,p)
 for j,(b,m,d) in enumerate(mel[i]):
  note(base+b*.75+.035+.018*np.sin(i*2+j),m,d*.75+.21,.92 if j==0 else .79,.09)
  if i in [1,5,9,11,14,18,20,26,28] and not j:glass(base+b*.75+.076,m+12,.18,-.21)
for j,m in enumerate([62,69,74,78,81,86]):glass(60.16+.052*j,m,.55,-.6+.21*j)
for j,m in enumerate([78,74,69]):glass(61.24+.31*j,m,.22,.46-j*.33)
for j,m in enumerate([57,62,66,69,76]):note(86.53+.102*j,m,2.35,.36,.22)
for at in [13.83,43.84,73.86]:
 for dt,m,v in [(0,88,.31),(.18,95,.23),(.87,88,.18)]:glass(at+dt,m,v*(1 if at>40 else .47),-.46)
# Short, decorrelated room reflections and a quiet tail.
def convolve(a,h):
 n=1<<19;step=n-len(h)+1;out=np.zeros(len(a)+n);H=np.fft.rfft(h,n)
 for i in range(0,len(a),step):out[i:i+n]+=np.fft.irfft(np.fft.rfft(a[i:i+step],n)*H,n)
 return out[:len(a)]
dry=mix.mean(axis=1).copy()
for ch in range(2):
 t=timeline(2.9);h=rng.normal(size=len(t))*np.exp(-t*2.9)*np.minimum(t/.048,1);h[:1100]=0;h*=.25/np.linalg.norm(h)
 for dt,v in [(.052,.083),(.107,.068),(.185,.059),(.38,.036)]:h[round((dt+ch*.011)*S)]+=v
 mix[:,ch]+=convolve(dry,h)
# Stream, soft gusts, distant sparrows, and the bamboo water clock.
t=timeline(90)
def bed(rate):
 n=int(90*rate)+2;return np.interp(t,np.arange(n)/rate,rng.normal(size=n))
for side in [-1,1]:
 gust=sum(np.exp(-((t-c)/2)**2) for c in [12.8,42.8,72.8]);stream=sum(np.exp(-((t-c)/4)**2) for c in [17,25,34])
 put(0,(.00092*bed(430)+.00045*bed(3800))*(.7+gust*1.9+.14*np.sin(t*.91+side)),side*.84)
 put(0,(.00049*bed(11200)+.0006*bed(2300))*(.36+stream*2.6),side*.71)
for at in [2.6,9.3,16.4,24.2,41.1,70.4,79.1,84.8]:
 pan=rng.uniform(-.75,.75)
 for j in range(3):
  u=timeline(.128);f=rng.uniform(2320,3140);y=np.sin(2*pi*(f*u+4200*u*u-42000*u**3))*np.sin(pi*u/.128)**2
  put(at+j*.177,y*.005,pan)
for at in [7.2,15.2,23.2,31.2,39.2,71.2]:
 u=timeline(.31);put(at,.024*np.exp(-u*27)*(np.sin(2*pi*442*u)+.45*np.sin(2*pi*836*u)),.32)
mix*=fade(t,90,.18,2.62)[:,None];mix=.89*mix/np.max(np.abs(mix))
with wave.open('music.wav','wb') as f:
 f.setparams((2,2,S,0,'NONE','NONE'));f.writeframes(np.rint(mix*32767).astype('<i2').tobytes())

