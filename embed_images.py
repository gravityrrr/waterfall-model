import re
import base64
import os

key = "c:\\Users\\ravir\\waterfall model\\UML.md"

def generate_mermaid_link(mermaid_code):
    graph_bytes = mermaid_code.encode("utf8")
    base64_bytes = base64.b64encode(graph_bytes)
    base64_string = base64_bytes.decode("ascii")
    return f"https://mermaid.ink/img/{base64_string}"

if os.path.exists(key):
    with open(key, 'r') as f:
        content = f.read()

    # Regex to find mermaid blocks: ```mermaid ... ```
    # using non-greedy match for content
    pattern = re.compile(r'(```mermaid\n)(.*?)(```)', re.DOTALL)

    def replacement(match):
        header = match.group(1)
        code = match.group(2)
        footer = match.group(3)
        
        link = generate_mermaid_link(code.strip())
        return f"{header}{code}{footer}\n\n![Diagram]({link})\n"

    new_content = pattern.sub(replacement, content)

    with open(key, 'w') as f:
        f.write(new_content)
    
    print("Updated UML.md with image links.")
else:
    print(f"File {key} not found.")
