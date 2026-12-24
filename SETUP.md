# Setting up the PC

About 30 minutes, once. Steps marked **you** need your own sign-in; Claude can do the rest.

1. **Install the tools** (PowerShell):
   ```
   winget install Python.Python.3.12
   winget install OpenJS.NodeJS.LTS
   winget install Git.Git
   winget install Gyan.FFmpeg
   ```
   Install Claude Code, then run `claude` once and sign in (**you**). Open a new PowerShell window afterwards.
2. **Get the project** into a short path, because Windows trips over long ones:
   ```
   git clone https://github.com/ojasguptaa/YT-Automation C:\shorts
   cd C:\shorts
   python -m pip install -r requirements.txt
   ```
3. **Bring in the first Short.** Copy its `brand` folder to `C:\shorts\brand` and its `001-mud-vs-magnets` folder to `C:\shorts\shorts\001-mud-vs-magnets`. Every new Short copies that look.
4. **Google login file (you).** It must be a new one:
   - Go to console.cloud.google.com with the Google account that owns the channel. Create a project. Turn on **YouTube Data API v3** and **YouTube Analytics API**.
   - When it asks who the app is for, choose **Personal**. The older "External, testing" kind signs you out every 7 days, which would stop uploads, and an existing app can't be switched to Personal. If Personal isn't offered, choose External, add yourself as a test user, and expect to repeat step 5 weekly.
   - Create an OAuth client of type **Desktop app**, download it, and save it as `C:\shorts\scripts\client_secrets.json`. Never share or commit it.
5. **Link YouTube (you):** `python scripts\upload.py --link`. Tick all three permissions: upload, view your channel, view its statistics. It prints the channel's name; check it's the right one.
6. **Check everything:** `python scripts\doctor.py`. Fix the lines that start with FIX.
7. **Load the ideas:**
   ```
   python scripts\factory.py import
   python scripts\factory.py adopt 1 shorts/001-mud-vs-magnets
   ```
   The second line marks episode 1 as already made.
8. **Test on two ideas:** `python scripts\factory.py run --only 2,3`. Watch both.
9. **Run it all the time:** `powershell -ExecutionPolicy Bypass -File scripts\install_task.ps1`, and set Windows to never sleep (Settings > System > Power). It works while you are signed in, also with the screen locked.
10. **Start publishing:** set `"uploads_enabled": true` in `shorts.config.json` and restart the factory. Approved Shorts then get the next free publish time.
