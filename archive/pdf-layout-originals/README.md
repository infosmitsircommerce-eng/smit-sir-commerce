# Original PDF bytes retained before layout repair

Audit date: 26 December 2026 (Asia/Kolkata).

Two NET/GSET Marketing PDFs had horizontal process diagrams extending beyond their A4 page boundary. All original process labels were recoverable by inspecting the original PDF content outside that boundary. The repaired public files wrap those same labels within the original diagram area. No educational wording was added or removed.

| Original file | Repaired pages | Original SHA-256 | Repaired SHA-256 |
| --- | --- | --- | --- |
| `net-gset/u8c1-unit8-ch01-core-marketing-stp-product-consumer.pdf` | 7, 11 | `b3702cfbabb658c889e8e3b9546bb1f7597e314ad7673a78e2d3645d1f4a7918` | `c785d794f7a20d1b7d2af947e6eaf4386fb1e7c609370dc032f480ff1ec0325d` |
| `net-gset/u8c2-unit8-ch02-pricing-promotion-distribution-modern-marketing.pdf` | 8 | `b5d6b81dc3cb97db9c121d6fbdd157670a1573d85542a5c96adf7368281fd3f9` | `2885ed2cfe07a869fec5665c5d65f2eee5830a4b2126e2d54ef5d1955c92f5d0` |

The repaired files remain at the matching paths under `public/net-gset-pdfs/frozen/`. The existing NET/GSET sync script retains valid files already at those destinations, so subsequent builds preserve these repairs rather than fetching the older upstream copies.

Verification: both PDFs retain 29 pages and 33 bookmarks, with the same bookmark destinations. Every page renders successfully. All unaffected pages produce identical raster output. On the three affected pages, all text outside the repaired diagram retains identical wording and coordinates; minor antialiasing differences result from PDF content stream normalization. All process labels now fit inside the page. Each repaired page was visually inspected.

These original bytes are an audit backup and must stay outside the public deployment directory.
