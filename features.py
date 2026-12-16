
import cv2
import numpy as np

from PIL import Image, ImageOps
from skimage.feature import (
    local_binary_pattern,
    graycoprops
)


# ==========================================
# CONFIGURATION
# ==========================================

SIZE = 384

GROUPS = [
    ("color", 46),
    ("lbp", 54),
    ("glcm", 15),
    ("gabor", 24),
    ("orient", 14),
    ("dog", 12)
]


def group_slices():
    out = {}
    i = 0

    for name, dim in GROUPS:
        out[name] = slice(i, i + dim)
        i += dim

    return out


# ==========================================
# IMAGE LOADING
# ==========================================

def load_image(path_or_image, size=SIZE):

    if isinstance(path_or_image, Image.Image):
        im = path_or_image.copy()
    else:
        im = Image.open(path_or_image)

    im = ImageOps.exif_transpose(im).convert("RGB")

    side = max(im.size)

    canvas = Image.new(
        "RGB",
        (side, side),
        (255, 255, 255)
    )

    canvas.paste(
        im,
        (
            (side - im.width) // 2,
            (side - im.height) // 2
        )
    )

    return np.array(
        canvas.resize(
            (size, size),
            Image.LANCZOS
        )
    )


# ==========================================
# LEAF SEGMENTATION
# ==========================================


def leaf_mask(rgb):

    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)

    # Detect leaf pixels
    mask = (hsv[..., 1] > 30).astype(np.uint8)

    # Morphological operations
    kernel = np.ones((5, 5), np.uint8)

    # Remove small noise
    mask = cv2.morphologyEx(
        mask,
        cv2.MORPH_OPEN,
        kernel
    )

    # Fill small gaps
    mask = cv2.morphologyEx(
        mask,
        cv2.MORPH_CLOSE,
        kernel
    )

    # Keep largest connected component
    count, labels, stats, _ = cv2.connectedComponentsWithStats(
        mask,
        connectivity=8
    )

    if count <= 1:
        raise ValueError("No leaf region detected.")

    largest = 1 + np.argmax(
        stats[1:, cv2.CC_STAT_AREA]
    )

    mask = (labels == largest).astype(np.uint8)

    coverage = mask.mean()

    # Reject only extremely small masks
    if coverage < 0.005:
        raise ValueError(
            f"Leaf mask too small: {coverage:.2%}"
        )

    return mask.astype(bool)



# ==========================================
# COLOR FEATURES (46)
# ==========================================

def f_color(rgb, m):

    hsv = cv2.cvtColor(
        rgb,
        cv2.COLOR_RGB2HSV
    )

    lab = cv2.cvtColor(
        rgb,
        cv2.COLOR_RGB2LAB
    )

    h = hsv[..., 0][m]
    s = hsv[..., 1][m]
    v = hsv[..., 2][m]

    hist = np.concatenate([

        np.histogram(
            h,
            bins=16,
            range=(0, 180),
            density=True
        )[0],

        np.histogram(
            s,
            bins=8,
            range=(0, 256),
            density=True
        )[0],

        np.histogram(
            v,
            bins=8,
            range=(0, 256),
            density=True
        )[0]

    ])

    stats = [

        h.mean(),
        h.std(),

        s.mean(),
        s.std(),

        v.mean(),
        v.std(),

        lab[..., 1][m].mean(),
        lab[..., 1][m].std(),

        lab[..., 2][m].mean(),
        lab[..., 2][m].std()

    ]

    ratios = [

        ((h >= 20) & (h < 35) &
         (s > 60) & (v > 120)).mean(),

        ((h >= 5) & (h < 20) &
         (s > 50) & (v < 190)).mean(),

        (v < 80).mean(),

        ((h >= 35) & (h < 85) &
         (s > 40)).mean()

    ]

    return np.concatenate([
        hist,
        stats,
        ratios
    ])


# ==========================================
# LBP FEATURES (54)
# ==========================================

def f_lbp(gray, m):

    out = []

    for P, R in [
        (8, 1),
        (16, 2),
        (24, 3)
    ]:

        lbp = local_binary_pattern(
            gray,
            P,
            R,
            method="uniform"
        )

        hist = np.histogram(
            lbp[m],
            bins=P + 2,
            range=(0, P + 2),
            density=True
        )[0]

        out.append(hist)

    return np.concatenate(out)


# ==========================================
# GLCM FEATURES (15)
# Mask-aware GLCM
# ==========================================

def f_glcm(gray, m):

    ys, xs = np.where(m)

    if len(ys) == 0:
        raise ValueError("Empty leaf mask.")

    y_min, y_max = ys.min(), ys.max()
    x_min, x_max = xs.min(), xs.max()

    crop = gray[
        y_min:y_max + 1,
        x_min:x_max + 1
    ]

    mask_crop = m[
        y_min:y_max + 1,
        x_min:x_max + 1
    ]

    quantized = (
        crop // 8
    ).astype(np.uint8)

    distances = [1, 3, 5]

    angles = [
        0,
        np.pi / 4,
        np.pi / 2,
        3 * np.pi / 4
    ]

    properties = [
        "contrast",
        "dissimilarity",
        "homogeneity",
        "energy",
        "correlation"
    ]

    results = {
        prop: []
        for prop in properties
    }

    height, width = quantized.shape

    for distance in distances:

        angle_results = {
            prop: []
            for prop in properties
        }

        for angle in angles:

            dr = int(round(
                np.sin(angle) * distance
            ))

            dc = int(round(
                np.cos(angle) * distance
            ))

            y0 = max(0, -dr)
            y1 = min(height, height - dr)

            x0 = max(0, -dc)
            x1 = min(width, width - dc)

            if y1 <= y0 or x1 <= x0:
                continue

            a = quantized[
                y0:y1,
                x0:x1
            ]

            b = quantized[
                y0 + dr:y1 + dr,
                x0 + dc:x1 + dc
            ]

            valid = (
                mask_crop[y0:y1, x0:x1] &
                mask_crop[
                    y0 + dr:y1 + dr,
                    x0 + dc:x1 + dc
                ]
            )

            if not np.any(valid):
                continue

            a = a[valid]
            b = b[valid]

            # Construct symmetric GLCM
            glcm = np.zeros(
                (32, 32),
                dtype=np.float64
            )

            np.add.at(
                glcm,
                (a, b),
                1
            )

            glcm = glcm + glcm.T

            total = glcm.sum()

            if total == 0:
                continue

            glcm /= total

            glcm = glcm[:, :, np.newaxis, np.newaxis]

            for prop in properties:

                value = graycoprops(
                    glcm,
                    prop
                )[0, 0]

                angle_results[prop].append(value)

        for prop in properties:

            if angle_results[prop]:

                results[prop].append(
                    np.mean(angle_results[prop])
                )

            else:

                results[prop].append(0.0)

    # 5 properties x 3 distances = 15 features
    return np.concatenate([
        np.array(results[prop])
        for prop in properties
    ]).astype(np.float32)


# ==========================================
# GABOR FEATURES (24)
# ==========================================

def f_gabor(gray, inner):

    g = gray.astype(
        np.float32
    ) / 255.0

    out = []

    for lambd in (4, 8, 16):

        for theta in np.arange(4) * np.pi / 4:

            k = cv2.getGaborKernel(
                (31, 31),
                sigma=lambd / 2,
                theta=theta,
                lambd=lambd,
                gamma=0.5,
                psi=0
            )

            r = np.abs(
                cv2.filter2D(
                    g,
                    cv2.CV_32F,
                    k
                )
            )[inner]

            out += [
                r.mean(),
                r.std()
            ]

    return np.array(out)


# ==========================================
# ORIENTATION FEATURES (14)
# ==========================================

def f_orient(gray, inner):

    g = cv2.GaussianBlur(
        gray,
        (0, 0),
        1.2
    ).astype(np.float32)

    gx = cv2.Sobel(
        g,
        cv2.CV_32F,
        1,
        0,
        ksize=3
    )

    gy = cv2.Sobel(
        g,
        cv2.CV_32F,
        0,
        1,
        ksize=3
    )

    mag = np.hypot(gx, gy)

    ang = np.mod(
        np.arctan2(gy, gx),
        np.pi
    )

    hist = np.histogram(
        ang[inner],
        bins=12,
        range=(0, np.pi),
        weights=mag[inner]
    )[0]

    hist = hist / (
        hist.sum() + 1e-8
    )

    jxx = (gx * gx)[inner].mean()
    jyy = (gy * gy)[inner].mean()
    jxy = (gx * gy)[inner].mean()

    coherence = (
        np.sqrt(
            (jxx - jyy) ** 2 +
            4 * jxy ** 2
        ) /
        (jxx + jyy + 1e-8)
    )

    edge_density = (
        mag[inner] > 60
    ).mean()

    return np.concatenate([
        hist,
        [coherence, edge_density]
    ])


# ==========================================
# DoG FEATURES (12)
# ==========================================

def f_dog(gray, inner):

    g = gray.astype(np.float32)

    out = []

    for s in (1.5, 3, 6, 12):

        d = np.abs(

            cv2.GaussianBlur(
                g,
                (0, 0),
                s
            )

            -

            cv2.GaussianBlur(
                g,
                (0, 0),
                s * 1.6
            )

        )[inner]

        out += [
            d.mean(),
            d.std(),
            np.percentile(d, 95)
        ]

    return np.array(out)


# ==========================================
# MAIN FEATURE EXTRACTION
# ==========================================

def extract_features(path_or_image):

    rgb = load_image(path_or_image)

    gray = cv2.cvtColor(
        rgb,
        cv2.COLOR_RGB2GRAY
    )

    m = leaf_mask(rgb)

    inner = cv2.erode(
        m.astype(np.uint8),
        np.ones((15, 15), np.uint8)
    ).astype(bool)

    if inner.sum() < 500:
        inner = m

    features = np.concatenate([

        f_color(rgb, m),

        f_lbp(gray, m),

        f_glcm(gray, m),

        f_gabor(gray, inner),

        f_orient(gray, inner),

        f_dog(gray, inner)

    ]).astype(np.float32)

    # Verify feature count
    if len(features) != 165:

        raise ValueError(
            f"Expected 165 features, got {len(features)}"
        )

    return features
