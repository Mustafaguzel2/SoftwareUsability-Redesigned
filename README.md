# Zuhal Müzik E-Commerce Redesign
## Assignment 3 - Software Usability

A redesigned e-commerce website for Zuhal Müzik, implementing Shneiderman's 8 Golden Rules of Interface Design to improve usability based on Assignment 2 evaluation.

---

## Features

### Core Operations
1. **Becoming a Member** - Registration with real-time validation
2. **Updating Membership Information** - Profile management with pre-filled forms
3. **Searching for Products** - Debounced search with enhanced filters
4. **Examining Products** - Product detail pages with clear minimum quantity display
5. **Purchasing Products** - Multi-step checkout with bank transfer instructions

### Key Improvements
- ✅ Real-time inline form validation with clear error messages
- ✅ Debounced search (300ms) for better performance
- ✅ Collapsible homepage sections to reduce clutter
- ✅ Slower carousel rotation (6 seconds) with manual controls
- ✅ Prominent minimum quantity warnings
- ✅ Enhanced filters with searchable brand list
- ✅ Multi-step checkout with progress indicator
- ✅ Highlighted bank transfer instructions modal
- ✅ Optimistic UI updates for cart operations
- ✅ Responsive design for mobile and desktop

---

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Zustand** - State management
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Tailwind CSS** - Utility-first styling

---

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

---

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header with mega menu
│   ├── Footer.tsx      # Site footer
│   ├── Breadcrumbs.tsx # Breadcrumb navigation
│   ├── Carousel.tsx    # Homepage carousel (6s rotation)
│   ├── ProductCard.tsx # Product card component
│   ├── SearchBar.tsx   # Debounced search bar
│   └── Filters.tsx     # Enhanced filter sidebar
├── pages/              # Route pages
│   ├── HomePage.tsx           # Homepage with collapsible sections
│   ├── RegisterPage.tsx       # Registration with validation
│   ├── LoginPage.tsx          # Login page
│   ├── ProfilePage.tsx        # Profile/update membership
│   ├── SearchResultsPage.tsx  # Search results with filters
│   ├── ProductDetailPage.tsx  # Product detail with minimum quantity
│   ├── CartPage.tsx           # Shopping cart
│   ├── CheckoutPage.tsx       # Multi-step checkout
│   └── OrderConfirmationPage.tsx # Order confirmation
├── stores/             # Zustand state management
│   ├── authStore.ts    # Authentication state
│   ├── cartStore.ts    # Cart state (persisted)
│   └── productStore.ts # Product/search state
├── utils/              # Helper functions
│   ├── validation.ts   # Zod schemas
│   └── formatters.ts   # Input formatters (phone, card, etc.)
├── data/               # Mock data (JSON)
│   ├── products.json
│   ├── categories.json
│   └── brands.json
└── types/              # TypeScript type definitions
```

---

## 8 Golden Rules Applied

1. **Strive for Consistency** - Consistent terminology, button styles, navigation patterns
2. **Enable Frequent Users to Use Shortcuts** - Keyboard navigation, quick filters, manual carousel controls
3. **Offer Informative Feedback** - Loading states, validation messages, success confirmations
4. **Design Dialog to Yield Closure** - Clear checkout steps, order confirmation pages
5. **Offer Simple Error Handling** - Inline validation, clear error messages, easy correction
6. **Permit Easy Reversal of Actions** - Undo cart removal, easy checkout editing
7. **Support Internal Locus of Control** - User-initiated actions, clear system states
8. **Reduce Short-Term Memory Load** - Breadcrumbs, collapsible menus, clear visual hierarchy

---

## Key Fixes from Assignment 2

| Issue | Solution |
|-------|----------|
| Fast carousel | Slower rotation (6s), manual controls |
| Cluttered homepage | Collapsible sections, better spacing |
| Poor form validation | Real-time inline validation |
| Minimum quantity unclear | Prominent yellow warning box |
| Bank transfer unclear | Highlighted modal with step-by-step instructions |
| Slow search | Debounced search (300ms) |
| Overwhelming filters | Searchable filters, "Show More" buttons |
| Slow cart updates | Optimistic UI updates |
| Mega menu too dense | Accordion-style collapsible menu |

---

## Available Routes

- `/` - Homepage
- `/kayit` - Registration
- `/giris` - Login
- `/profil` - Profile/Update membership
- `/arama?q=...` - Search results
- `/kategori/:slug` - Category page
- `/urun/:slug` - Product detail page
- `/sepet` - Shopping cart
- `/odeme` - Checkout
- `/siparis-onay` - Order confirmation

---

## Development Notes

### State Management
- **Cart**: Persisted in localStorage using Zustand persist middleware
- **Auth**: Persisted in localStorage (mock implementation)
- **Products**: Loaded from JSON files (can be replaced with API calls)

### Form Validation
- Uses Zod schemas for type-safe validation
- React Hook Form for performant form handling
- Real-time inline validation on blur/change
- Input formatters for phone, TC Kimlik No, credit cards

### Performance Optimizations
- Debounced search (300ms delay)
- Optimistic UI updates for cart
- Component-based architecture for code splitting
- Lazy loading ready (can add React.lazy if needed)

---

## Testing

See `User-Evaluation-Framework.md` for comprehensive user testing guidelines.

### Test Users Required
1. Young Adult (20-30 years old) - Tech-savvy
2. Teenager (13-17 years old) - Less experienced
3. Middle-aged Adult (40-55 years old) - Traditional preference

### Evaluation Criteria
- Time to learn
- Speed of performance
- Rate of user errors
- Retention of skills
- Subjective satisfaction

---

## Documentation

- `Assignment-3-Report.md` - Comprehensive design and implementation report
- `User-Evaluation-Framework.md` - User testing framework and templates

---

## License

This project is created for educational purposes as part of Software Usability Assignment 3.

---

## Contact

For questions about this project, please refer to the Assignment 3 Report.
