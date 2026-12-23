import sys,subprocess as sp

import numpy as np
from pathlib import Path
def check(file,n):
 p=sp.Popen(['ffmpeg','-v','error','-threads','3']+file+['-vf','scale=160:90:flags=area,format=gray','-frames:v',str(n),'-f','rawvideo','-'],stdout=sp.PIPE)
 a=np.frombuffer(p.communicate()[0],dtype=np.uint8).reshape((-1,90,160))
 assert len(a)==n
 d=np.abs(np.diff(a.astype('int16'),axis=0)).mean(axis=(1,2))
 print(n,'range',d.min(),d.max(),'largest',np.argsort(d)[-6:]+1,'opening',d[:179].max(),flush=True)
if __name__=='__main__':check(['-framerate','60','-i','f%d.png'],180)

