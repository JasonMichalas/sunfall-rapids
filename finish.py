from pathlib import Path
import subprocess as sp,json,sys
out=Path('delivery')
out.mkdir(exist_ok=True)
def run(*args):
 sp.run(['ffmpeg','-hide_banner','-v','error','-y',*map(str,args)],check=True)
def verify(p,w,h,n,fps):
 v,a=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',p]))['streams']
 assert (v['width'],v['height'],int(v['nb_frames']),v['avg_frame_rate'])==(w,h,n,str(fps)+'/1')
 assert abs(float(a['duration'])-n/fps)<.05
 ts=sorted(map(float,sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','packet=pts_time','-of','csv=p=0',p]).splitlines()))
 err=max(abs(t-i/fps) for i,t in enumerate(ts))
 assert len(ts)==n and err<.00001
 print(p,p.stat().st_size,n,err,flush=True)
base=out/'Sunfall Clean - 4K60.mp4'
share=out/'Sunfall Clean - 720p60.mp4'
if 'review' not in sys.argv:
 run('-r','60','-i','native0.h264','-i','river.wav','-c:v','copy','-af','afade=t=out:st=59.6:d=0.4','-c:a','aac','-b:a','320k','-movflags','+faststart',base)
 verify(base,3840,2160,3600,60)
 run('-hwaccel','cuda','-hwaccel_output_format','cuda','-i',base,'-vf','scale_cuda=1280:720:interp_algo=lanczos','-c:v','h264_nvenc','-preset','p5','-rc','vbr','-b:v','11M','-maxrate','16M','-bufsize','24M','-g','120','-c:a','copy','-movflags','+faststart',share)
 verify(share,1280,720,3600,60)
for h,w,b in [(400,712,'600k'),(720,1280,'1650k')]:
 file=Path('mobile%d.mp4'%h)
 run('-threads','4','-i',share,'-t','60','-vf',f'fps=30,scale={w}:{h}:flags=lanczos','-c:v','h264_nvenc','-preset','p5','-b:v',b,'-maxrate',b,'-bufsize',b,'-g','60','-c:a','aac',file)
 verify(file,w,h,1800,30)
 run('-i',file,'-vf','fps=1/3,scale=248:140,tile=4x5','-frames:v','1',str(file.stem)+'.png')
run('-i',share,'-vf','fps=1,scale=162:92,tile=6x10','-frames:v','1','complete.png')
from qa import check
for file,n in ((share,3600),('mobile400.mp4',1800),('mobile720.mp4',1800)):check(['-i',str(file)],n)
print('COMPLETE')



