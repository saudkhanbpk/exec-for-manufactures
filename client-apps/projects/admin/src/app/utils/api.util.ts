import { isDevMode } from '@angular/core';

export const apiUrl = isDevMode() ? 'http://localhost:3000' : '/api';
