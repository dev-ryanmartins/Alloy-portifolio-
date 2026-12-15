import zipfile
import re
import os

with zipfile.ZipFile('public/Alloy_Todas_As_Molduras_PNG.zip', 'r') as z:
    html = z.read('Visualizador_Geral_Animado.html').decode('utf-8')

html = html.replace('1_Conjuntos_Sets', '1_Conjuntos')
html = html.replace('2_Molduras_Avatar', '2_Molduras')
html = html.replace('3_Bordas_Perfil', '3_Bordas')
html = html.replace('4_Badges_Nivel_Circulares', '4_Badges')
html = html.replace('5_Baloes_Chat', '5_Baloes')
html = html.replace('6_Banners_Salas', '6_Banners')
html = html.replace('7_Stickers_Icones', '7_Stickers')

# Fix image src in the card template
old_snippet = """<img src="./${getFolder(item.category)}/${(item.niche||'geral').replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}_${item.id.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}/${item.id.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}_animado.svg" />"""
new_snippet = """<img src="./${getFolder(item.category)}/${item.id.replace(/[^a-z0-9_-]/gi, '_').toLowerCase()}_animado.svg" alt="${item.title}" />"""

if old_snippet in html:
    html = html.replace(old_snippet, new_snippet)
else:
    # regex fallback
    html = re.sub(r'<img\s+src="[^"]*animado\.svg"\s*/>', new_snippet, html)

temp_zip = 'public/temp_fix.zip'
with zipfile.ZipFile('public/Alloy_Todas_As_Molduras_PNG.zip', 'r') as zin, zipfile.ZipFile(temp_zip, 'w', zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        if item.filename == 'Visualizador_Geral_Animado.html':
            zinfo = zipfile.ZipInfo(filename='Visualizador_Geral_Animado.html')
            zinfo.external_attr = 0o644 << 16
            zinfo.compress_type = zipfile.ZIP_DEFLATED
            zinfo.create_system = 3
            zout.writestr(zinfo, html.encode('utf-8'))
        else:
            zout.writestr(item, zin.read(item.filename))

os.replace(temp_zip, 'public/Alloy_Todas_As_Molduras_PNG.zip')
print("Visualizer paths updated successfully!")
