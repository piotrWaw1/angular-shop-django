import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = JSON.parse(localStorage.getItem('accessToken') ?? '""');
  const apiUrl = 'http://localhost:8000';

  const isAbsoluteUrl = req.url.startsWith('http://') || req.url.startsWith('https://');

  req = req.clone({
    url: isAbsoluteUrl ? req.url : `${apiUrl}${req.url}`,
    setHeaders: {
      Authorization: token ? `Bearer ${token}` : '',
    }
  })

  return next(req)
}
