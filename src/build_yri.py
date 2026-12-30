# 產生 ../index.html
rd=lambda p:open(p,encoding='utf-8').read()
h=rd('yri_template.html')
for a,b in(('__CSS__',rd('style.css')),('__E3__',rd('e3.js')+rd('parts3.js')+rd('yri3.js')),('__NEAR__',rd('yri_near.js')),('__TOPICS__',rd('yri_topics.js'))):
    assert h.count(a)==1,a
    h=h.replace(a,b)
open('../index.html','w',encoding='utf-8',newline='\n').write(h);print(len(h))
