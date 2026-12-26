# Candidate UI

A React page for managing candidates: add, view, edit, delete, search and filter. It uses the REST API in
the separate [candidate-service](https://github.com/ishasachan/candidate-service) repository.

React 19 · Vite · plain JavaScript and CSS

## Live demo

https://isha-candidate-ui.onrender.com (select **Use demo login**, then **Log in**)

The demo runs on free hosting and sleeps when unused, so the first load can take a few minutes. It holds sample
data only.

## Run it

1. Start the API on port 8080 by following the README in `candidate-service`.
2. Start this UI (needs Node 22 or later):

```bash
npm install
npm run dev
```

Open http://localhost:5173, select **Use demo login**, then **Log in**. The page reloads as you edit.

API calls are passed on to `http://localhost:8080`; to change that, edit `vite.config.js`. `npm run build`
writes the production files to `dist/`. Serve them from the same address as the API, so that `/api` works.

## Where things are

| To change | Edit |
|---|---|
| Calls to the backend, login | `src/api.js` |
| Page state: filters, page, sorting, reloads | `src/CandidatesPage.jsx` |
| Sidebar menu, logo and name | `src/Sidebar.jsx`, `src/Brand.jsx` |
| Search box and filters | `src/Filters.jsx` |
| Candidate table | `src/CandidateList.jsx` |
| Avatar, status badge, skill tags, row buttons | `src/CandidateParts.jsx` |
| Add/edit form, details panel, delete confirmation | `src/CandidateForm.jsx`, `src/CandidateDetails.jsx`, `src/ConfirmDelete.jsx` |
| Status names shown on screen | `src/statuses.js` |
| Icons | `src/Icon.jsx` |
| Colours (listed at the top) and layout | `src/styles.css` |

There are no automated UI tests yet. The [design](https://github.com/ishasachan/candidate-service/blob/main/docs/DESIGN.md) and
[AI usage](https://github.com/ishasachan/candidate-service/blob/main/docs/AI_USAGE.md) documents are in the API repository.
