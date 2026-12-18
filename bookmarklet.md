# Bookmarklet

No extension needed. Create a new bookmark, paste the line below as its **URL**,
and click it on any video page — the cleaned link is copied to your clipboard.

```
javascript:(function(){var k=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_name','si','feature','pp','igsh','igshid','fbclid','mibextid','gclid','dclid','msclkid','twclid','rdt','share_app_id','share_link_id','share_item_id','tt_from','_r','_t','_d','ref','ref_src','ref_url','source'];var u=new URL(location.href);k.forEach(function(p){u.searchParams.delete(p)});u.hash='';var c=u.toString();(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(function(){alert('Clean link copied:\n'+c)}).catch(function(){prompt('Clean link:',c)});})();
```

## How to add it

1. Show your browser's bookmarks bar (`Ctrl/Cmd + Shift + B`).
2. Right-click the bar → **Add page** / **Add bookmark**.
3. Name it `Clean Video Link`, paste the line above into the **URL** field, save.
4. Open any video, click the bookmark → the clean link is on your clipboard.

The cleaned, public link pastes reliably anywhere — including a web downloader
like [Save-Froms](https://save-froms.net) if you want to save a public clip.
