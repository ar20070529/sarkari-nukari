import pytest
import socket
import subprocess
import time
import os

@pytest.fixture(scope="session")
def app_url():
    """Returns the base URL of the running application."""
    url = "http://localhost:3000"
    # Verify that the server is actually running on port 3000, if not, attempt to start it
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    result = sock.connect_ex(('127.0.0.1', 3000))
    sock.close()

    if result != 0:
        print("Server not running. Starting production server on port 3000...")
        # Start server
        env = os.environ.copy()
        env["NODE_ENV"] = "production"
        process = subprocess.Popen(
            ["node", "server/index.js"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            env=env
        )
        time.sleep(2)  # Wait for server to boot
        yield url
        process.terminate()
        process.wait()
    else:
        yield url
