from pathlib import Path
import json
import shutil
import sys
import tempfile
import zipfile

root = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root / 'tools'))
from check_public_build import check

# Local build intentionally retains editor configuration; never publish it.
with tempfile.TemporaryDirectory(prefix='dl-public-check-') as temporary:
    output = Path(temporary) / 'site'
    shutil.copytree(root / 'public_html', output, ignore=shutil.ignore_patterns('.vscode'))
    check(output)

archives = root / 'public_html/api/website/templates/food/cafe-bakery'
for archive in sorted(archives.glob('*.zip')):
    with zipfile.ZipFile(archive) as package:
        assert package.testzip() is None
        assert not any(Path(name).suffix.lower() in {'.jpg', '.jpeg', '.png', '.webp', '.avif'} for name in package.namelist()), archive.name
        texts = [package.read(name).decode('utf-8') for name in package.namelist() if Path(name).suffix in {'.html', '.php'}]
        assert any('https://images.unsplash.com/' in text for text in texts), archive.name
        assert any('Illustrative photography' in text for text in texts), archive.name
    print(f'{archive.name}: valid; remote photo URLs retained; no original photo files')

print('Publication check passed; local .vscode was excluded, never read or copied.')
