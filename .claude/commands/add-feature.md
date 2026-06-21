# Add Feature

Scaffold a new feature with the following structure. Replace `$FEATURE` with the feature name provided:

1. **API Route:** Create `src/app/api/$FEATURE/route.ts` with:
   - GET and POST handlers
   - Zod validation schema
   - `requireApiKey` middleware
   - Proper error responses (400, 401, 404)

2. **Component:** Create `src/components/$FEATURE.tsx` with:
   - TypeScript props interface
   - Tailwind CSS styling
   - Loading and empty states

3. **Test:** Create `tests/$FEATURE.test.ts` with:
   - At least 3 test cases
   - Happy path + edge cases
   - Mock any external dependencies

4. **Page:** Create `src/app/$FEATURE/page.tsx` connecting the component to the API

After scaffolding, run `npm test` to verify nothing is broken.
