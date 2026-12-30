# SEO and Portfolio Discoverability

## Identity and authorship

The project is an independent service-information concept by **Kweezi Perez Christopher**. It must not appear to search crawlers as an official URA or government website.

Implemented metadata:
- Full creator name in the HTML author field and route-level metadata.
- JSON-LD `Person` identity with the creator's own website, public GitHub profile and public LinkedIn profile.
- `WebSite` and `WebPage` structured data identify the independent concept and repository.
- Home-page title and social-card title: `Uganda Revenue Information Concept | Independent Redesign`. The creator remains in the author field and structured data, but is intentionally omitted from Open Graph and Twitter/X card titles so shared links describe the project rather than the developer.
- Canonical URLs, unique titles, descriptions, Open Graph/Twitter data and a topic-specific image are generated per route.
- The site's robots rules allow public pages and exclude search results and error routes.
- The XML sitemap is generated from the 100-route concept content registry.

## Portfolio discovery

The deployed site identifies the creator and source repository. For a stronger association in search results, the creator should also maintain a visible project entry and an ordinary HTML backlink on the personal portfolio's [Projects page](https://kweeziperez.com/projects/). The page currently serves as the creator's project index; the owner should confirm that this specific concept is listed there and remains accurately described as independent.

The project can be linked from GitHub profile README, the portfolio project page and relevant professional profiles. Links should use a consistent project name and point to the same canonical live domain and source repository.

## Search Console and indexing actions

Search engines decide whether to crawl, index and rank a page. Metadata and structured data improve clarity but do not guarantee ranking, a knowledge panel or a specific search result.

The domain owner should:
1. Verify the deployed domain property in Google Search Console.
2. Submit `https://ura-revenue-authority-portal.netlify.app/sitemap.xml`.
3. Inspect the home route and representative topic pages for canonical and index status.
4. Check Page Indexing and Enhancements for crawl errors or structured-data warnings.
5. Monitor branded queries for the creator name and project title and resolve duplicate/incorrect URLs.

No Search Console ownership token or fabricated verification status has been added.

## Content and trust

- Page titles describe the task and the project.
- Creator authorship is explicit but does not suggest URA ownership.
- Every page remains visibly labelled as an independent concept.
- Tax and customs details must be source-linked and kept current by an accountable content owner.
- No fabricated government notices, official status, service availability or endorsement claims should be used.
- Images are illustrative and do not claim to show URA staff, premises or systems.

## Technical discoverability

The build creates static route HTML in addition to the React application so crawlers can receive page-specific title, description, canonical, robots, social metadata and JSON-LD without relying entirely on client-side navigation. The sitemap and robots.txt are separate discovery aids; the live URA sitemap was not used to create the navigation coverage audit.
