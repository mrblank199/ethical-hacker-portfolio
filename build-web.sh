#!/bin/sh
# Copy the static site into www/ for the Android (Capacitor) build
rm -rf www && mkdir www && cp -r index.html style.css script.js assets www/
