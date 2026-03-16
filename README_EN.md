# Gemini Chat Sidebar

> 🚀 A lightweight, draggable browser extension that provides a convenient sidebar table of contents (TOC) for the Gemini web interface.

When engaging in long, multi-turn conversations with AI, it can be frustrating to scroll endlessly to find a specific past query. This project automatically extracts your chat history and generates a floating, interactive TOC on the right side of the page, giving you full control over your conversation flow with one-click navigation.

## ✨ Key Features

* **📑 Auto-Generated TOC**: Intelligently captures your prompts on the current page and creates a numbered list with text snippets.
* **🖱️ Smooth Scrolling**: Click any item in the TOC to instantly and smoothly scroll to the corresponding chat bubble.
* **🔄 Dynamic Observer & Refresh**: Real-time monitoring of DOM changes automatically updates the TOC when you send a new message. A manual refresh button is also included as a fallback.
* **🖐️ Draggable & Edge-Snapping**: Grab the header to drag the sidebar anywhere. Drag it to the right edge of your screen, and it will neatly collapse into a minimal button, ensuring your reading area remains unobstructed.
* **🌓 Dark Mode Support**: The UI seamlessly adapts to your browser's preferred color scheme (Light/Dark mode) for a native look and feel.

## 🛠️ Installation Guide (Developer Mode)

This project is currently in its early open-source stage and is not yet available on browser extension stores. Please follow these steps to install it manually on Chromium-based browsers (e.g., Edge, Chrome):

1. **Download Code**: Click the green `Code` button on this GitHub page, select `Download ZIP`, and extract it to a dedicated folder.
2. **Open Extensions Page**:
   * Edge: Type `edge://extensions/` in the address bar.
   * Chrome: Type `chrome://extensions/` in the address bar.
3. **Enable Developer Mode**: Toggle the **"Developer mode"** switch on the left sidebar (or top right corner).
4. **Load Extension**: Click the **"Load unpacked"** button and select the folder you just extracted.
5. **Done!**: Open or refresh the [Gemini web page](https://gemini.google.com/), and you will see your new chat sidebar!

## 💻 Tech Stack

* Vanilla JavaScript (ES6+)
* CSS3 (Flexbox, CSS Variables, Media Queries)
* Manifest V3 Extension Architecture
* Zero third-party dependencies. Extremely lightweight.

## 📄 License

This project is licensed under the [MIT License](LICENSE). Feel free to use, modify, or submit Pull Requests to help improve this tool!
