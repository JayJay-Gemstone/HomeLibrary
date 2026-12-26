# Home Library

Home Library project. This is a simple, static website that lists our books.

The books are in [`src/app/books.json`](src/app/books.json), which is built into the website.

### Visiting

The site is accessible at https://thankful-ground-0bfa2ce03.3.azurestaticapps.net/

### Searching

Search by any words from the title, author or shelf, in any order. Add `read:` or `unread:` followed by `jay`, `gemma` or `both` to filter by who has read a book, such as `unread:jay pratchett`.

### Technologies

Node v24.15+, Angular v22.x, Tailwind

### Running

Run these from the root of the repo:

| Command | What it does |
| --- | --- |
| `npm install` | Installs the dependencies, which is needed the first time |
| `npm start` | Runs the website on http://localhost:4200 |
| `npm test` | Runs the tests |
| `npm run build` | Builds the website into `dist/home-library/browser` |

### Hosting & Deployment

The build output is plain static files, so it can be hosted anywhere. It is currently deployed to an Azure Static Web App.

There is a single hosting environment. Deployments can be triggered manually for any branch, and they are triggered automatically for any changes on `main`, other than to Markdown files.
