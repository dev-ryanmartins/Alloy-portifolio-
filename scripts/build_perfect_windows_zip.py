import os
import zipfile
import datetime

src_zip = 'public/Alloy_Todas_As_Molduras_PNG.zip'
out_zip = 'public/Alloy_Atelier_Animacoes_E_PNGs.zip'

if not os.path.exists(src_zip):
    print("Source zip missing!")
    exit(1)

now = datetime.datetime.now().timetuple()[:6]

with zipfile.ZipFile(src_zip, 'r') as zin, zipfile.ZipFile(out_zip, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zout:
    # 1. First, create explicit directory records with BOTH Unix and DOS attributes
    directories = [
        '1_Conjuntos/',
        '2_Molduras/',
        '3_Bordas/',
        '4_Badges/',
        '5_Baloes/',
        '6_Banners/',
        '7_Stickers/'
    ]

    for d in directories:
        dinfo = zipfile.ZipInfo(filename=d, date_time=now)
        # 0o40755 is Unix directory mode (S_IFDIR | 0755)
        # 0x10 is DOS directory attribute (FILE_ATTRIBUTE_DIRECTORY)
        dinfo.external_attr = (0o40755 << 16) | 0x10
        dinfo.create_system = 3  # UNIX
        dinfo.compress_type = zipfile.ZIP_STORED
        zout.writestr(dinfo, b'')

    # 2. Add all files with valid Unix file mode (0o100644) and DOS archive attribute (0x20)
    for item in zin.infolist():
        if item.is_dir():
            continue

        data = zin.read(item.filename)
        finfo = zipfile.ZipInfo(filename=item.filename, date_time=now)
        # 0o100644 is Unix file mode (S_IFREG | 0644)
        # 0x20 is DOS file attribute (FILE_ATTRIBUTE_ARCHIVE)
        finfo.external_attr = (0o100644 << 16) | 0x20
        finfo.create_system = 3  # UNIX
        finfo.compress_type = zipfile.ZIP_DEFLATED
        zout.writestr(finfo, data)

# Also copy to Alloy_Todas_As_Molduras_PNG.zip for backwards compatibility
import shutil
shutil.copyfile(out_zip, 'public/Alloy_Todas_As_Molduras_PNG.zip')

print(f"Sucesso! Arquivo final gerado perfeitamente para Windows: {out_zip} ({os.path.getsize(out_zip)} bytes)")
