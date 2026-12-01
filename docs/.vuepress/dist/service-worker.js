/**
 * Welcome to your Workbox-powered service worker!
 *
 * You'll need to register this file in your web app and you should
 * disable HTTP caching for this file too.
 * See https://goo.gl/nhQhGp
 *
 * The rest of the code is auto-generated. Please don't update this file
 * directly; instead, make changes to your Workbox build configuration
 * and re-run your build process.
 * See https://goo.gl/2aRDsh
 */

importScripts("https://storage.googleapis.com/workbox-cdn/releases/4.3.1/workbox-sw.js");

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/**
 * The workboxSW.precacheAndRoute() method efficiently caches and responds to
 * requests for URLs in the manifest.
 * See https://goo.gl/S9QRab
 */
self.__precacheManifest = [
  {
    "url": "404.html",
    "revision": "a3aef61ef6d93b60ab6ec56f7be203a2"
  },
  {
    "url": "admonitions.html",
    "revision": "e9ae32f3b3d05ed98fadb91db9457e83"
  },
  {
    "url": "assets/css/0.styles.dab617a5.css",
    "revision": "4da540e004aabdada0f1d38ae08e1c9f"
  },
  {
    "url": "assets/img/search.83621669.svg",
    "revision": "83621669651b9a3d4bf64d1a670ad856"
  },
  {
    "url": "assets/js/10.66832595.js",
    "revision": "d17ebfc845c38d51964e4d16668b1776"
  },
  {
    "url": "assets/js/11.8ac1f6f1.js",
    "revision": "272cfcde9b8588b10b70e628500c6733"
  },
  {
    "url": "assets/js/12.9c7825aa.js",
    "revision": "b3acf81374db47ee06f8aff2a5a4479c"
  },
  {
    "url": "assets/js/13.fe885e61.js",
    "revision": "656f14a6fc40389e9d3165f64800c65c"
  },
  {
    "url": "assets/js/14.ac482797.js",
    "revision": "e36aab679cad66f00da13c8a9d84a581"
  },
  {
    "url": "assets/js/15.e92e3e55.js",
    "revision": "19933889152a8cc2c66bd5148382982a"
  },
  {
    "url": "assets/js/16.9299417c.js",
    "revision": "4f6cf1c0b5ad51e87ee30950d1c27906"
  },
  {
    "url": "assets/js/17.73a91987.js",
    "revision": "d86fe5170502e691d119325bd9798dd8"
  },
  {
    "url": "assets/js/18.686e0d12.js",
    "revision": "e65d217c78a86aa261a4041e8a44a6f1"
  },
  {
    "url": "assets/js/19.1aecde09.js",
    "revision": "db7148660b4aeedfb8091a478eda9d1e"
  },
  {
    "url": "assets/js/2.e76806ae.js",
    "revision": "c67e8b3c237e1e87f9dd3b6ecd4779ef"
  },
  {
    "url": "assets/js/20.8e2572a5.js",
    "revision": "8df975716d4db35e3f930432c162d215"
  },
  {
    "url": "assets/js/21.ed7eb8a3.js",
    "revision": "f9efc788823b7741a9276ea93f36a4ca"
  },
  {
    "url": "assets/js/22.a6eb6bdd.js",
    "revision": "0025980ecb50a7c6d2f5045ad64a6ce5"
  },
  {
    "url": "assets/js/23.e948a77d.js",
    "revision": "7b596fc02cfb162120f9b0b5fd28cc09"
  },
  {
    "url": "assets/js/3.f70f04ef.js",
    "revision": "ea8bff687c3da66784aacba8d5a1dcef"
  },
  {
    "url": "assets/js/4.4754bf0a.js",
    "revision": "a95bbe35321a7e192e77b11ac7c4ed6d"
  },
  {
    "url": "assets/js/5.76d3920f.js",
    "revision": "a942cc477d1c9b818955a958fd67cefa"
  },
  {
    "url": "assets/js/6.7b17aa1c.js",
    "revision": "75fcca5d43606157eee3248eaab3cb0f"
  },
  {
    "url": "assets/js/7.e8c686a8.js",
    "revision": "b6a1bd99d605c95cf5d9d574a10159ae"
  },
  {
    "url": "assets/js/8.519667f2.js",
    "revision": "8578419db4e9e536b44c26ceb7202eb9"
  },
  {
    "url": "assets/js/9.cc2bd437.js",
    "revision": "7394b5eb8a85d4a92817b15b23cee0a1"
  },
  {
    "url": "assets/js/app.e85e1b61.js",
    "revision": "7ee539fb2403ee19c6cb9f893bb77330"
  },
  {
    "url": "basketball.html",
    "revision": "03d835f1f758106ccb02e7eb383125db"
  },
  {
    "url": "charts-math.html",
    "revision": "d53c33445a2d95800f8ec7007de1bbe8"
  },
  {
    "url": "contact.html",
    "revision": "a7d0718740b1ce719ea568978156d2c2"
  },
  {
    "url": "custom-components.html",
    "revision": "4f71c0be909e7de0b82126fa824f0eb6"
  },
  {
    "url": "diagrams.html",
    "revision": "a8eafdf911aeb0f7ae78b794b38ec49d"
  },
  {
    "url": "index.html",
    "revision": "df59ebc91df06a0b725cb87dc0f33975"
  },
  {
    "url": "myAvatar.png",
    "revision": "b76db1e62eb8e7fca02a487eb3eac10c"
  }
].concat(self.__precacheManifest || []);
workbox.precaching.precacheAndRoute(self.__precacheManifest, {});
addEventListener('message', event => {
  const replyPort = event.ports[0]
  const message = event.data
  if (replyPort && message && message.type === 'skip-waiting') {
    event.waitUntil(
      self.skipWaiting().then(
        () => replyPort.postMessage({ error: null }),
        error => replyPort.postMessage({ error })
      )
    )
  }
})
