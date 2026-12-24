# Liftverse phone install

Liftverse is packaged as an installable, offline-first web app. It needs to be opened from an HTTPS website for the first install; opening `index.html` directly from a file does not enable installation or offline caching.

## Install

1. Publish the contents of this folder at the root of a static HTTPS website.
2. Open that website on your phone while connected to the internet.
3. On Android, tap **Install app** in Liftverse (or use Chrome’s menu and choose **Install app**).
4. On iPhone, open the site in Safari, tap **Share**, then **Add to Home Screen**.
5. Launch Liftverse from its new home-screen icon. After its first online load, the app shell can open offline.

## Move your existing training data

On the device that has your current Liftverse data, open the app and choose **Profile → Export backup**. Transfer the downloaded JSON file to your phone, open Liftverse there, choose **Profile → Import backup**, and select that file. Import replaces the phone browser’s current Liftverse data.

## Updates

When updated files are published to the same website, open Liftverse on your phone while online. The app refreshes to the latest version and caches it for offline use. Your workout data remains in the phone’s local browser storage.
