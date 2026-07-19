# Test Fixtures

This directory contains test data and fixtures used by E2E tests.

## Files

- `test-image.jpg` - Sample image for profile photo upload tests
- `test-data.json` - Test user data (if needed)

## Usage

```typescript
import path from 'path';

const imagePath = path.join(__dirname, '../fixtures/test-image.jpg');
await page.setInputFiles('input[type="file"]', imagePath);
```
