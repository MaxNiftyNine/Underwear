 (() => {
     const redirectShorts = () => {
         const shortsMatch = window.location.pathname.match(/^\/shorts\/([^/?#]+)/);
         if (!shortsMatch) return;

         const videoId = shortsMatch[1];
         const targetUrl = new URL(window.location.href);
         targetUrl.pathname = "/watch";
         targetUrl.search = `?v=${videoId}`;

         if (window.location.href !== targetUrl.href) {
             window.location.replace(targetUrl.href);
         }
     };

     const removeShortsShelves = () => {
         document.querySelectorAll("ytd-reel-shelf-renderer").forEach(el => el.remove());
     };

     const removeRichSections = () => {
         document.querySelectorAll("ytd-rich-section-renderer").forEach(el => el.remove());
     };

     const removeMetadataBadges = () => {
         document
             .querySelectorAll(
                 ".yt-content-metadata-view-model__metadata-row.yt-content-metadata-view-model__metadata-row--metadata-row-wrap"
             )
             .forEach(el => el.remove());
     };

     const cleanPage = () => {
         removeShortsShelves();
         removeRichSections();
         removeMetadataBadges();
     };

     const wrapHistory = (methodName) => {
         const original = history[methodName];
         history[methodName] = function (...args) {
             const result = original.apply(this, args);
             redirectShorts();
             cleanPage();
             return result;
         };
     };

     wrapHistory("pushState");
     wrapHistory("replaceState");

     window.addEventListener("popstate", redirectShorts);

     document.addEventListener("yt-navigate-finish", () => {
         redirectShorts();
         cleanPage();
     });

     const observer = new MutationObserver(() => cleanPage());
     observer.observe(document.documentElement || document, {
         childList: true,
         subtree: true
     });

     redirectShorts();
     cleanPage();
 })();
