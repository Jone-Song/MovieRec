---
name: add-page
description: >
  Guide for adding new pages to the MovieRec Vue 3 project.
  Use when the user asks to create a new page, view, or route
  in the movie-recommender-client frontend.
  Covers layout selection (MainLayout vs AuthLayout),
  routing setup with guards, navigation registration,
  page templates, and styling conventions.
---

# Add Page

Guide for adding new pages to the MovieRec Vue 3 + TypeScript + Vite project.

## Layout Selection

Choose the correct layout before creating the page:

| Layout | Use For | Visual Style |
|--------|---------|--------------|
| `MainLayout` | All content pages (Home, Explore, Profile, future pages) | Nav bar + `bg.webp` background + filmstrip container |
| `AuthLayout` | Login, Register, and other auth pages | Nav bar + `bg.webp` + cinema-ticket card container |

Layouts are responsive and adapt fluidly to browser width. Do not create custom page-level backgrounds—always wrap with one of the two layouts above.

## Standard Workflow

### 1. Create the View File

Create a new `.vue` file under `src/views/`. Use PascalCase and end with `View.vue`.

- Content pages → `src/views/<PageName>View.vue`
- Related auth pages → `src/views/auth/<PageName>View.vue`
- Related explore pages → `src/views/explore/<PageName>View.vue`

### 2. Use the Page Template

All content pages follow this structure:

```vue
<script setup lang="ts">
import MainLayout from '@/components/MainLayout.vue'

// Vue APIs (ref, watch, onMounted, etc.) are auto-imported.
// Naive UI components (<n-button>, <n-input>, etc.) are auto-imported.
// Custom components (<MainLayout>, <AppNavbar>) are auto-imported.
</script>

<template>
  <MainLayout>
    <div class="page-container">
      <!-- page title -->
      <div class="page-title">
        <div class="title-line"></div>
        <h1 class="title-text">PAGE TITLE</h1>
        <div class="title-line"></div>
      </div>

      <!-- page content -->
    </div>
  </MainLayout>
</template>

<style scoped>
/* ==================== page container ==================== */
.page-container {
  padding-bottom: 40px;
}

/* ==================== page title ==================== */
.page-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 32px;
}

.title-line {
  flex: 1;
  max-width: 120px;
  height: 1px;
  background: rgba(232, 224, 213, 0.25);
}

.title-text {
  font-size: 28px;
  font-weight: 700;
  color: rgba(232, 224, 213, 0.85);
  letter-spacing: 3px;
  text-transform: uppercase;
  margin: 0;
  font-family: 'Georgia', 'Times New Roman', 'Noto Serif SC', serif;
  white-space: nowrap;
}

/* ==================== responsive ==================== */
@media (max-width: 768px) {
  .title-text {
    font-size: 22px;
    letter-spacing: 2px;
  }

  .title-line {
    max-width: 50px;
  }
}
</style>
```

For auth pages, replace `<MainLayout>` with `<AuthLayout>`.

### 3. Register the Route

Open `src/router/index.ts` and add a route entry:

```typescript
{
  path: '/your-path',
  name: 'your-name',
  component: () => import('@/views/YourView.vue'),
  meta: { title: 'Page Title', requiresAuth: true }
}
```

Route rules:

| Field | Convention |
|-------|------------|
| `path` | Use kebab-case, e.g. `/for-you`, `/movie-detail` |
| `name` | Use kebab-case, matching the path without leading `/` |
| `component` | Use lazy import `() => import('@/views/...')` for all pages except Login and Register |
| `meta.title` | Displayed in browser; use English or short phrases |
| `meta.requiresAuth` | Set `true` for pages that require login |
| `meta.public` | Set `true` for login/register pages (optional) |

The global `beforeEach` guard will:
- Redirect unauthenticated users to `/login` when `requiresAuth: true`
- Redirect authenticated users away from `/login` and `/register`

### 4. Update Navigation (if needed)

If the page should appear in the top nav bar, open `src/components/AppNavbar.vue` and add an entry to `navItems`:

```typescript
const navItems = [
  // existing items...
  { label: 'YOUR PAGE', path: '/your-path', ready: true }
]
```

Set `ready: false` during development to disable click navigation.

### 5. Update API.md

If the project has `API.md`, append the new route to the frontend route table:

```markdown
| Page Name | `/your-path` (已实现) |
```

## Styling Conventions

- Use **`<style scoped>`** on every page.
- Use **CSS custom properties sparingly**; prefer the existing color palette (`#c9a96e`, `rgba(232, 224, 213, ...)`, etc.).
- **Responsive breakpoints** used across the project:
  - `≤ 480px`: mobile
  - `≤ 768px`: tablet
  - `≤ 992px`: small desktop
  - `≤ 1200px`: medium desktop
- Filmstrip width is controlled by `MainLayout` (70% → 80% → 92%); do not override it at the page level.

## Mock Data (if needed)

If the new page needs backend data before API integration:

1. Add mock data to `src/mock/mock_data.ts` or `src/mock/explore_data.ts`.
2. Import the mock API function in the view and call it in `onMounted`.
3. Replace the mock import with a real HTTP client later.

## Checklist

- [ ] File created under `src/views/` with correct naming
- [ ] Wrapped with `<MainLayout>` (content) or `<AuthLayout>` (auth)
- [ ] Route registered in `src/router/index.ts` with correct `meta`
- [ ] Navigation updated in `AppNavbar.vue` (if applicable)
- [ ] `API.md` route table updated (if applicable)
- [ ] Page is responsive down to 768px and 480px
