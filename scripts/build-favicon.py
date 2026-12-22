"""生成 HIGO 站点的图标资源。

设计：HIGO 导航栏黑色「HIGO」贴纸的图标版 —— 墨黑圆角方块 + 奶白粗体 H，
右边那笔换成小写 i 的样式（短竖 + 圆点），用鸿蒙蓝 #007dff：H + i = Hi，
16px 下仍然认得出。

    python scripts/build-favicon.py

产物（都在站点根目录）：
    favicon.ico            16/24/32/48/64 多尺寸
    favicon.svg            手写的矢量版（本脚本不改写它，仅用于校验一致性）
    apple-touch-icon.png   180×180，满幅背景，iOS 自己切圆角
    icon-192.png           满幅，Android / PWA
    icon-512.png           满幅，Android / PWA
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent

INK = (20, 17, 15, 255)      # --ink
PAPER = (242, 239, 231, 255)  # --paper
BLUE = (0, 125, 255, 255)    # 鸿蒙蓝 #007dff

DESIGN = 64.0                # 设计网格，与 favicon.svg 的 viewBox 一致
CORNER = 13.0                # 圆角半径
BAR_RADIUS = 3.0             # 笔画圆角

# H 的左竖与横梁： (x0, y0, x1, y1, color)
BARS = (
    (11, 9, 23, 55, PAPER),    # 左竖
    (23, 26, 41, 38, PAPER),   # 横梁
)
I_STEM = (41, 28, 53, 55, BLUE)   # i 的短竖（x-height，比 H 矮一截）
I_DOT = (47, 17.6, 5.4, BLUE)     # i 的点： (cx, cy, r)


def render(px: int, *, rounded: bool = True, h_scale: float = 1.0, ss: int = 8) -> Image.Image:
    """在 px×px 上画图标，ss 倍超采样后降采样，边缘更干净。"""
    size = int(round(px * ss))
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    if rounded:
        draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=size * (CORNER / DESIGN), fill=INK)
    else:
        draw.rectangle([0, 0, size, size], fill=INK)

    u = size / DESIGN
    mid = DESIGN / 2

    def sx(x: float) -> float:
        return (mid + (x - mid) * h_scale) * u

    def sy(y: float) -> float:
        return (mid + (y - mid) * h_scale) * u

    def bar(x0: float, y0: float, x1: float, y1: float, color) -> None:
        draw.rounded_rectangle(
            [sx(x0), sy(y0), sx(x1), sy(y1)], radius=BAR_RADIUS * u * h_scale, fill=color
        )

    for x0, y0, x1, y1, color in BARS:
        bar(x0, y0, x1, y1, color)
    bar(*I_STEM[:4], I_STEM[4])

    cx, cy, r, dot_color = I_DOT
    draw.ellipse([sx(cx - r), sy(cy - r), sx(cx + r), sy(cy + r)], fill=dot_color)

    return img.resize((px, px), Image.LANCZOS)


def main() -> None:
    # 多尺寸 ICO：每一档都原生渲染，比从大图缩下去清楚
    ico_sizes = (16, 24, 32, 48, 64)
    frames = [render(s) for s in ico_sizes]
    frames[-1].save(
        ROOT / "favicon.ico",
        format="ICO",
        sizes=[(s, s) for s in ico_sizes],
        append_images=frames[:-1],
    )

    # iOS：满幅背景 + 内缩的图形，避免被系统圆角切掉
    render(180, rounded=False, h_scale=0.76).save(ROOT / "apple-touch-icon.png")
    # Android / PWA maskable：内容留在安全区（半径 40%）以内
    render(192, rounded=False, h_scale=0.66).save(ROOT / "icon-192.png")
    render(512, rounded=False, h_scale=0.66).save(ROOT / "icon-512.png")

    for name in ("favicon.ico", "apple-touch-icon.png", "icon-192.png", "icon-512.png"):
        print(f"{name:22s} {(ROOT / name).stat().st_size:>7d} B")


if __name__ == "__main__":
    main()
