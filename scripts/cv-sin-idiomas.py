"""
Quita del CV público el apartado «Idiomas» (el nivel de inglés no se publica) y sube lo que va debajo
para no dejar un hueco. El texto se elimina de verdad (redacción), no se tapa.

Uso: python3 scripts/cv-sin-idiomas.py public/cv/Gabriel-Saiz-CV.pdf   (requiere pymupdf)
Va después de cv-public.py. Si el apartado ya no está, no hace nada.
"""
import os
import sys

import pymupdf

path = sys.argv[1]
doc = pymupdf.open(path)
page = next((p for p in doc if p.search_for('IDIOMAS')), None)
if page is None:
    sys.exit('El CV no tiene apartado de idiomas: no hay nada que quitar.')

w, h = page.rect.width, page.rect.height
top = page.search_for('IDIOMAS')[0].y0 - 2
bottom = page.search_for('LOGROS')[0].y0 - 2
page.add_redact_annot(pymupdf.Rect(0, top, w, bottom), fill=(1, 1, 1))
page.apply_redactions(graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED)

# Lo de debajo, ya sin el apartado, se recoloca arriba
clean = pymupdf.open('pdf', doc.tobytes(garbage=4))
n = page.number
page.add_redact_annot(pymupdf.Rect(0, bottom, w, h), fill=(1, 1, 1))
page.apply_redactions(graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_TOUCHED)
page.show_pdf_page(pymupdf.Rect(0, top, w, top + h - bottom), clean, n, clip=pymupdf.Rect(0, bottom, w, h))
doc.save(path + '.tmp', garbage=4, deflate=True)
doc.close()

os.replace(path + '.tmp', path)
print('CV sin idiomas:', path)
