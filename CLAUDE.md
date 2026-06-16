Key conventions

- All UI components must use shadcn/ui (`npx shadcn@latest add <component>`) — never build from scratch
- All identifiers, routes, and filenames in
  English
- Type files: src/types/<domain>.ts
- API call pattern: Component → \*Service →
  axiosService → API
- Never call defaultAxios directly from a
  component — always go through a service file
- API URL constants:
  API_URL.<resource>.<method> (e.g.
  API_URL.auth.accountLogin)
- Navigation/links must use constants from
  `src/routes/Routers.tsx`, never hardcode paths
  (e.g. `routes.LOGIN`, `routes.PRODUCT_DETAIL(id)`)

API URL structure
(src/common/constants/apiUrl.ts)

Grouped by: auth, role, category, product,
productColor, customer, address, order,
orderItem, payment.
Dynamic routes are functions:
API_URL.product.productById(id).

Auth flow

- Access token stored in localStorage under key
  access_token
- Refresh token is an HTTP-only cookie
  (withCredentials: true)
- 401 → single-flight refresh via
  pendingRefresh promise, then retry original
  request
- 403 → clear token + redirect to /login
- Non-recoverable errors → same as 403
