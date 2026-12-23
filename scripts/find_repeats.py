#!/usr/bin/env python3
"""Find photos that are repeated, before adding them to the website.

Compares new photos with every gallery photo on the site and with each other,
and lists the pairs that look alike, then the ones taken seconds apart. It only
points out candidates: open both photos before leaving one out.

Usage:
    python3 scripts/find_repeats.py PHOTO_OR_FOLDER [PHOTO_OR_FOLDER ...]

Pairs that look alike come with a difference: 0 is the same picture, and a copy
of a photo on the site comes out under 1. This finds copies and nearly identical
shots, but not the same pose from another angle: for those, look at the pairs
taken seconds apart, and at the whole batch.
"""

from __future__ import annotations

import argparse
import sys
from datetime import datetime
from pathlib import Path

from PIL import Image, ImageOps

from optimize_images import open_image

GALLERIES = Path(__file__).resolve().parent.parent / 'src/assets/images/galleries'
PHOTO_TYPES = {'.heic', '.heif', '.jpg', '.jpeg', '.png', '.webp'}
GRID = 16
SITE_LIMIT = 12
BATCH_LIMIT = 15
SECONDS_APART = 30

EXIF_DETAILS = 0x8769
DATE_TAKEN = 0x9003


def signature(image: Image.Image) -> bytes:
    """The photo as a tiny 16x16 grey picture, enough to tell photos apart."""
    upright = ImageOps.exif_transpose(image).convert('L')
    return upright.resize((GRID, GRID), Image.LANCZOS).tobytes()


def difference(a: bytes, b: bytes) -> float:
    return sum(abs(x - y) for x, y in zip(a, b)) / len(a)


def time_taken(image: Image.Image) -> datetime | None:
    text = str(image.getexif().get_ifd(EXIF_DETAILS).get(DATE_TAKEN, ''))
    try:
        return datetime.strptime(text.strip('\0 '), '%Y:%m:%d %H:%M:%S')
    except ValueError:
        return None


def find_photos(paths: list[Path]) -> list[Path]:
    photos = []
    for path in paths:
        if path.is_dir():
            photos += sorted(p for p in path.rglob('*') if p.suffix.lower() in PHOTO_TYPES)
        elif path.is_file():
            photos.append(path)
        else:
            sys.exit(f'Not found: {path}')
    return photos


def site_signatures() -> dict[str, bytes]:
    signatures = {}
    for photo in sorted(GALLERIES.glob('*/*.webp')):
        # The small preview is the same picture and much faster to read.
        thumb = photo.parent / 'thumbs' / photo.name
        with Image.open(thumb if thumb.exists() else photo) as image:
            signatures[f'{photo.parent.name}/{photo.name}'] = signature(image)
    return signatures


def print_pairs(title: str, pairs: list[tuple[float, str, str]], unit: str = '') -> None:
    print(f'\n{title}: {len(pairs) or "none"}')
    for amount, a, b in sorted(pairs):
        print(f'  {amount:5.{0 if unit else 1}f}{unit}  {a}  ~  {b}')


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('photos', type=Path, nargs='+')
    args = parser.parse_args()

    photos = find_photos(args.photos)
    if not photos:
        sys.exit('No photos there.')

    new, times = {}, {}
    for photo in photos:
        with open_image(photo) as image:
            times[str(photo)] = time_taken(image)
            new[str(photo)] = signature(image)
    site = site_signatures()
    print(f'{len(new)} new photos, {len(site)} on the site')

    on_site = [
        (diff, name, other)
        for name, sig in new.items()
        for other, other_sig in site.items()
        if (diff := difference(sig, other_sig)) < SITE_LIMIT
    ]
    names = list(new)
    in_batch = [
        (diff, a, b)
        for i, a in enumerate(names)
        for b in names[i + 1:]
        if (diff := difference(new[a], new[b])) < BATCH_LIMIT
    ]
    print_pairs('Look like a photo on the site', on_site)
    print_pairs('Look like each other', in_batch)

    dated = sorted((time, name) for name, time in times.items() if time)
    close = [
        (seconds, a, b)
        for (time_a, a), (time_b, b) in zip(dated, dated[1:])
        if (seconds := (time_b - time_a).total_seconds()) <= SECONDS_APART
    ]
    print_pairs(f'Taken within {SECONDS_APART} seconds', close, unit='s')
    if len(dated) < len(new):
        print(f'\n{len(new) - len(dated)} photos don\'t say when they were taken.')


if __name__ == '__main__':
    main()
