# Mini Store

A small online store built with React. You can browse products, search and filter them, open a product, add items to a cart, and go through checkout. Product data comes from the free [DummyJSON](https://dummyjson.com) API. No real orders are placed.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173. You need an internet connection, because the products are loaded from DummyJSON.

## Features

- Home page with categories, top rated products and recently viewed items
- Shop page with search, category filter and sorting (the filters are kept in the URL, so you can share or refresh)
- Press `/` anywhere on the shop page to jump to the search box
- Product page with an image gallery, stock status, quantity picker and reviews
- Slide-out cart drawer (closes with Escape or a click outside) and a full cart page
- Free shipping indicator and order summary
- Checkout form with validation. The first invalid field gets focus.
- Order confirmation page
- The cart and recently viewed items are saved in localStorage, so they survive a refresh

## Project structure

```
src/
  main.jsx                 BrowserRouter + CartProvider
  App.jsx                  layout, routes, cart drawer, error boundary
  api/products.js          API URLs
  context/CartContext.jsx  cart state (useReducer) shared through context
  hooks/
    useFetch.js            fetch with loading / error state and abort on unmount
    useLocalStorage.js     useState that is saved to localStorage
    useDebounce.js         delays a value, used for the search box
    useDocumentTitle.js    sets the browser tab title
  components/              Header, Footer, ProductCard, ProductGrid, Filters,
                           CartDrawer, CartItem, QuantityInput, OrderSummary,
                           Rating, Loader, ErrorMessage, ErrorBoundary
  pages/                   Home, Products, ProductDetail, Cart, Checkout,
                           OrderSuccess, NotFound
  utils/                   price formatting and shipping rules
```

## React concepts practised

| Concept | Where it's used |
| --- | --- |
| JSX, components and props | Everywhere. For example `ProductCard`, `CartItem` and `OrderSummary` are reused on several pages |
| useState | Filters, gallery image, quantity, checkout form, "Added" button state |
| Event handling | Add to cart, quantity buttons, form submit, `/` and Escape keyboard shortcuts |
| Conditional rendering | Loading and error states, empty cart, stock status, sale tags, empty search results |
| Lists and keys | Product grid, cart items, reviews, category chips |
| Forms | Checkout form with controlled inputs, validation and radio buttons. Filters on the shop page |
| useEffect | Data fetching, document title, keyboard listeners, debounce timer, saving to localStorage, locking page scroll while the drawer is open |
| Lifting state up | `Products` owns the search, category and sort, and passes them to `Filters` and `ProductGrid`. `App` owns whether the cart drawer is open, used by `Header` and `CartDrawer` |
| useRef | Focusing the search box with `/`, focusing the first invalid checkout field |
| useReducer | `cartReducer` handles add, update, remove and clear |
| Context API | `CartContext` gives every component access to the cart through `useCart()` |
| Fetching data | `useFetch` with `AbortController`, used on Home, Products and ProductDetail |
| Custom hooks | `useFetch`, `useLocalStorage`, `useDebounce`, `useDocumentTitle`, `useCart` |
| memo, useMemo, useCallback | `ProductCard` is wrapped in `memo`. Filtered and sorted products use `useMemo`. Cart actions use `useCallback`, so cards don't re-render when the cart changes |
| Error boundaries | `ErrorBoundary` wraps every page and resets when you navigate |
| React Router | Nested pages, `/products/:id`, search params for filters, `navigate` with state after checkout, 404 page |
| Portals | `CartDrawer` renders into `document.body` |
| Lazy loading | `Checkout` and `OrderSuccess` are loaded with `React.lazy` and `Suspense` |
