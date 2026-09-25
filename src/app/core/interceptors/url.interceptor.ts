import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BASE_URL } from '../tokens/base-url.token';

export const urlInterceptor: HttpInterceptorFn = (req, next) => {
  const baseUrl = inject(BASE_URL);
  
  const isAbsolute = /^https?:\/\//i.test(req.url); // Excape hatch 

  const url = isAbsolute ? req.url : `${baseUrl}${req.url}`;

  return next(req.clone({ url }));
};
