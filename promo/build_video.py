"""python3 build_video.py [VO_DIR=vo] [OV_DIR=ov] [OUT=fahem_promo.mp4]  (run from promo/). Egyptian: vo_eg ov_eg fahem_promo_eg.mp4"""
import subprocess as sp, json, sys
VO=sys.argv[1] if len(sys.argv)>1 else "vo"; OV=sys.argv[2] if len(sys.argv)>2 else "ov"; OUTF=sys.argv[3] if len(sys.argv)>3 else "fahem_promo.mp4"
def dur(f): return float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
def ff(*a): sp.run(['ffmpeg','-v','error','-y',*a],check=True)
IMG={'s1':'img/1_bored.webp','s2':'img/2_magic.webp','s6':'img/3_whatsapp.webp','s7':'img/4_family.webp'}
REC={'s3':('rec/map_guess.webm',0.8),'s4':('rec/lab.webm',0.8),'s5':('rec/hint.webm',1.0)}
segs=[]
for i in range(1,9):
    k=f's{i}';d=dur(f'{VO}/{k}.mp3')+0.25;n=int(d*30);out=f'seg_{k}.mp4'
    if k in IMG:
        if k=='s7':  # square-ish image: blurred fill + full image under the title
            fc=(f"[0]split[a][b];[a]scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,boxblur=30[bg];"
                f"[b]scale=1080:-2[fg];[bg][fg]overlay=0:200,scale=2160:2700,zoompan=z='1+0.05*on/{n}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={n}:s=1080x1350:fps=30[v];[v][1]overlay")
        else:
            fc=(f"[0]scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,scale=2160:2700,"
                f"zoompan=z='1+0.07*on/{n}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={n}:s=1080x1350:fps=30[v];[v][1]overlay")
        ff('-i',IMG[k],'-i',f'{OV}/{k}.png','-filter_complex',fc,'-frames:v',str(n),'-pix_fmt','yuv420p','-c:v','libx264','-crf','18',out)
    elif k in REC:
        f,skip=REC[k];sp_=max(1.0,min(2.2,(dur(f)-skip)/d))
        fc=(f"color=c=0x061C2E:s=1080x1350:r=30[bg];[0]trim=start={skip},setpts=(PTS-STARTPTS)/{sp_:.3f},fps=30,scale=500:923[r];"
            f"[bg][r]overlay=290:330:shortest=0[v];[v][1]overlay")
        ff('-i',f,'-i',f'{OV}/{k}.png','-filter_complex',fc,'-frames:v',str(n),'-pix_fmt','yuv420p','-c:v','libx264','-crf','18',out)
    else:
        fc=f"[0]scale=2160:2700,zoompan=z='1+0.04*on/{n}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={n}:s=1080x1350:fps=30"
        ff('-loop','1','-i',f'{OV}/{k}.png','-filter_complex',fc,'-frames:v',str(n),'-pix_fmt','yuv420p','-c:v','libx264','-crf','18',out)
    ff('-i',f'{VO}/{k}.mp3','-af',f'apad,atrim=0:{n/30:.3f}','-ar','44100','-ac','1',f'a_{k}.wav');segs.append(k)
open('list.txt','w').write(''.join(f"file 'seg_{k}.mp4'\n" for k in segs))
ff('-f','concat','-safe','0','-i','list.txt','-c','copy','v.mp4')
ff(*sum([['-i',f'a_{k}.wav'] for k in segs],[]),'-filter_complex',''.join(f'[{i}]' for i in range(len(segs)))+f'concat=n={len(segs)}:v=0:a=1,loudnorm=I=-15','a.wav')
ff('-i','v.mp4','-i','a.wav','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',OUTF)
sp.run('rm -f seg_*.mp4 a_*.wav v.mp4 a.wav list.txt',shell=True)
print('fahem_promo.mp4',dur(OUTF),'s')
