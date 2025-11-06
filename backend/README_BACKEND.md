# Backend (Ads API)

## Requirements
- .NET 8 SDK

## Run
1. `cd backend`
2. `dotnet restore`
3. `dotnet run`

API endpoints (default HTTPS port shown by `dotnet run`):
- GET  /api/ads
- GET  /api/ads/{id}
- POST /api/ads
- PUT  /api/ads/{id}
- DELETE /api/ads/{id}

Data is stored in `ads.json` (in the same folder as the executable) so the storage is file-based and simple for the assignment.
