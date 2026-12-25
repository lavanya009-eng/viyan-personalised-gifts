# VIYAN website
## Structure
*.html = pages, css/style.css = colours and layout, js/products.js = products, js/app.js = features, images/ = your photos

## Edit
- Products and prices: js/products.js (price:null shows "Contact for Price"). Put photos in images/ (under 200 KB each) and set image:"images/name.jpg".
- Your web address: find and replace https://viyan-personalised-gifts-final.dr-lavanyakampa.workers.dev in all .html files, sitemap.xml and robots.txt.

## Run on your computer
Unzip and double-click index.html.

## Publish (Cloudflare via GitHub)
Upload these files to the same place in your repository as the old ones and commit. Keep any wrangler or workflow files already there.

## Google (listing is not automatic)
- Search Console (search.google.com/search-console): add a URL-prefix property, choose "HTML tag", paste the tag inside <head> of index.html, redeploy, Verify. Then submit sitemap.xml under Sitemaps and use URL Inspection > Request indexing.
- Analytics 4 (analytics.google.com): create a property and web stream, copy the Google tag, paste it inside <head> of every page.
- Business Profile (google.com/business): add the business name, category (Gift shop), phone and website; set a service area if you have no shop; complete verification; add real photos and ask real customers for reviews.
