import sys,glob
from PIL import Image,ImageDraw
tag,cols,from_,step=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
fs=sorted(glob.glob('/tmp/pt/%s_*.jpg'%tag)); w,h=480,304
rows=(len(fs)+cols-1)//cols; S=Image.new('RGB',(w*cols,h*rows))
for i,f in enumerate(fs):
    im=Image.open(f).resize((w,h)); d=ImageDraw.Draw(im); d.rectangle((0,0,60,14),fill=(0,0,0)); d.text((3,2),str(from_+i*step),fill=(255,255,0)); S.paste(im,((i%cols)*w,(i//cols)*h))
S.save('/tmp/pt/%s_sheet.jpg'%tag,quality=78)
