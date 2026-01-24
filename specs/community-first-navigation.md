# Navigation Overhaul: Community-First with Collapsible Sidebar

## Summary
Transform the current tab-based navigation into a community-first layout with a collapsible sidebar for creation tools and library access.

**Before:** Header tabs `[Home] [Library] [Community]` with Home as landing
**After:** Minimal header + collapsible sidebar, Community as landing

---

## Requirements (from interview)
- Community becomes the default landing page
- Home page eliminated entirely
- Header becomes minimal: logo left, user actions right
- Sidebar contains: Library + Creation tools (Quick Create, Power Editor)
- Sidebar collapsible to icon rail, click to toggle
- Default state: expanded on first visit, remember preference via localStorage

**Motivation:**
- Most users consume content, few create
- New user onboarding feedback indicated confusion with creation-forward design
- Community growth is a priority

---

## Files to Create

### 1. `/src/hooks/useSidebarPreference.ts`
Custom hook for localStorage persistence of sidebar state.

### 2. `/src/components/layout/AppSidebar.tsx`
Sidebar component with:
- Navigation group: Community (Globe), Library (Library icon)
- Create group: Quick Create (Sparkles), Power Editor (Code2)
- Uses existing Radix UI sidebar primitives from `/src/components/ui/sidebar.tsx`
- Tooltip support when collapsed

### 3. `/src/components/layout/AppHeader.tsx`
Minimal header with:
- SidebarTrigger + Logo on left
- User actions (profile, settings buttons) on right

### 4. `/src/components/layout/index.ts`
Barrel export for layout components

---

## Files to Modify

### `/src/App.tsx`
**Remove:**
- Home tab button (lines 34-40)
- Home page content (lines 64-146)
- `'home'` from activeTab options

**Add:**
- SidebarProvider wrapper
- AppSidebar component
- AppHeader component
- SidebarInset for main content

**Update:**
- Default `activeTab` from `'home'` to `'community'`
- `onBack` in CreateGameWizard: `'home'` → `'community'`
- `onBack` in PowerUserEditor: `'home'` → `'community'`
- `onCreateNew` in GameLibrary: `'home'` → `'create'`

---

## Implementation Steps

1. Create `useSidebarPreference` hook
2. Create `AppHeader` component
3. Create `AppSidebar` component
4. Create barrel export
5. Restructure `App.tsx`:
   - Wrap in SidebarProvider
   - Replace header with AppHeader
   - Add AppSidebar
   - Remove Home content
   - Update navigation callbacks
6. Add sidebar CSS variables for theming (optional polish)

---

## New App Structure
```
SidebarProvider
├── AppSidebar
│   ├── SidebarContent
│   │   ├── Navigation Group (Community, Library)
│   │   └── Create Group (Quick Create, Power Editor)
│   └── SidebarRail
└── SidebarInset
    ├── AppHeader (logo + user actions)
    └── Main content (based on activeTab)
```

---

## Responsive Behavior
The existing `/src/components/ui/sidebar.tsx` handles this automatically:
- **Desktop (>=768px):** Fixed left sidebar, collapsible to icon rail
- **Mobile (<768px):** Slide-in drawer via Sheet component
- **Keyboard:** Ctrl/Cmd+B toggles sidebar

---

## Verification Plan
1. **Landing page:** App loads with Community view by default
2. **Sidebar toggle:** Click toggle button, sidebar collapses to icons
3. **Persistence:** Refresh page, sidebar remembers collapsed/expanded state
4. **Tooltips:** In icon mode, hover shows tooltip labels
5. **Navigation:** Click each sidebar item, correct view loads
6. **Mobile:** On narrow viewport (<768px), sidebar becomes slide-in drawer
7. **Keyboard:** Ctrl/Cmd+B toggles sidebar
8. **Back buttons:** Creating wizard/Power Editor "back" goes to Community
9. **Library create:** "Create New Game" in Library opens Quick Create

---

## Implementation Status: ✅ COMPLETE

**Files Created:**
- `/src/hooks/useSidebarPreference.ts` - localStorage persistence hook
- `/src/hooks/useSidebarPreference.test.ts` - 6 tests passing
- `/src/components/layout/AppHeader.tsx` - Minimal header with sidebar trigger
- `/src/components/layout/AppHeader.test.tsx` - 3 tests passing
- `/src/components/layout/AppSidebar.tsx` - Collapsible sidebar with nav + create tools
- `/src/components/layout/AppSidebar.test.tsx` - 7 tests passing
- `/src/components/layout/index.ts` - Barrel export

**Files Modified:**
- `/src/App.tsx` - Restructured with SidebarProvider, removed Home, default to Community
- `/src/types/index.ts` - Updated AppTab type (removed 'home')
- `/src/test/setup.ts` - Added matchMedia mock for testing

**Test Results:** 22 tests passing
**Build:** Success
