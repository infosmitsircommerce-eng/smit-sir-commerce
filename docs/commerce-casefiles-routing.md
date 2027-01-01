# Preview routing repair

Observed READY deployment b364bff: /universe returned 404, /universe-casefiles and /universe-casefiles.html returned 200 and correct content. The project enables cleanUrls, so rewrite destinations must omit the .html extension. Point both Universe rewrites to /universe-casefiles and explicitly preserve noindex headers on clean URL. Keep preview-only; production unchanged.
