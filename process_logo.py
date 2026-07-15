from PIL import Image, ImageFilter
import numpy as np
import queue

# ── Load ──────────────────────────────────────────────────────────────────────
src = Image.open(r"public/logo-src.png").convert("RGBA")
w, h = src.size
arr = np.array(src, dtype=np.uint8)
r, g, b, a = arr[:,:,0], arr[:,:,1], arr[:,:,2], arr[:,:,3]

# ── Step 1 – Build ink mask ───────────────────────────────────────────────────
is_ink = (a > 20) & ~((r > 230) & (g > 230) & (b > 230))

# ── Step 2 – Slightly dilate ink to close minor anti-alias gaps in the stroke──
# We only need to close the thin 1-2 px gaps in the outline, NOT fill everything
ink_img = Image.fromarray((is_ink * 255).astype(np.uint8), mode="L")
ink_closed = ink_img.filter(ImageFilter.MaxFilter(5))   # just 2px dilation
barrier = np.array(ink_closed) > 128   # True = ink barrier

# ── Step 3 – Flood fill the HOUSE INTERIOR from a seed point ─────────────────
# Seed from the known center-interior of the house
# Original image center is roughly the center of the house interior
seed_y = int(h * 0.52)   # slightly below center
seed_x = int(w * 0.50)   # horizontal center

# If the seed happens to be on ink, nudge downward slightly
for dy in range(0, h // 4):
    if not barrier[seed_y + dy, seed_x]:
        seed_y = seed_y + dy
        break

def flood_fill_from_seed(barrier, sy, sx):
    """BFS flood fill from (sy, sx) through non-barrier pixels."""
    rows, cols = barrier.shape
    visited = np.zeros((rows, cols), dtype=bool)
    if barrier[sy, sx]:
        return visited
    q = queue.Queue()
    visited[sy, sx] = True
    q.put((sy, sx))
    while not q.empty():
        y, x = q.get()
        for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
            ny, nx = y+dy, x+dx
            if 0 <= ny < rows and 0 <= nx < cols and not visited[ny, nx] and not barrier[ny, nx]:
                visited[ny, nx] = True
                q.put((ny, nx))
    return visited

house_interior = flood_fill_from_seed(barrier, seed_y, seed_x)

# ── Step 4 – Build output: paint interior white, restore ink ──────────────────
out = arr.copy()

# Fill house interior solid white
out[house_interior, 0] = 255
out[house_interior, 1] = 255
out[house_interior, 2] = 255
out[house_interior, 3] = 255

# Restore original ink pixels on top
out[is_ink] = arr[is_ink]

# ── Step 5 – White outer stroke ───────────────────────────────────────────────
logo_area = house_interior | is_ink
sil_img = Image.fromarray((logo_area * 255).astype(np.uint8), mode="L")

stroke_px = 5
dilated_sil = sil_img.filter(ImageFilter.MaxFilter(stroke_px * 2 + 1))
stroke_zone = (np.array(dilated_sil) > 128) & ~logo_area

out[stroke_zone, 0] = 255
out[stroke_zone, 1] = 255
out[stroke_zone, 2] = 255
out[stroke_zone, 3] = 255

# ── Step 6 – Upscale x4 Lanczos ──────────────────────────────────────────────
result = Image.fromarray(out, mode="RGBA")
result_up = result.resize((w * 4, h * 4), Image.LANCZOS)
result_up.save(r"public/logo-processed.png", "PNG")

# Dark preview
bg = Image.new("RGBA", result_up.size, (40, 40, 40, 255))
bg.paste(result_up, mask=result_up.split()[3])
bg.save(r"public/logo-preview-dark.png", "PNG")

print(f"Seed: ({seed_x}, {seed_y}), interior px: {house_interior.sum()}, size: {result_up.size}")
