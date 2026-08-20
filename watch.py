import os
import time
import subprocess

file_to_watch = "resume.txt"
script_to_run = "main.py"

print(f"============================================================")
print(f"  Watching '{file_to_watch}' for modifications...  ")
print(f"  Press Ctrl+C to stop.                                     ")
print(f"============================================================")

try:
    last_mtime = os.path.getmtime(file_to_watch)
except OSError:
    print(f"Error: Required file '{file_to_watch}' not found.")
    exit(1)

while True:
    try:
        time.sleep(1)
        current_mtime = os.path.getmtime(file_to_watch)
        if current_mtime != last_mtime:
            print(f"\n[WATCH] Modification detected in '{file_to_watch}'.")
            print("[INFO] Regenerating portfolio...")
            # Run the generator script
            subprocess.run(["python", script_to_run])
            last_mtime = current_mtime
    except KeyboardInterrupt:
        print("\nStopping watch mode. Goodbye!")
        break
