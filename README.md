## Droply Frontend (Expo + TypeScript)

This is the Expo React Native frontend for **Droply**, built with **TypeScript** for enhanced type safety. It's pre-configured to talk to the Droply backend.

- **Backend base URL**: `https://droply-backend-xf3m.onrender.com`
- The backend currently returns a JSON welcome message at its root endpoint, for example:
  - `GET /` → `{"message":"Welcome to Droply Backend API"}` [`https://droply-backend-xf3m.onrender.com`](https://droply-backend-xf3m.onrender.com)

### Scripts

- **Start dev server (Metro + Expo)**: `npm start`
- **Android**: `npm run android`
- **iOS (on macOS only)**: `npm run ios`
- **Web**: `npm run web`
- **Type checking**: `npx tsc --noEmit`

### Project structure

- `App.tsx`: Root component (TypeScript); calls the backend on load and shows the response.
- `src/config/api.ts`: Contains the backend base URL and typed API helper functions.
  - Includes `HealthResponse` interface for type-safe API responses.
- `tsconfig.json`: TypeScript configuration with strict mode enabled.

### Type Safety Benefits

- **API responses are typed**: The `HealthResponse` interface ensures you get autocomplete and type checking when working with API data.
- **Compile-time error checking**: TypeScript will catch type errors before runtime.
- **Better IDE support**: Enhanced autocomplete and IntelliSense for all React Native and Expo APIs.

### Changing the backend URL

If your backend URL changes, update `API_BASE_URL` in `src/config/api.ts`.


