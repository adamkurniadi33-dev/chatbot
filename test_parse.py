#!/usr/bin/env python
# -*- coding: utf-8 -*-
import sys
from pathlib import Path

print("=" * 50)
print("DEBUGGING PATH")
print("=" * 50)

# Tambah project ke sys.path
project_root = Path(__file__).parent
sys.path.insert(0, str(project_root))

print(f"Project root: {project_root}")
print(f"File intents.json ada: {(project_root / 'data' / 'intents.json').exists()}")

# Coba import
try:
    from util import JSONParser
    print("✓ Import JSONParser berhasil")
    
    jp = JSONParser()
    print("✓ Instansiasi JSONParser berhasil")
    
    jp.parse('data/intents.json')
    print("✓ Parse berhasil!")
    print(f"Jumlah intents: {len(jp.intents)}")
    print(f"DataFrame shape: {jp.df.shape}")
    
except Exception as e:
    print(f"✗ Error: {type(e).__name__}")
    print(f"✗ Pesan: {e}")
    import traceback
    traceback.print_exc()
