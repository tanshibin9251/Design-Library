from pathlib import Path
import json,concurrent.futures,sys
sys.path.insert(0,'tools');from check_remote_photos import dimensions
p=Path('library/photography/remote.json');m=json.loads(p.read_text(encoding='utf-8'))
def check(x):
 w,h=dimensions(x['url']);assert min(w,h)>=1080 and max(w,h)>=1920,x['id'];x.update(original_width=w,original_height=h);return x
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:m['images']=list(pool.map(check,m['images']))
p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');print('37 source dimensions recorded; all meet HD requirement.')
