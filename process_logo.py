from PIL import Image, ImageFilter
from scipy import ndimage
import numpy as np

# ── Load ──────────────────────────────────────────────────────────────────────
src = Image.open(r"public/logo-src.png").convert("RGBA")
w, h = src.size
arr = np.array(src, dtype=np.uint8)
r, g, b, a = arr[:,:,0], arr[:,:,1], arr[:,:,2], arr[:,:,3]

# ── Step 1 – Ink mask: non-white pixels with meaningful alpha ─────────────────
is_ink = (a > 15) & ~((r > 225) & (g > 225) & (b > 225))
print(f"Ink pixels: {is_ink.sum()} / {w*h} ({is_ink.sum()/w/h*100:.1f}%)")

# ── Step 2 – Close ink outline gaps, then fill holes robustly ────────────────
# Dilate ink just enough to close anti-alias gaps (4px), then fill all holes
# binary_fill_holes treats foreground=True as solid, fills any enclosed False regions
ink_closed = ndimage.binary_dilation(is_ink, iterations=4)

# fill_holes: any region of False that cannot reach the image border → True
filled = ndimage.binary_fill_holes(ink_closed)

# Interior = everything inside the closed shape MINUS the ink itself
# (we'll restore ink colors on top)
house_interior = filled & ~is_ink

print(f"Interior pixels: {house_interior.sum()} / {w*h} ({house_interior.sum()/w/h*100:.1f}%)")

# Sanity check - interior should be 15-50% of the image
ratio = house_interior.sum() / (w * h)
if ratio > 0.55:
    print("WARNING: Fill may have leaked - too many interior pixels")
elif ratio < 0.05:
    print("WARNING: Very few interior pixels - fill may not have worked")
else:
    print("Fill looks correct!")

# ── Step 3 – Compose result ───────────────────────────────────────────────────
out = arr.copy()

# Paint interior solid white (opaque)
out[house_interior, 0] = 255
out[house_interior, 1] = 255
out[house_interior, 2] = 255
out[house_interior, 3] = 255

# Restore original ink pixels exactly
out[is_ink] = arr[is_ink]

# ── Step 4 – Thin white outer stroke ─────────────────────────────────────────
logo_area = filled  # ink + interior combined
sil_img = Image.fromarray((logo_area * 255).astype(np.uint8), mode="L")

# 4px stroke - clean and subtle
stroke_px = 4
dilated_sil = sil_img.filter(ImageFilter.MaxFilter(stroke_px * 2 + 1))
stroke_zone = (np.array(dilated_sil) > 128) & ~logo_area

out[stroke_zone, 0] = 255
out[stroke_zone, 1] = 255
out[stroke_zone, 2] = 255
out[stroke_zone, 3] = 255

# ── Step 5 – Upscale x4 Lanczos ──────────────────────────────────────────────
result = Image.fromarray(out, mode="RGBA")
result_up = result.resize((w * 4, h * 4), Image.LANCZOS)
result_up.save(r"public/logo-processed.png", "PNG")

# Preview on dark background
bg = Image.new("RGBA", result_up.size, (40, 40, 40, 255))
bg.paste(result_up, mask=result_up.split()[3])
bg.save(r"public/logo-preview-dark.png", "PNG")

print(f"Saved {w*4}x{h*4}")
