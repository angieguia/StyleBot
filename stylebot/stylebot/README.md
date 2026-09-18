# StyleBot

An AI Outfit Builder that analyzes your uploaded clothing items, cycles through every outfit combination, and selects the best outfit from your wardrobe based on the vibe you describe.
Upload photos of your tops, bottoms, and shoes, describe the vibe you're going for, and StyleBot picks the best combination from your closet and explains why.

## Setup

1. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Copy the config template and add your key:
   ```bash
   cp js/config.example.js js/config.js
   ```
   Then edit `js/config.js` and replace `YOUR_GEMINI_API_KEY_HERE` with your key.
3. Serve the folder with any static file server (opening `index.html` directly)
   python3 -m http.server 8000
4. Open the printed local URL in your browser.