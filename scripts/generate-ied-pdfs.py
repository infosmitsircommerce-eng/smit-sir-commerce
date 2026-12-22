import json
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase.pdfmetrics import stringWidth

ROOT=Path(__file__).resolve().parent
DATA=json.loads((ROOT/'ied-content.json').read_text())
OUT=ROOT.parent/'public/materials/class-12/economics'
OUT.mkdir(parents=True,exist_ok=True)
W,H=A4
NAVY=HexColor('#18332F'); TEAL=HexColor('#087C70'); INK=HexColor('#20302D'); MUTED=HexColor('#536860')
PAPER=HexColor('#F7FAF7'); WHITE=HexColor('#FFFFFF'); BORDER=HexColor('#D8E6DD'); GOLD=HexColor('#A66C20')
SYLLABUS='https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf'
NCERT='https://ncert.nic.in/textbook.php?keec1=ps-10'
UNDP='https://www.undp.org/sites/g/files/zskgke326/files/2025-05/hdr2025overviewen.pdf'
def lines(s,size,width,font='Helvetica'): return simpleSplit(s,font,size,width)
def draw(c,x,y,s,size=12,font='Helvetica',colour=INK):
    c.setFont(font,size);c.setFillColor(colour);c.drawString(x,y,s)
def paragraph(c,s,x,y,maxw,size=13.2,leading=18,colour=INK,font='Helvetica'):
    ls=lines(s,size,maxw,font)
    for line in ls: draw(c,x,y,line,size,font,colour);y-=leading
    return y
def header(c,d,i,n,total,heading):
    c.setFillColor(PAPER);c.rect(0,0,W,H,fill=1,stroke=0)
    c.setFillColor(NAVY);c.rect(0,H-125,W,125,fill=1,stroke=0)
    draw(c,42,H-30,'SMIT SIR COMMERCE  |  CBSE CLASS 12 ECONOMICS',10,'Helvetica-Bold',HexColor('#C8E4DA'))
    yy=H-57
    for line in lines(d['title'],20,W-84,'Helvetica-Bold'):
        draw(c,42,yy,line,20,'Helvetica-Bold',WHITE);yy-=23
    assert yy>=H-125,(d['title'],yy)
    draw(c,42,H-110,f'2026-27  |  INDIAN ECONOMIC DEVELOPMENT  |  UNIT {d["unit"]}  |  CHAPTER {i}',9,'Helvetica',HexColor('#C8E4DA'))
    y=H-154
    for line in lines(heading,21,W-84,'Helvetica-Bold'):
        draw(c,42,y,line,21,'Helvetica-Bold',TEAL); y-=25
    c.setStrokeColor(BORDER);c.line(42,49,W-42,49)
    draw(c,42,34,'smitsircommerce.in  |  Original free study notes and practice',9,'Helvetica',MUTED)
    c.setFont('Helvetica-Bold',9);c.setFillColor(MUTED);c.drawRightString(W-42,34,f'{n} / {total}')
    draw(c,42,19,'Sources: CBSE 2026-27 Economics (030), p. 8  |  NCERT Indian Economic Development',8,'Helvetica',MUTED)
    c.linkURL(SYLLABUS,(42,16,222,28));c.linkURL(NCERT,(230,16,W-42,28));c.linkURL('https://www.smitsircommerce.in/cbse/class-12/indian-economic-development-notes',(42,28,164,44))
    return y-4
def block(c,y,label,body):
    fs=13.2; lead=18; ls=lines(body,fs,W-112)
    hh=39+len(ls)*lead
    assert y-hh>58,(label,y,hh)
    c.setFillColor(WHITE);c.setStrokeColor(BORDER);c.roundRect(42,y-hh,W-84,hh,8,fill=1,stroke=1)
    acc=GOLD if any(w in label.lower() for w in ['example','exam','comparison','worked','balanced','assessment','limitations']) else TEAL
    c.setFillColor(acc);c.rect(42,y-hh+8,4,hh-16,fill=1,stroke=0)
    draw(c,56,y-19,label,13.4,'Helvetica-Bold',acc)
    paragraph(c,body,56,y-39,W-112,fs,lead)
    return y-hh-9
def chart(c,y):
    # 2023 HDI, same report and year; axis starts at zero, max = 1.
    if y<187:return
    x=150;top=y-7;scale=310
    draw(c,42,top,'Human Development Index (2023)',11,'Helvetica-Bold',TEAL)
    for j,(country,v,col) in enumerate([('China',.797,TEAL),('India',.685,HexColor('#4B8775')),('Pakistan',.544,GOLD)]):
        yy=top-27-j*22;draw(c,43,yy+3,country,10,'Helvetica-Bold')
        c.setFillColor(BORDER);c.roundRect(x,yy,scale,13,3,fill=1,stroke=0)
        c.setFillColor(col);c.roundRect(x,yy,scale*v,13,3,fill=1,stroke=0)
        draw(c,x+scale*v+7,yy+2,f'{v:.3f}',10,'Helvetica-Bold')
    for v in [0,.5,1]:draw(c,x+scale*v-3,top-96,str(v),9,'Helvetica',MUTED)
    draw(c,42,top-113,'Source: UNDP Human Development Report 2025 (2023 observations).',8,'Helvetica',MUTED)
    c.linkURL(UNDP,(42,top-117,W-42,top-105))
for i,d in enumerate(DATA,1):
    total=len(d['pages'])+2
    path=OUT/f'ied-chapter-{i:02d}-{d["slug"]}.pdf'
    c=canvas.Canvas(str(path),pagesize=A4,pageCompression=1)
    c.setTitle(d['title']+' | CBSE Class 12 Indian Economic Development')
    c.setAuthor('Smit Sir Commerce')
    for n,(heading,items) in enumerate(d['pages'],1):
        y=header(c,d,i,n,total,heading)
        for item in items:
            label,body=item.split('|',1);y=block(c,y,label,body)
        if i==8 and n==4:
            # Source link even if chart does not fit.
            chart(c,y)
            if y<187: draw(c,42,y-2,'Data source: UNDP Human Development Report 2025 (2023).',9,'Helvetica',MUTED);c.linkURL(UNDP,(42,y-6,W-42,y+8))
        c.showPage()
    y=header(c,d,i,total-1,total,'Practice before looking at the answers')
    draw(c,42,y,'Multiple-choice questions',13,'Helvetica-Bold',TEAL);y-=21
    for j,(q,opts,a,ex) in enumerate(d['mcq'],1):
        y=paragraph(c,f'{j}. {q}',42,y,W-84,12.4,16,font='Helvetica-Bold')
        for k,opt in enumerate(opts):
            y=paragraph(c,f'{chr(65+k)}. {opt}',55,y,W-110,11.5,14)
        y-=8
    draw(c,42,y,'Written-answer practice',13,'Helvetica-Bold',TEAL);y-=21
    for j,(q,a) in enumerate(d['qa'],1):
        y=paragraph(c,f'{j}. {q}',42,y,W-84,12.5,17);y-=9
    assert y>55,(d['title'],'practice',y)
    c.showPage()
    y=header(c,d,i,total,total,'Answers and quick revision')
    draw(c,42,y,'MCQ answers with reasoning',12.8,'Helvetica-Bold',TEAL);y-=19
    for j,(q,opts,a,ex) in enumerate(d['mcq'],1):
        y=paragraph(c,f'{j}. {chr(65+a)} - {ex}',42,y,W-84,11.8,15);y-=3
    y-=7;draw(c,42,y,'Model written answers',12.8,'Helvetica-Bold',TEAL);y-=19
    for j,(q,a) in enumerate(d['qa'],1):
        y=paragraph(c,f'{j}. {a}',42,y,W-84,11.8,15);y-=7
    y-=7;draw(c,42,y,'Last-minute revision checklist',12.8,'Helvetica-Bold',TEAL);y-=20
    for item in d['recall']:
        y=paragraph(c,'- '+item,42,y,W-84,11.8,15);y-=3
    assert y>55,(d['title'],'answers',y)
    c.showPage();c.save()
    print(path.name,total,path.stat().st_size)
