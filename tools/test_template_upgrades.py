"""Regression checks for shared template enhancements and curated photography."""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys
import unittest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT/'build'))
import dlib
import site_export

class Elements(HTMLParser):
    def __init__(self):
        super().__init__();self.tags=[]
    def handle_starttag(self,tag,attrs):
        self.tags.append((tag,dict(attrs)))

class TemplateUpgrades(unittest.TestCase):
    def test_each_template_has_one_industry_style_and_type(self):
        self.assertEqual([],dlib.category_errors())

    def test_every_declared_page_and_local_destination_exists(self):
        failures=[]
        for slug in dlib.template_slugs():
            x=dlib.load_template(slug);available={p['slug'] for p in x['pagelist']}
            self.assertEqual(available,set(x['pages']),slug)
            for source in [x['nav'],x['foot'],*x['pages'].values()]:
                for target in re.findall(r'\{\{p:([^}]+)\}\}',source):
                    if target not in available:failures.append(slug+': '+target)
        self.assertEqual([],sorted(set(failures)))

    def test_shared_behaviour_is_exported_and_demo_forms_opt_in(self):
        for slug in dlib.template_slugs():
            x=dlib.load_template(slug)
            self.assertIn('data-dl-template="'+slug+'"',x['nav'])
            if '<footer' in x['foot']:
                self.assertIn('data-dl-footer',x['foot'])
            html=site_export.page_file(x,site_export.settings(x),'home','html')
            self.assertIn('template behaviour',html)
            self.assertIn('Nothing was sent, charged, booked or stored.',html)
            for page in x['pages'].values():
                self.assertNotIn('onsubmit="return false"',page)

    def test_remote_sources_and_delivered_resolution(self):
        for p in (ROOT/'library/templates').glob('*/images.json'):
            m=json.loads(p.read_text(encoding='utf-8'))
            local=json.loads((p.parent/'template.json').read_text(encoding='utf-8')).get('license')=='local_only'
            for photo in m['images']:
                if local:   # 只留本地、不公开的模板：授权可以不是公开许可，但来源和授权状况要写明
                    f=p.parent/photo['file']   # 这类图不进 Git，GitHub 上没有这些文件
                    if f.exists(): self.assertLessEqual(f.stat().st_size,300*1024,photo['file'])
                    self.assertTrue(photo['source'] and photo['license'],photo['file'])
                    continue
                if photo.get('provider') in ('web','magnific','vecteezy'):   # 使用者 2026-12-30：没查到授权的图也可以用和推送，来源和授权状况照实写
                    self.assertLessEqual((p.parent/photo['file']).stat().st_size,300*1024,photo['file'])
                    self.assertTrue(photo['source'] and photo['license'],photo['file'])
                    continue
                if photo.get('provider')=='wikimedia-commons':   # 存在模板自己的 img/ 里
                    f=p.parent/photo['file']
                    self.assertLessEqual(f.stat().st_size,300*1024,f)
                    self.assertTrue(photo['source'].startswith('https://commons.wikimedia.org/wiki/'))
                    self.assertIn(photo['license'],('CC BY 2.0','CC BY 3.0','CC BY 4.0','CC0','Public domain'))
                    self.assertTrue(photo['author'])
                    continue
                if 'file' in photo:   # 存在模板 img/ 里的 Unsplash / Pexels / rawpixel（只收 CC0）照片，Wellcome Collection 的公有领域版画
                    self.assertLessEqual((p.parent/photo['file']).stat().st_size,300*1024,photo['file'])
                    home,lic={'unsplash':('https://unsplash.com/photos/','Unsplash License'),'pexels':('https://www.pexels.com/photo/','Pexels License'),'rawpixel':('https://www.rawpixel.com/image/','CC0'),'wellcome':('https://wellcomecollection.org/works/','Public domain')}[photo['provider']]
                    self.assertTrue(photo['source'].startswith(home),photo['file'])
                    self.assertEqual(lic,photo['license'],photo['file'])
                    self.assertTrue(photo['author'],photo['file'])
                    self.assertGreaterEqual(min(photo['original_width'],photo['original_height']),1080,photo['file'])
                    continue
                self.assertGreaterEqual(min(photo['original_width'],photo['original_height']),1080,p)
                self.assertGreaterEqual(max(photo['original_width'],photo['original_height']),1920,p)
                if photo.get('provider')=='pexels':
                    self.assertTrue(photo['url'].startswith('https://images.pexels.com/photos/'))
                    self.assertTrue(photo['source'].startswith('https://www.pexels.com/photo/'))
                else:
                    self.assertTrue(photo['url'].startswith('https://images.unsplash.com/'))
                    self.assertTrue(photo['source'].startswith('https://unsplash.com/photos/'))
                self.assertTrue(photo['author'])
            x=dlib.load_template(p.parent.name)
            stored=[photo for photo in m['images'] if 'file' in photo]
            made=m.get('made',[])   # 自己做的图（底纹、用照片拼的图）：写明是什么，用到的照片必须是上面登记过的
            for g in made:
                self.assertLessEqual((p.parent/g['file']).stat().st_size,300*1024,g['file'])
                self.assertTrue(g['what'],g['file'])
                self.assertLessEqual(set(g.get('from',[])),{photo['file'] for photo in stored},g['file'])
            if stored:
                if x['imgs'] or not local: self.assertEqual(sorted('img/'+f for f in x['imgs']),sorted(photo['file'] for photo in stored+made),p)
                text=x['nav']+x['foot']+''.join(x['pages'].values())
                for photo in stored+made: self.assertIn('{{img:'+photo['file'][4:]+'}}',text)
            for photo in m['images']:
                if 'file' in photo: continue
                self.assertIn(photo['url'],''.join(x['pages'].values()))
                self.assertIn(photo['source'],x['foot'])

    def test_explicit_bug_regressions(self):
        x=dlib.load_template('modern-saas')
        self.assertIn('{{p:demo}}',x['pages']['home'])
        self.assertNotIn('Watch 2-min demo',x['pages']['home'])
        self.assertIn('demo',{p['slug'] for p in x['pagelist']})
        self.assertEqual(1,len([p for p in x['pagelist'] if p['label']=='Features']))
        x=dlib.load_template('restaurant-warm')
        self.assertNotIn('var t=8,n=[]',x['pages']['home'])
        self.assertNotIn('RM 579',x['pages']['checkout'])
        self.assertNotIn('Card number',x['pages']['checkout'])
        self.assertNotIn('Wash cold',x['pages']['product'])
        for i in range(19): self.assertIn(f'data-kk-add="{i}"',x['pages']['shop'])
        self.assertNotIn('Card number',''.join(x['pages'].values()))

if __name__=='__main__':unittest.main()
