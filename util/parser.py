import json
import pandas as pd
from random import choice
from pathlib import Path


class JSONParser:
    def __init__(self):
        self.text = []
        self.intents = []
        self.responses = {}

    def parse(self, json_path):
        # Konversi ke Path object
        json_path = Path(json_path)
        
        # Jika path relatif, resolve dari folder project
        if not json_path.is_absolute():
            project_root = Path(__file__).parent.parent
            json_path = project_root / json_path
        
        # Debug output
        print(f"[DEBUG] Membuka file: {json_path}")
        print(f"[DEBUG] File exists: {json_path.exists()}")
        
        if not json_path.exists():
            raise FileNotFoundError(f"File tidak ditemukan: {json_path}")
        
        with open(json_path, 'r', encoding='utf-8') as data_file:
            content = data_file.read()
            if not content.strip():
                raise ValueError(f"File kosong: {json_path}")
            self.data = json.loads(content)

        for intent in self.data['intents']:
            for pattern in intent['patterns']:
                self.text.append(pattern)
                self.intents.append(intent['tag'])
            for resp in intent['responses']:
                if intent['tag'] in self.responses.keys():
                    self.responses[intent['tag']].append(resp)
                else:
                    self.responses[intent['tag']] = [resp]

        self.df = pd.DataFrame({'text_input': self.text,
                                'intents': self.intents})

        print(
            f"[INFO] Data JSON converted to DataFrame with shape : {self.df.shape}")

    def get_dataframe(self):
        return self.df

    def get_response(self, intent):
        return choice(self.responses[intent])

