from pathlib import Path
import re, json, html
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase.pdfmetrics import stringWidth
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'output/pdf' if (ROOT/'output').exists() else ROOT.parent/'public/downloads/commerce-workbooks'
OUT.mkdir(parents=True,exist_ok=True)
SITE='https://www.smitsircommerce.in'
BASE='/downloads/commerce-workbooks/'
W,H=A4
ink=HexColor('#233B37'); dark=HexColor('#183A34'); teal=HexColor('#087A6A'); soft=HexColor('#E9F5F0'); gold=HexColor('#A86C26'); paper=HexColor('#F7FAF7'); white=HexColor('#FFFFFF'); gray=HexColor('#52665F'); border=HexColor('#D4E4DA')
def parse():
    books=[]
    for line in (ROOT/'commerce-content.txt').read_text().splitlines():
        if not line: continue
        if line.startswith('@'):
            cl,sub,key=line[1:].split('|'); b={'class':int(cl),'subject':sub,'key':key,'chapters':[]};books.append(b)
        elif line.startswith('#'):
            ch={'title':line[1:],'notes':[]};b['chapters'].append(ch)
        elif line.startswith('?'):
            ch['question'],ch['answer']=line[1:].split('|',1)
        else:
            ch['notes'].append(line.split('|',1))
    objectives={}
    for line in (ROOT/'objectives.txt').read_text().splitlines():
        if not line:continue
        if line.startswith('@'):key=line[1:];objectives[key]=[]
        else:objectives[key].append(line.split('|',1))
    for b in books:b['objectives']=objectives[b['key']]
    return books
def text(c,s,x,y,sz=12,font='Helvetica',color=ink):
    c.setFont(font,sz);c.setFillColor(color);c.drawString(x,y,s)
def para(c,s,x,y,width,sz=12,leading=15,font='Helvetica',color=ink):
    for l in simpleSplit(s,font,sz,width):
        text(c,l,x,y,sz,font,color);y-=leading
    return y
def head(c,b,label,title,page,kind):
    c.setFillColor(paper);c.rect(0,0,W,H,fill=1,stroke=0)
    c.setFillColor(dark);c.rect(0,H-116,W,116,fill=1,stroke=0)
    text(c,f'SMIT SIR COMMERCE   |   CBSE CLASS {b["class"]}',36,H-27,10,'Helvetica-Bold',HexColor('#C8E4D6'))
    y=para(c,title,36,H-55,W-72,23,25,'Helvetica-Bold',white)
    text(c,f'{b["subject"]}  |  {label}',36,H-100,10,'Helvetica',HexColor('#C8E4D6'))
    c.setStrokeColor(border);c.line(36,44,W-36,44)
    text(c,'smitsircommerce.in  |  Original revision material  |  2026-27',36,28,9,'Helvetica',gray)
    c.setFont('Helvetica',9); c.setFillColor(gray);c.drawRightString(W-36,28,str(page))
    c.linkURL(SITE,(36,22,140,38),relative=0)
    return H-143
def card(c,heading,body,y,accent=teal,sz=11.6,leading=15):
    ls=simpleSplit(body,'Helvetica',sz,W-98);height=41+len(ls)*leading
    c.setFillColor(white);c.setStrokeColor(border);c.roundRect(36,y-height,W-72,height,9,fill=1,stroke=1)
    c.setFillColor(accent);c.roundRect(36,y-height,4,height,2,fill=1,stroke=0)
    text(c,heading,50,y-20,13,'Helvetica-Bold',accent)
    for i,l in enumerate(ls):text(c,l,50,y-38-i*leading,sz)
    return y-height-10
def checked(y,what):
    if y<55: raise ValueError(f'Page overflow {what}: {y}')
def syllabus(b):
    name='BusinessStudies' if b['key'].startswith('bst') else 'Accountancy' if b['key'].startswith('acc') else 'Economics'
    return f'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/{name}_SecP2_2026-27.pdf'
def cover(c,b):
    y=head(c,b,'2026-27 revision edition','Free revision workbook',1,'book')
    y=para(c,'Read simply. Recall the concepts. Apply them to a question.',36,y,W-72,17,22,'Helvetica-Bold',teal)
    y-=13
    y=para(c,'This is a compact original revision companion, not a replacement for NCERT or classroom practice. Select any chapter below. Each topic has a concept page, a revision map and a solved application.',36,y,W-72,12,17)-18
    for i,ch in enumerate(b['chapters']):
        p=2+2*i
        c.setFillColor(white);c.setStrokeColor(border);c.roundRect(36,y-29,W-72,27,5,fill=1,stroke=1)
        text(c,f'{i+1:02d}',47,y-19,10,'Helvetica-Bold',teal)
        text(c,ch['title'],78,y-19,11,'Helvetica-Bold',ink)
        c.setFillColor(gray);c.setFont('Helvetica',10);c.drawRightString(W-48,y-19,f'p. {p}')
        c.linkRect('',f'ch-{i+1}',(36,y-29,W-36,y-2),relative=0,thickness=0)
        y-=34
    y-=10
    text(c,'Syllabus reference: official CBSE curriculum (2026-27)',36,y,10,'Helvetica-Bold',teal)
    c.linkURL(syllabus(b),(36,y-3,W-36,y+12),relative=0)
    y-=17
    if b['key']=='acc12':y=para(c,'Part B: financial statement analysis is the main route; computerised accounting is an alternative, not an additional compulsory unit.',36,y,W-72,10,14)
    checked(y,b['key']+' cover')
    c.showPage()
def draw_map(c,ch,y):
    # Actual visual diagram: five concept nodes around a central topic.
    cx=W/2; cy=y-92
    c.setStrokeColor(HexColor('#A5C8BA'));c.setLineWidth(1.25)
    coords=[(126,cy+53),(W-126,cy+53),(110,cy-25),(W-110,cy-25),(cx,cy-90)]
    for x,ny in coords:c.line(cx,cy,x,ny)
    c.setFillColor(dark);c.roundRect(cx-82,cy-24,164,48,10,fill=1,stroke=0)
    lines=simpleSplit(ch['title'],'Helvetica-Bold',11,150)
    c.setFont('Helvetica-Bold',11);c.setFillColor(white)
    for k,l in enumerate(lines):c.drawCentredString(cx,cy+(len(lines)-1)*6-6-k*12,l)
    for (x,ny),(label,_) in zip(coords,ch['notes']):
        c.setFillColor(soft);c.setStrokeColor(border);c.roundRect(x-77,ny-16,154,32,8,fill=1,stroke=1)
        c.setFillColor(teal);c.setFont('Helvetica-Bold',10.5)
        ll=simpleSplit(label,'Helvetica-Bold',10.5,144)
        for k,l in enumerate(ll):c.drawCentredString(x,ny+(len(ll)-1)*6-4-k*12,l)
    return cy-122
def workbook(b):
    name=f'cbse-{b["key"]}-revision-workbook-2026-27.pdf'; c=canvas.Canvas(str(OUT/name),pagesize=A4,pageCompression=1);c.setTitle(f'CBSE Class {b["class"]} {b["subject"]} free revision workbook');c.setAuthor('Smit Sir Commerce')
    cover(c,b)
    for i,ch in enumerate(b['chapters'],1):
        page=2*i
        c.bookmarkPage(f'ch-{i}');c.addOutlineEntry(ch['title'],f'ch-{i}',0,False)
        y=head(c,b,f'Topic {i:02d}  |  Concept notes',ch['title'],page,'book')
        for k,(label,body) in enumerate(ch['notes']):y=card(c,label,body,y)
        checked(y,ch['title']); c.showPage()
        y=head(c,b,f'Topic {i:02d}  |  Recall and apply','Revision map + practice',page+1,'book')
        text(c,ch['title'],36,y,15,'Helvetica-Bold',teal)
        y=draw_map(c,ch,y-32)
        y=card(c,'Try this before checking the answer',ch['question'],y,gold,12,16)
        y=card(c,'Model answer / worked solution',ch['answer'],y,teal,12,16)
        y-=9
        y=para(c,'Recall check: cover the concept page and explain the five branches in your own words. For numericals, write the formula, substitute values and show the result with units.',36,y,W-72,11,15,'Helvetica',gray)
        checked(y,ch['title']+' practice');c.showPage()
    c.save();return name,1+2*len(b['chapters'])
def mock(b):
    name=f'cbse-{b["key"]}-practice-mock-2026-27.pdf'; c=canvas.Canvas(str(OUT/name),pagesize=A4,pageCompression=1);c.setTitle(f'CBSE Class {b["class"]} {b["subject"]} 40-mark practice mock');c.setAuthor('Smit Sir Commerce')
    cases=[ch for ch in b['chapters'] if 'Optional' not in ch['title']]
    objectives=b['objectives'];marks=len(objectives)+2*len(cases)
    assert marks==40,(b['key'],marks)
    page=1
    y=head(c,b,'40 marks  |  75 minutes suggested','Full-topic practice mock',page,'mock')
    y=para(c,f'Part A: {len(objectives)} short recall questions x 1 mark. Part B: {len(cases)} application questions x 2 marks. Attempt all questions before opening the model answers. Original diagnostic, not an official CBSE paper or full-length board-pattern simulation.',36,y,W-72,12,16)-18
    if b['key']=='acc12':y=para(c,'Standard Financial Statement Analysis route. Computerised Accounting alternative is in the workbook, not tested here.',36,y,W-72,11,15,'Helvetica-Bold',teal)-10
    text(c,'PART A  |  Recall (1 mark each)',36,y,16,'Helvetica-Bold',teal);y-=23
    for i,(q,a) in enumerate(objectives,1):
        if y<105: c.showPage();page+=1;y=head(c,b,'Questions','Part A - continued',page,'mock')
        y=para(c,f'{i}. {q}',36,y,W-72,12,16)-10
    c.showPage();page+=1;y=head(c,b,'Questions','Part B - application',page,'mock')
    for i,ch in enumerate(cases,1):
        if y<125:c.showPage();page+=1;y=head(c,b,'Questions','Part B - continued',page,'mock')
        y=para(c,f'{i}. {ch["question"]}',36,y,W-72,12,16)-17
    c.showPage();page+=1;y=head(c,b,'Answer key  |  Check after attempting','Part A - model answers',page,'mock')
    for i,(q,a) in enumerate(objectives,1):
        if y<85:c.showPage();page+=1;y=head(c,b,'Answer key','Part A - continued',page,'mock')
        y=para(c,f'{i}. {a}',36,y,W-72,12,16)-8
    c.showPage();page+=1;y=head(c,b,'Answer key  |  2 marks per response','Part B - model answers',page,'mock')
    y=para(c,'Award one mark for a correct concept/formula and one for a correct explanation/result, or equivalent valid reasoning. Use teacher judgement for partial credit.',36,y,W-72,11,15,'Helvetica',gray)-15
    for i,ch in enumerate(cases,1):
        if y<130:c.showPage();page+=1;y=head(c,b,'Answer key','Part B - continued',page,'mock')
        y=para(c,f'{i}. {ch["answer"]}',36,y,W-72,12,16)-12
    c.save();return name,page
def generate():
    books=parse()
    for b in books:
        b['workbook'],b['workbookPages']=workbook(b);b['mock'],b['mockPages']=mock(b)
    (ROOT/'commerce-manifest.json').write_text(json.dumps(books,ensure_ascii=False,indent=2))
    print([(b['key'],len(b['chapters']),b['workbookPages'],b['mockPages']) for b in books])
if __name__=='__main__':generate()
