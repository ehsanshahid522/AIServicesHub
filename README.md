# MLAssign — Setup and Run

Quick steps to get this project running on Windows:

1. Install Python (3.10+ recommended) from https://www.python.org/downloads/ and **check "Add Python to PATH"**.
2. Open PowerShell in the project root and run (you may need to allow script execution):
   - `.	emplates\scripts\setup_env.ps1` (or run `.\scripts










If you'd like, I can try to detect your Python and install the packages automatically — tell me to proceed.- Some pipelines in `transformers` require additional packages (tokenizers/sentencepiece). If you see related errors, run `pip install sentencepiece tokenizers`.- If you want GPU support for `torch`, follow installation instructions at https://pytorch.org/get-started/locally/.- If `pyaudio` fails to install on Windows, install the matching wheel from https://www.lfd.uci.edu/~gohlke/pythonlibs/#pyaudio and then `pip install <wheel-file>`.Notes & troubleshooting5. Run the app: `python app.py`4. Install dependencies: `pip install -r requirements.txt` (the `setup_env.ps1` script does this for you)3. Active venv: `. .venv\Scripts\Activate.ps1`un` with ExecutionPolicy bypass)