# Integrating Movie API

## Search History

Created a collection to store movie searches performed by users.

### Stored Data

- User ID
- Search Query
- Seached At

### Purpose

- Track user searches
- Build search history feature
- Prepare for Redis caching comparison

---

## Search Movies API

### Endpoint

```http
GET /api/movies/search?query=batman
```

### Current Flow

User Search
↓
Call OMDB API
↓
Save Search History
↓
Return Movies

### Notes

- Every request currently calls OMDB API.
- No caching implemented yet.

---

## Dashboard UI

### Completed

- Search Input
- Search Button
- Enter Key Search
- Loading State
- Empty State
- Movie Results Grid

### Movie Card Data

- Poster
- Title
- Year
- IMDB ID

---

## Current Architecture

Frontend
↓
Express API
↓
MongoDB
↓
OMDB API
