import os
import sys
import zipfile
import json
import zlib

print("Python generator for 100% Windows Explorer compatible ZIP...")

# We can read the existing zip to extract items, or rebuild them cleanly
src_zip = 'public/Alloy_Todas_As_Molduras_PNG.zip'
out_zip = 'public/Alloy_Todas_As_Molduras_PNG.zip'
temp_zip = 'public/Alloy_Windows_Clean.zip'

if not os.path.exists(src_zip):
    print("Source zip does not exist!")
    sys.exit(1)

with zipfile.ZipFile(src_zip, 'r') as zin, zipfile.ZipFile(temp_zip, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zout:
    for item in zin.infolist():
        if item.is_dir():
            continue  # Windows Explorer creates directories automatically from file paths

        # Simplify path: strip the outer 'Alloy_Todas_Molduras_E_Ativos_Completos/' folder
        parts = item.filename.split('/')
        # parts might be: ['Alloy_Todas_Molduras_E_Ativos_Completos', '2_Molduras_Avatar', 'greco-romano_frame-apolo', 'frame-apolo.png']
        if len(parts) >= 2:
            if parts[0] == 'Alloy_Todas_Molduras_E_Ativos_Completos':
                parts = parts[1:]

        # Map category names to clean ASCII names
        cat_map = {
            '1_Conjuntos_Sets': '1_Conjuntos',
            '2_Molduras_Avatar': '2_Molduras',
            '3_Bordas_Perfil': '3_Bordas',
            '4_Badges_Nivel_Circulares': '4_Badges',
            '5_Baloes_Chat': '5_Baloes',
            '6_Banners_Salas': '6_Banners',
            '7_Stickers_Icones': '7_Stickers'
        }

        if parts[0] in cat_map:
            parts[0] = cat_map[parts[0]]

        # If it has a nested subfolder like 'greco-romano_frame-apolo/frame-apolo.png',
        # flatten it to: '2_Molduras/frame-apolo.png' to prevent MAX_PATH errors on Windows!
        if len(parts) == 3:
            # parts = ['2_Molduras', 'greco-romano_frame-apolo', 'frame-apolo.png']
            new_filename = f"{parts[0]}/{parts[2]}"
        elif len(parts) == 2:
            new_filename = f"{parts[0]}/{parts[1]}"
        else:
            new_filename = parts[0]

        data = zin.read(item.filename)

        # Create ZipInfo with standard Unix attributes (0644), create_system=3
        zinfo = zipfile.ZipInfo(filename=new_filename)
        zinfo.external_attr = 0o644 << 16  # standard -rw-r--r--
        zinfo.compress_type = zipfile.ZIP_DEFLATED
        zinfo.create_system = 3  # UNIX system - 100% compatible with Windows Explorer, macOS, WinRAR, 7zip

        zout.writestr(zinfo, data)

os.replace(temp_zip, out_zip)
print(f"Sucesso! Arquivo re-empacotado para compatibilidade nativa com Windows: {out_zip} ({os.path.getsize(out_zip)} bytes)")
