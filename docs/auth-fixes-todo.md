# TODO — Fix Auth ở FE Storefront (JapaneseStoreFE)

Đọc trực tiếp `src/services/axiosService.ts`, `src/services/authService.ts`, `src/components/auth/Login.tsx` và đối chiếu với `storefront-api.md` (bên repo BE). Tìm được 6 vấn đề, xếp theo mức độ nghiêm trọng. Đây là audit riêng cho repo này — không liên quan tới `japanese-store-fe-admin` (repo đó đã sửa xong, xem mục "Tham khảo" cuối file).

## 1. Sai endpoint refresh — refresh gần như luôn thất bại (Cao)

`axiosService.ts:62` gọi:
```ts
const res = await axios.post<...>(`${BASE_URL}/auth/refresh-token`, {}, { withCredentials: true });
```

Nhưng theo `storefront-api.md` và chính hằng số đã khai báo sẵn trong `src/common/constants/apiUrl.ts` (`API_URL.auth.accountRefresh = '/auth/refresh'`), endpoint đúng là `/auth/refresh` — **không có** `/auth/refresh-token`. Endpoint sai này gần như chắc chắn trả `404`, nghĩa là: mỗi khi access token hết hạn, luồng tự-refresh-rồi-retry sẽ luôn fail → user bị logout đột ngột thay vì được gia hạn phiên êm ái.

→ Sửa: dùng `API_URL.auth.accountRefresh` thay vì hardcode string, và xoá path `/auth/refresh-token`.

## 2. Sai tên field trong response refresh (Cao)

Cùng hàm đó, dòng 66:
```ts
const accessToken = res.data?.data?.accessToken;
```

Doc ghi rõ response là `data: { access_token }` (snake_case), khớp với cách `AuthResponse` (login) đã khai báo đúng `access_token`. Nhưng interface `RefreshTokenResponse` (dòng 7-9) lại khai `accessToken` (camelCase) và code đọc đúng theo interface sai đó. Kết quả: **dù có sửa được bug #1 (endpoint đúng), field vẫn luôn `undefined`** vì đọc sai tên → `handleRefreshToken` luôn trả `null` như thể refresh thất bại, dù server trả về thành công.

→ Sửa: đổi `RefreshTokenResponse` thành `{ access_token: string }`, đọc `res.data?.data?.access_token`.

## 3. `refresh_token` bị lưu thẳng vào `localStorage` (Cao)

`Login.tsx:32-33`:
```ts
localStorage.setItem('access_token', data.access_token);
localStorage.setItem('refresh_token', data.refresh_token);
```

Theo doc, `refresh_token` **chỉ nên tồn tại dưới dạng cookie httpOnly** do server tự set — JS ở FE không cần và không nên tự tay cầm nó. Nếu API thật sự trả `refresh_token` trong JSON body (không chỉ cookie) thì đây là lệch hợp đồng với chính `storefront-api.md`, cần hỏi lại BE. Nhưng dù BE có trả, FE **vẫn không nên lưu nó** — đây là token sống 15 ngày (dài hơn access token nhiều), lưu vào localStorage là biến nó thành mục tiêu XSS "ngon" nhất vì nó tồn tại lâu và cấp quyền refresh vô thời hạn cho tới khi hết hạn.

→ Sửa: xoá dòng `localStorage.setItem('refresh_token', ...)`. Không cần biến `refreshToken` ở đâu khác trong FE nếu cookie httpOnly đã lo phần đó (xem thêm bug #6).

## 4. `logout()` không gọi API, cookie server-side vẫn sống (Trung bình/Cao)

`authService.ts:13-16`:
```ts
logout: () => {
  localStorage.removeItem('access_token');
  window.location.href = '/login';
},
```

Không có request nào tới `/auth/logout`. Theo doc, endpoint này cần Bearer token và **xoá cookie `refresh_token` phía server**. Không gọi nó nghĩa là: nếu ai đó đã lấy được cookie `refresh_token` trước đó (session hijack, thiết bị dùng chung, v.v.), account vẫn refresh được bình thường **sau khi chủ tài khoản đã bấm "Logout"**, cho tới khi cookie tự hết hạn (15 ngày).

→ Sửa: `logout` gọi `POST /auth/logout` trước (best-effort, không chặn nếu fail), rồi mới xoá `access_token` local + redirect. Cần thêm `API_URL.auth.accountLogout` vào `apiUrl.ts` (hiện chưa có).

Đang có 2 nơi gọi `authService.logout()`: `components/account/Profile.tsx:126` và `components/profile/Profile.tsx:120` (2 file trùng tên khác thư mục — có thể là component cũ chưa dọn, không thuộc phạm vi audit này nhưng nên rà lại).

## 5. Request retry-fail không tự logout (Trung bình)

Trong `createResponseErrorHandler` (`axiosService.ts:77-108`): request gốc có header `allowRetry=true`, nếu 401 thì thử refresh + gửi lại với `allowRetry=false` để chặn loop vô hạn. Nhưng nếu **request retry đó cũng fail 401** (ví dụ do bug #2 khiến refresh "thành công giả" nhưng token vẫn rỗng), code rơi vào nhánh cuối:
```ts
if (status === 403) { clearAuthState(); return reject; }
return Promise.reject(error);   // <-- 401 lần 2 rớt vào đây, không clear gì cả
```
Token hỏng kẹt lại trong `localStorage` vĩnh viễn — user thấy lỗi liên tục ở mọi API call nhưng không tự bị đá về `/login` để đăng nhập lại.

→ Sửa: nhánh cuối cũng nên `clearAuthState()` khi status là 401 (không chỉ 403), coi như phiên đã chết thật sự.

## 6. `authService.refresh()` là dead code, dễ gây nhầm lẫn (Thấp)

`authService.ts:10-11`:
```ts
refresh: (refreshToken: string) =>
  defaultAxios.post<AuthResponse>(API_URL.auth.accountRefresh, { refresh_token: refreshToken }),
```
Không nơi nào trong codebase gọi hàm này (đã grep toàn repo) — flow refresh thật sự dùng `handleRefreshToken` trong `axiosService.ts` (chỉ dựa cookie, không cần body). Hàm này thiết kế ngược lại (nhận `refreshToken` làm tham số, gửi trong body) — sai với chính kiến trúc cookie-only mà app đang dùng, để lại dễ khiến người sau tưởng đây là cách refresh "chính thức" rồi gọi nhầm.

→ Xoá hàm này, hoặc nếu giữ thì sửa lại đúng cookie-only.

---

## Tham khảo — Admin FE đã làm gì

Bên `japanese-store-fe-admin` vừa được sửa theo hướng: access token chỉ lưu trong memory (biến JS, không đụng localStorage), khôi phục phiên qua `POST /auth/refresh` (cookie-only) mỗi lần app khởi động. Nếu sau khi vá xong 6 điểm trên và refresh chạy đúng, storefront FE này cũng là ứng viên tốt để áp dụng kiến trúc tương tự — access token của user thường (không phải admin) cũng đáng được bảo vệ như vậy. Không nằm trong scope sửa lần này, chỉ ghi chú lại để cân nhắc sau.
