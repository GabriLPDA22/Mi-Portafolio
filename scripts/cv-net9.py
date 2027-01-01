"""
Cambia «.NET 8» por «.NET 9» en el CV público, carácter a carácter y con la misma letra del PDF.

Uso: python3 scripts/cv-net9.py public/cv/Gabriel-Saiz-CV.pdf   (requiere pymupdf)
Va al final, tras cv-public.py y cv-sin-idiomas.py. Sobra cuando el CV original ya diga .NET 9.
"""
import os
import re
import sys

import pymupdf

# Códigos de la letra incrustada (Alegreya, Type3): 8 = A4, 9 = A5
EIGHT, NINE = b'A4', b'A5'

path = sys.argv[1]
doc = pymupdf.open(path)
text = lambda d: [p.get_text() for p in d]
before = text(doc)
targets = sum(t.count('.NET 8') for t in before)
expected = [t.replace('.NET 8', '.NET 9') for t in before]

changed = 0
for xref in range(1, doc.xref_length()):
    if not doc.xref_is_stream(xref) or doc.xref_get_key(xref, 'Subtype')[1] == '/Image':
        continue
    data = doc.xref_stream(xref)
    for m in list(re.finditer(rb'<([0-9A-Fa-f]+)>', data)):
        for i in range(0, len(m[1]), 2):
            if m[1][i:i + 2].upper() != EIGHT:
                continue
            at = m.start(1) + i
            doc.update_stream(xref, data[:at] + NINE + data[at + 2:])
            # Solo se queda el cambio si lo que había ahí era el 8 de un «.NET 8»
            left = sum(t.count('.NET 8') for t in text(doc))
            if left < targets - changed:
                changed += 1
                data = data[:at] + NINE + data[at + 2:]
            else:
                doc.update_stream(xref, data)

if text(doc) != expected:
    sys.exit(f'No se ha podido cambiar todo ({changed} de {targets}): el CV no se toca.')
doc.save(path + '.tmp', garbage=4, deflate=True)
doc.close()
os.replace(path + '.tmp', path)
print(f'.NET 9 en {changed} sitios: {path}')
