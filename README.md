# VIYAN website
## Structure
*.html = pages, css/style.css = colours and layout, js/products.js = products, js/app.js = features, images/ = your photos

## Edit
- Products and prices: js/products.js (price:null shows "Contact for Price"). Put photos in images/ (under 200 KB each) and set image:"images/name.jpg".
- Your web address: find and replace https://viyan-gifts.netlify.app in all .html files, sitemap.xml and robots.txt.

## Run on your computer
Unzip and double-click index.html.

## Publish on Netlify
1. Sign in at app.netlify.com. 2. Add new project > Deploy manually. 3. Drag the unzipped viyan folder in. 4. Set the site name. To update, drag the folder again under Deploys.

## Google (listing is not automatic)
- Search Console (search.google.com/search-console): add a URL-prefix property, choose "HTML tag", paste the tag inside <head> of index.html, redeploy, Verify. Then submit sitemap.xml under Sitemaps and use URL Inspection > Request indexing.
- Analytics 4 (analytics.google.com): create a property and web stream, copy the Google tag, paste it inside <head> of every page.
- Business Profile (google.com/business): add the business name, category (Gift shop), phone and website; set a service area if you have no shop; complete verification; add real photos and ask real customers for reviews.
