"""Serve two builds of the site on this computer, an old one on port 5291 and a new one on 5292.

    python3 ai-scripts/compare_versions/serve.py OLD/web/public NEW/web/public

Each needs its dashboard built (web/public/dashboard/). Stop it when you finish. To make the old one:
    mkdir base && git archive f2996e5 | tar -x -C base
    cp -R web/dashboard/node_modules base/web/dashboard/ && (cd base/web/dashboard && npm run build)
"""
import functools, http.server, sys, threading


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()


for port, folder in ((5291, sys.argv[1]), (5292, sys.argv[2])):
    server = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(H, directory=folder))
    threading.Thread(target=server.serve_forever).start()
