夏 Thomas's Gallery — Netlify version

WHAT'S INCLUDED
- index.html, style.css, script.js
- build.js to generate photos.json from the photos folder during deployment
- netlify.toml with the build command and publish directory
- photos/ folder for your images

HOW TO DEPLOY
1. Extract this folder.
2. Put your JPG/JPEG/PNG/WEBP/GIF/TIF/TIFF images in photos/.
3. Upload/push the entire folder to a GitHub repository.
4. In Netlify, choose Add new site > Import an existing project.
5. Connect the repository and deploy.
   The included netlify.toml configures:
       Build command: node build.js
       Publish directory: .
6. When you add more photos later, commit/push the changes. Netlify will rebuild,
   regenerate photos.json, and publish the updated gallery.

IMPORTANT ABOUT "AUTOMATIC"
A static Netlify website cannot scan your computer's folder after deployment.
The build script scans photos/ each time Netlify deploys. Therefore, adding photos
locally and redeploying (for example, by pushing to GitHub) updates the live gallery.
The Refresh button reloads the current deployed photo list; it does not upload files.

PHOTO DATES
The browser reads EXIF DateTimeOriginal / DateTimeDigitized / DateTime from supported
image files using ExifReader loaded from jsDelivr. If no capture date exists, the
gallery says "Capture date unavailable". PNG files and some edited/exported photos
may not contain EXIF capture dates.

No Python, PHP, Java, database, or server-side runtime is required.
