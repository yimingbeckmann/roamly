#!/usr/bin/env python3
"""Add Roamly origin + cache behavior to mingllm.com CloudFront distribution."""
import json
import sys

SRC = "/Users/yiming/travel-planner/deploy/cf/cf-original.json"
DST = "/Users/yiming/travel-planner/deploy/cf/cf-patched.json"
ETAG_OUT = "/Users/yiming/travel-planner/deploy/cf/etag.txt"

ROAMLY_LAMBDA_DOMAIN = "fzrrjvan2yvrzflogyydwi5zwm0nfmji.lambda-url.us-east-2.on.aws"
ROAMLY_PATH_PREFIX = "demo-roamly-will-move-to-real-site-soon-tesla_19-thatguybob"
ROAMLY_ORIGIN_ID = "roamly-lambda"

with open(SRC) as f:
    data = json.load(f)

etag = data["ETag"]
cfg = data["DistributionConfig"]

# Save ETag separately
with open(ETAG_OUT, "w") as f:
    f.write(etag)

# 1. Add origin if not present
existing_origin_ids = {o["Id"] for o in cfg["Origins"]["Items"]}
if ROAMLY_ORIGIN_ID not in existing_origin_ids:
    new_origin = {
        "Id": ROAMLY_ORIGIN_ID,
        "DomainName": ROAMLY_LAMBDA_DOMAIN,
        "OriginPath": "",
        "CustomHeaders": {"Quantity": 0},
        "CustomOriginConfig": {
            "HTTPPort": 80,
            "HTTPSPort": 443,
            "OriginProtocolPolicy": "https-only",
            "OriginSslProtocols": {"Quantity": 1, "Items": ["TLSv1.2"]},
            "OriginReadTimeout": 60,
            "OriginKeepaliveTimeout": 5,
        },
        "ConnectionAttempts": 3,
        "ConnectionTimeout": 10,
        "OriginShield": {"Enabled": False},
        "OriginAccessControlId": "",
    }
    cfg["Origins"]["Items"].append(new_origin)
    cfg["Origins"]["Quantity"] = len(cfg["Origins"]["Items"])
    print(f"[+] added origin {ROAMLY_ORIGIN_ID}")
else:
    print(f"[=] origin {ROAMLY_ORIGIN_ID} already present; skipping")

# 2. Add cache behavior if not present
cb = cfg.setdefault("CacheBehaviors", {"Quantity": 0, "Items": []})
if cb["Quantity"] == 0:
    cb["Items"] = []

existing_patterns = {b["PathPattern"] for b in cb["Items"]}
pattern = f"{ROAMLY_PATH_PREFIX}*"
if pattern not in existing_patterns:
    new_behavior = {
        "PathPattern": pattern,
        "TargetOriginId": ROAMLY_ORIGIN_ID,
        "TrustedSigners": {"Enabled": False, "Quantity": 0},
        "TrustedKeyGroups": {"Enabled": False, "Quantity": 0},
        "ViewerProtocolPolicy": "redirect-to-https",
        "AllowedMethods": {
            "Quantity": 7,
            "Items": ["GET", "HEAD", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
            "CachedMethods": {"Quantity": 2, "Items": ["GET", "HEAD"]},
        },
        "SmoothStreaming": False,
        "Compress": True,
        "LambdaFunctionAssociations": {"Quantity": 0},
        "FunctionAssociations": {"Quantity": 0},
        "FieldLevelEncryptionId": "",
        # Managed-CachingDisabled
        "CachePolicyId": "4135ea2d-6df8-44a3-9df3-4b5a84be39ad",
        # Managed-AllViewerExceptHostHeader (forwards everything from viewer except Host)
        "OriginRequestPolicyId": "b689b0a8-53d0-40ab-baf2-68738e2966ac",
    }
    # insert at the front so it has highest precedence (no overlap exists, but safer)
    cb["Items"].insert(0, new_behavior)
    cb["Quantity"] = len(cb["Items"])
    print(f"[+] added behavior {pattern} → {ROAMLY_ORIGIN_ID}")
else:
    print(f"[=] behavior {pattern} already present; skipping")

with open(DST, "w") as f:
    json.dump(cfg, f, indent=2)
print(f"[ok] patched config at {DST} (etag={etag})")
