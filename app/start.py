from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import os,webbrowser
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
with ThreadingHTTPServer(('127.0.0.1',8765),SimpleHTTPRequestHandler) as srv:
 print('http://127.0.0.1:8765/')
 webbrowser.open('http://127.0.0.1:8765/')
 srv.serve_forever()
