"""Reduces the link-preview pictures to 256 colours, which makes them about half the size."""
import sys
from pathlib import Path

from PIL import Image

folder = Path(__file__).parent.parent / "public" / "og"
files = [folder / f"{i}.png" for i in sys.argv[1:]] or sorted(folder.glob("*.png"))
for file in files:
    picture = Image.open(file)
    if picture.mode != "P":
        picture = picture.convert("RGB")
        # Choose the best 256 colours first, then dither to them: quantize() only dithers when given a palette.
        palette = picture.quantize(256, method=Image.Quantize.MEDIANCUT, kmeans=3)
        picture.quantize(palette=palette, dither=Image.Dither.FLOYDSTEINBERG).save(file, optimize=True)
print(f"checked {len(files)} pictures")
