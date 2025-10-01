import csv
import json
from typing import Dict, List

# Dictionary of word meanings
MEANINGS: Dict[str, str] = {
    "abound": "to exist in great numbers or amounts",
    "amorphous": "having no definite form or shape",
    "austere": "severe or strict in manner; stern; harsh",
    "belie": "to give a false representation; contradict",
    "capricious": "impulsive and unpredictable",
    "cerebral": "intellectual rather than emotional",
    "congenial": "pleasant and friendly; agreeable",
    "conspicuous": "easily seen or noticed; obvious",
    "cursory": "hasty and superficial",
    "daunting": "seeming difficult to deal with; intimidating",
    "deify": "to make a god of; idolize",
    "didactic": "intended to teach or instruct",
    "disseminate": "to spread or disperse (information, ideas, etc.)",
    "feasible": "capable of being done; practicable",
    "flout": "to openly disregard (a rule, law, convention, etc.)",
    "homogeneous": "of the same kind; uniform",
    "humdrum": "lacking excitement; dull",
    "insipid": "lacking flavor; bland; uninteresting",
    "loquacious": "tending to talk a great deal; talkative",
    "misanthropic": "disliking humankind and avoiding human society",
    "misnomer": "a wrong or inappropriate name or designation",
    "negligent": "failing to take proper care; careless",
    "obsequious": "obedient or attentive in an excessive or servile way",
    "placate": "to make someone less angry or hostile",
    "proclivity": "a tendency to do something; inclination",
    "puerile": "childishly silly and trivial",
    "quixotic": "exceedingly idealistic; unrealistic and impractical",
    "spendthrift": "a person who spends money wastefully",
    "taciturn": "reserved or uncommunicative in speech; saying little",
    "wary": "feeling or showing caution about possible dangers",
    
    # Group 2
    "adulterate": "to make impure by adding inferior materials or elements",
    "advocate": "to publicly recommend or support",
    "aggrandize": "to increase the power, status, or wealth of",
    "alacrity": "cheerful readiness, promptness, or willingness",
    "ameliorate": "to make or become better; improve",
    "amenable": "open and responsive to suggestion; easily persuaded",
    "anachronistic": "belonging to a period other than that being portrayed",
    "audacious": "showing a willingness to take bold risks; daring",
    "avaricious": "having or showing an extreme greed for wealth or material gain",
    "banal": "so lacking in originality as to be obvious and boring",
    "benign": "gentle and kindly; not harmful",
    "brazen": "bold and without shame",
    "calumny": "making false statements to damage someone's reputation",
    "candid": "truthful and straightforward; frank",
    "castigate": "to reprimand severely"
    # Add more meanings as needed
}

def process_csv(filename: str) -> List[List[Dict[str, str]]]:
    groups: List[List[Dict[str, str]]] = [[] for _ in range(38)]
    current_group = 0
    
    with open(filename, 'r', encoding='utf-8') as file:
        reader = csv.reader(file)
        next(reader)  # Skip header
        next(reader)  # Skip test info
        
        for row in reader:
            if not row or not any(row):
                continue
                
            if row[0].startswith('Group'):
                group_match = [int(s) for s in row[0].split() if s.isdigit()]
                if group_match:
                    current_group = group_match[0] - 1
                continue
            
            for i in range(0, len(row), 2):
                word = row[i].strip()
                if word and not word.startswith('Take Test'):
                    group_idx = current_group + (i // 2)
                    if group_idx < 38:
                        word_obj = {
                            "word": word,
                            "meaning": MEANINGS.get(word.lower(), "Definition not provided yet")
                        }
                        groups[group_idx].append(word_obj)
    
    return groups

def create_js_file(groups: List[List[Dict[str, str]]], output_file: str):
    js_content = "// GRE Vocabulary Words organized by groups from Greg Mat\n"
    js_content += f"export const allGroups = {json.dumps(groups, indent=2)};\n"
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(js_content)

if __name__ == "__main__":
    groups = process_csv('greg_vocab.csv')
    create_js_file(groups, 'data/gre_words.js')