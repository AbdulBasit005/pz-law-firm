from PIL import Image

im = Image.open(r"public/images/pz-logo.jpg").convert("RGB")
im.save(r"public/images/pz-logo.png", optimize=True)

# Crest only (wreath + scales + arrow), no wordmark
crest = im.crop((145, 121, 495, 385))
side = max(crest.size) + 24
sq = Image.new("RGBA", (side, side), (255, 255, 255, 255))
ox = (side - crest.size[0]) // 2
oy = (side - crest.size[1]) // 2
sq.paste(crest.convert("RGBA"), (ox, oy))

outputs = [
    (512, r"public/images/pz-crest.png"),
    (32, r"src/app/icon.png"),
    (180, r"src/app/apple-icon.png"),
]
for size, path in outputs:
    out = sq.resize((size, size), Image.Resampling.LANCZOS)
    out.save(path, optimize=True)
    print("wrote", path, size, out.mode)

# Valid multi-size ICO with RGBA frames (Next.js image pipeline requires RGBA)
ico_frames = [
    sq.resize((s, s), Image.Resampling.LANCZOS)
    for s in (16, 32, 48)
]
ico_frames[0].save(
    r"src/app/favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48)],
    append_images=ico_frames[1:],
)
print("wrote favicon.ico")
