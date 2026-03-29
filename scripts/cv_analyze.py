#!/usr/bin/env python3
"""
CV Analysis Bridge Script
=========================
Called by Node.js as a subprocess.
Reads base64-encoded JPEG from stdin.
Writes JSON results to stdout.

Node.js calls:
  python3 scripts/cv_analyze.py
  -> writes base64 image to stdin
  -> reads JSON from stdout

Requires: opencv-python-headless mediapipe numpy pillow
"""
import sys
import json
import base64
import io
import os

# Add the skinvision-backend to path so we can import the CV modules
BACKEND_PATH = os.environ.get('CV_BACKEND_PATH', './skinvision-backend')
sys.path.insert(0, BACKEND_PATH)


def analyze(image_bytes: bytes) -> dict:
    """Run full CV pipeline on image bytes."""
    try:
        import numpy as np
        from PIL import Image as PILImage

        # Convert bytes to numpy BGR array (OpenCV format)
        img = PILImage.open(io.BytesIO(image_bytes)).convert('RGB')
        img_array = np.array(img)
        bgr = img_array[:, :, ::-1].copy()  # RGB → BGR

        # Try importing and running the full CV pipeline
        from ai.face_detector       import FaceDetector
        from ai.skin_extractor      import SkinExtractor
        from ai.texture_analyzer    import TextureAnalyzer
        from ai.color_analyzer      import ColorAnalyzer
        from ai.redness_detector    import RednessDetector
        from ai.brightness_analyzer import BrightnessAnalyzer

        detector    = FaceDetector()
        extractor   = SkinExtractor()
        texture_a   = TextureAnalyzer()
        color_a     = ColorAnalyzer()
        redness_a   = RednessDetector()
        brightness_a = BrightnessAnalyzer()

        # Run detection
        face_result = detector.detect(bgr)
        if not face_result or not face_result.get('landmarks'):
            return get_mock_signals()

        landmarks   = face_result['landmarks']
        skin_roi    = extractor.extract(bgr, landmarks)

        # Run analyzers
        texture     = texture_a.analyze(skin_roi)
        color       = color_a.analyze(skin_roi)
        redness     = redness_a.analyze(skin_roi)
        brightness  = brightness_a.analyze(skin_roi)

        signals = {**texture, **color, **redness, **brightness}

        return {'version': '1.0.0', 'signals': signals}

    except ImportError as e:
        # CV modules not available — return mock signals
        sys.stderr.write(f'CV import error: {e}\n')
        return get_mock_signals()

    except Exception as e:
        sys.stderr.write(f'CV analysis error: {e}\n')
        return get_mock_signals()


def get_mock_signals() -> dict:
    """Return plausible mock signals when CV is unavailable."""
    import random
    return {
        'version': '1.0.0-mock',
        'signals': {
            'texture_uniformity':  round(random.uniform(0.45, 0.75), 4),
            'wrinkle_score':       round(random.uniform(0.15, 0.45), 4),
            'redness_score':       round(random.uniform(0.10, 0.40), 4),
            'acne_density':        round(random.uniform(0.05, 0.25), 4),
            'pigmentation_score':  round(random.uniform(0.20, 0.50), 4),
            'hydration_estimate':  round(random.uniform(0.50, 0.80), 4),
            'dark_circles_score':  round(random.uniform(0.10, 0.35), 4),
            'brightness_score':    round(random.uniform(0.45, 0.70), 4),
            'large_pores':         False,
            'laplacian_variance':  round(random.uniform(400, 900), 2),
            'mean_saturation':     round(random.uniform(60, 90), 2),
            'mean_brightness':     round(random.uniform(130, 175), 2),
            'mean_luminance':      round(random.uniform(110, 155), 2),
        }
    }


if __name__ == '__main__':
    try:
        # Read base64-encoded image from stdin
        raw = sys.stdin.read().strip()
        if not raw:
            print(json.dumps(get_mock_signals()))
            sys.exit(0)

        image_bytes = base64.b64decode(raw)
        result      = analyze(image_bytes)
        print(json.dumps(result))

    except Exception as e:
        sys.stderr.write(f'Fatal error: {e}\n')
        print(json.dumps(get_mock_signals()))
