# Fix Plan

## Completed

### 1. GameLibrary delete handler - DONE
- Added AlertDialog confirmation before deletion
- Implemented state-based deletion from games list

### 2. CommunityGames like/share handlers - DONE
- Like: Toggle state with Set-based management, filled heart indicator
- Share: Clipboard API with fallback

## Medium Priority

### 3. AppHeader buttons (AppHeader.tsx)
- Settings and Profile buttons have no onClick handlers
- Need: Wire up to navigation or modals

## Low Priority

### 4. Type inconsistencies (types/index.ts)
- GameMessage has both `content` and `text` (redundant)
- Agent `dialogues` is `unknown[]` (needs proper type)
- Schema mismatch between index.ts and api.ts Agent (avatar field)

### 5. Consider for future
- Add persistence layer for likes/deletes
- Add user feedback toast for share action
- Add keyboard accessibility (tooltips for like/share)
