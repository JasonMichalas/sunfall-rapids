import sys,json,wave,os

import numpy as np
rng=np.random.default_rng(433)
R=44100
b=60/128
tau=2*np.pi
mix=np.zeros((R*60,2))
def time(n):return np.arange(int(n*R))/R
def hit(s,x,pan=0):
 i=int(s*R);n=min(len(mix)-i,len(x))
 if n<=0:return
 mix[i:i+n]+=x[:n,None]*np.sqrt([1-pan,1+pan])
def hz(k):return 440*2**((k-69)/12)
def note(s,k,v,l,p=0,mode=0):
 t=time(l);a=t*tau*hz(k)
 if mode==0:x=(np.sin(a)+.38*np.sin(2.003*a)*np.exp(-7*t)+.18*np.sin(4.01*a)*np.exp(-9*t))*np.exp(-4*t)*(1-np.exp(-420*t))
 if mode==1:x=(np.sin(a)+np.sin(.997*a)+np.sin(2.002*a)*.5)*np.minimum(1,t*3)*np.minimum(1,(l-t)*1.8)*(.74-.24*np.cos(t*tau/b))
 if mode==2:x=(np.sin(a)+.29*np.sin(2*a)+.14*np.sin(3*a))*np.minimum(1,t*55)*np.exp(-t*1.6)
 hit(s,v*x*np.minimum(1,35*(l-t)),p)
def noise(t,n=1):
 a=rng.standard_normal(len(t));return np.convolve(a,np.ones(n)/np.sqrt(n),'same')
def save(name):
 with wave.open(name+'.wav','wb') as f:
  f.setparams((2,2,R,0,'NONE',''));f.writeframes((np.tanh(mix*1.32)*29200).astype('<i2').tobytes())
chords=[[38,54,57,61,64],[33,52,59,61,64],[35,54,57,62,66],[31,55,59,62,69]]
for bar in range(32):
 s=4*bar*b;r,*ch=chords[bar%4];deep=bar<3 or 10<=bar<13 or bar==23
 for j,k in enumerate(ch):note(s,k,.028,2.52,(-1)**j*.59,1)
 for j in range(8):
  at=s+b*j/2
  if not deep or j%3==0:
   k=ch[[1,2,3,2,0,2,1,2][j]]+12
   if bar%4==3 and j>=5:k=[81,80,76][j-5]
   vol=(.085 if j%3==0 else .058)*(.46 if deep else 1)
   note(at,k,vol,1,.29*np.cos(j));note(at+.75*b,k,.25*vol,.86,-.41)
  if not deep and (bar>1 or j%2):
   t=time(.093);a=noise(t);hit(at,np.diff(a)*np.exp(-54*t[:-1])*.021,(-1)**j*.45)
 for j in range(4):
  at=s+b*j
  if deep:continue
  if bar in [9,23,27] and j>=2:continue
  t=time(.38);hit(at,.39*np.sin(tau*(49*t+2.42*(1-np.exp(-41*t))))*np.exp(-10*t))
  note(at+.09,r-12 if r>42 else r,.144,.35,0,2)
  if j%2 and not deep:
   t=time(.27);hit(at,.122*noise(t,3)*np.exp(-18*t)+.145*np.sin(tau*184*t)*np.exp(-23*t))
 if bar in [3,7,9,13,17,23,27,30]:
  t=time(1.7);hit(s,.041*noise(t,22)*(t/1.7)**3)
 if bar in [4,5,10,11,12,13,18,19,20,21,28,29,30,31]:
  for j,k in enumerate([[78,76,73],[80,81,76],[76,71,68],[73,76,69]][bar%4]):
   note(s+[0,1.5,2.5][j]*b,k,.091,1.35,-.18)
   note(s+[0,1.5,2.5][j]*b,k-12,.034,1,.18,1)
mix[-22050:]*=np.linspace(1,0,22050)[:,None]
save('music')
t=time(60)
for p in [-.79,.79]:
 hit(0,(noise(t,13)*.016+noise(t,95)*.015)*(.85+.21*np.sin(t*7+p)+.12*np.sin(t*3))*(1-.64*((t>19.5)&(t<26))),p)
for at,k,v in (json.load(open('log.json'))['events'] if os.path.isfile('log.json') else []):
 if 13<at<23.65 or 34.4<at<43.25:
  a=time(.4);hit(at,.026*noise(a,2)*np.exp(-8*a),rng.uniform(-.7,.7))
  continue
 if k==3:
  a=time(.9);hit(at,(.44*np.sin(tau*(88*a-52*a*a))+.21*noise(a,6))*np.exp(-8*a))
  for j in range(32):
   a=time(.074);hit(at+.018*j,(.06*noise(a,4)+.04*np.sin(tau*rng.uniform(320,1620)*a))*np.exp(-64*a),rng.uniform(-1,1))
  continue
 if k==2:
  note(at, 81 if at>57 else 76,.15,.93)
  a=time(.4);hit(at,.2*np.sin(tau*(180*a-130*a*a))*np.exp(-10*a))
 else:
  a=time(.9 if k else .25);x=noise(a,12)*.079+noise(a,2)*.03
  hit(at,x*min(v,1.6)*np.exp(-a*(5 if k else 17))*np.minimum(1,a*90),rng.uniform(-.7,.7))

for at,l in [(1.7,3),(9.5,2.4),(12.8,1.4),(16.4,1.3),(23.8,1.6),(27,1.6),(40,2),(43.4,1.8),(52,6),(56.4,3)]:
 a=time(l);q=np.sin(np.pi*a/l)**3
 for p in [-1,1]:hit(at-l*.5+p*.12,(.055*noise(a,88)+.019*noise(a,9))*q,p*.77)
for at in [1.28,1.49,1.96,2.15,8.73,8.94,9.55,9.78,10.48,10.69]+[48+i*.475+j*.146 for i in range(19) for j in range(2)]:
 a=time(.64);hit(at,(.17*np.sin(tau*69*a)+.074*noise(a,22)+.04*np.sin(tau*111*a))*np.exp(-12*a))
for at in [30.3,31.1,48.1,50.6]:
 a=time(2.4)
 for f in [781,1156,1652,2290]:
  hit(at,np.sin(tau*f*a)*np.minimum(1,74*a)*np.exp(-2.2*a)*.029,-.63)
for at in [7.7,47.85,50.86]:
 a=time(3.21)
 for f in [263,329,392,529]:
  hit(at,np.sin(tau*f*(a-.005*a*a+.00038*np.sin(23*a)))*np.sin(np.pi*a/3.21)**2*.041,.44)
for at in [3.4,3.57,5,6.3,6.58,26,26.26,33,33.15,34.3,58.4]:
 a=time(.17);hit(at,.026*np.sin(tau*(3200*a-5300*a*a))*np.sin(np.pi*a/.17)**2,rng.uniform(-.85,.85))
a=time(3.75)
hit(9.14,noise(a,33)*(.019+.067*(a/3.75)**2)*np.minimum(1,(3.75-a)*7))
a=time(1.8)
hit(12.88,(noise(a,40)*.17+.28*np.sin(tau*(70*a-12*a*a)))*np.exp(-3.3*a))
for at,dur in [(12.88,10.82),(34.31,9.1)]:
 a=time(dur)
 for p in [-.69,.69]:
  hit(at,(.018*noise(a,2)+.021*noise(a,160))*(1+.28*np.sin(tau*a*1.67))*np.minimum(1,5*a)*np.minimum(1,(dur-a)*5),p)
save('river')
