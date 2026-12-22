from pathlib import Path
import importlib.util, json
from reportlab.pdfgen import canvas
P=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('base',P/'generate-commerce-workbooks.py')
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
micro={}
for line in (P/'economics-mock-content.txt').read_text().splitlines():
    if line.startswith('@'): key=line[1:];micro[key]={'objective':[],'case':[]}
    else:micro[key]['objective' if line.startswith('!') else 'case'].append(line[1:].split('|',1))
stats=next(b for b in base.parse() if b['key']=='stats11')
ied=json.loads((P/'ied-content.json').read_text())
def ied_obj():
    r=[]
    for ch in ied:
        for q,o,a,e in ch['mcq'][:3]:
            r.append((q+'  '+ ' / '.join(f'{chr(65+i)}. {v}' for i,v in enumerate(o)),f'{chr(65+a)}. {o[a]} - {e}'))
    return r
parts={
11:[('Statistics for Economics',stats['objectives'],[(c['question'],c['answer']) for c in stats['chapters']]),('Introductory Microeconomics',micro['micro']['objective'],micro['micro']['case'])],
12:[('Introductory Macroeconomics',micro['macro']['objective'],micro['macro']['case']),('Indian Economic Development',ied_obj(),[c['qa'][0] for c in ied])]
}
for cl,sections in parts.items():
    b={'class':cl,'subject':'Economics'}
    name=f'cbse-economics-class-{cl}-80-mark-practice-mock-2026-27.pdf'
    c=canvas.Canvas(str(base.OUT/name),pagesize=base.A4,pageCompression=1);c.setTitle(f'CBSE Class {cl} Economics 80-mark practice mock');c.setAuthor('Smit Sir Commerce')
    page=0
    def header(label,title):
        global page
        if page:c.showPage()
        page+=1
        return base.head(c,b,label,title,page,'mock')
    y=header('80 marks  |  Suggested time 3 hours','Economics full-syllabus practice')
    y=base.para(c,'Two 40-mark sections. This original practice mock covers the main theory topics but uses a simplified recall-and-application format, not the official board question-paper pattern. Attempt all questions before using the answers.',36,y,base.W-72,12,16)-20
    for title,obj,cases in sections:
        assert len(obj)+2*len(cases)==40
        y=base.card(c,title,f'{len(obj)} one-mark questions plus {len(cases)} two-mark questions. Total 40 marks.',y)
    for title,obj,cases in sections:
        for typ,items,mark in [('Recall',obj,1),('Application',cases,2)]:
            y=header(f'{title} | {mark} mark(s) each',typ+' questions')
            for i,(q,a) in enumerate(items,1):
                if y<120:y=header(f'{title} | {mark} mark(s) each',typ+' - continued')
                y=base.para(c,f'{i}. {q}',36,y,base.W-72,12,16)-10
    for title,obj,cases in sections:
        for typ,items,mark in [('Recall',obj,1),('Application',cases,2)]:
            y=header(f'{title} | model answers',typ+' answer key')
            if mark==2:y=base.para(c,'Award one mark for the concept or method and one for the correct explanation or result, with equivalent valid reasoning accepted.',36,y,base.W-72,11,14)-12
            for i,(q,a) in enumerate(items,1):
                if y<130:y=header(f'{title} | model answers',typ+' - continued')
                y=base.para(c,f'{i}. {a}',36,y,base.W-72,12,16)-10
    c.save()
    print(name,page)
