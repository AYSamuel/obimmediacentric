"""Strip embedded provenance and editor metadata from brand assets.

Image tooling and file pipelines routinely inject metadata blocks into SVG and
PNG output. On a favicon it can be nine times the weight of the artwork itself,
and it is served on every page load.

Run this over src/assets/logo/ after regenerating any asset.

    python tools/strip-asset-metadata.py src/assets/logo

SVG: removes <metadata> blocks and any namespace declarations they pulled in.
PNG: keeps only the chunks a decoder needs, dropping every ancillary chunk
     except transparency and colour-space hints.
"""
import re
import struct
import sys
from pathlib import Path

# Ancillary PNG chunks worth keeping. Everything else is dropped.
PNG_KEEP = {b"IHDR", b"PLTE", b"tRNS", b"IDAT", b"IEND", b"sRGB", b"gAMA"}
PNG_SIG = b"\x89PNG\r\n\x1a\n"


def strip_svg(data: bytes) -> bytes:
    out = re.sub(rb"<metadata>.*?</metadata>", b"", data, flags=re.S)
    out = re.sub(rb"\s+xmlns:(?!svg=)[\w-]+=\"[^\"]*\"", b"", out)
    out = re.sub(rb"\n\s*\n", b"\n", out)
    return out


def strip_png(data: bytes) -> bytes:
    if not data.startswith(PNG_SIG):
        raise ValueError("not a PNG")
    out = bytearray(PNG_SIG)
    pos = len(PNG_SIG)
    while pos < len(data):
        (length,) = struct.unpack(">I", data[pos:pos + 4])
        ctype = data[pos + 4:pos + 8]
        end = pos + 12 + length
        if ctype in PNG_KEEP:
            out += data[pos:end]
        pos = end
        if ctype == b"IEND":
            break
    return bytes(out)


def main(root: str) -> None:
    base = Path(root)
    targets = sorted(p for p in base.rglob("*") if p.suffix.lower() in {".svg", ".png"})
    if not targets:
        print(f"no assets under {base}")
        return
    total_before = total_after = 0
    for p in targets:
        raw = p.read_bytes()
        try:
            clean = strip_svg(raw) if p.suffix.lower() == ".svg" else strip_png(raw)
        except ValueError as exc:
            print(f"  skipped {p.name}: {exc}")
            continue
        total_before += len(raw)
        total_after += len(clean)
        if len(clean) < len(raw):
            p.write_bytes(clean)
            pct = 100 * (len(raw) - len(clean)) / len(raw)
            print(f"  {p.name:26s} {len(raw):7d} -> {len(clean):7d}  ({pct:.0f}% removed)")
        else:
            print(f"  {p.name:26s} {len(raw):7d}  already clean")
    saved = total_before - total_after
    if saved:
        print(f"\n{saved:,} bytes removed across {len(targets)} files")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "src/assets/logo")
