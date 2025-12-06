import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./user-table/user-table.component').then(m => m.UserTableComponent),
        data: { preload: true }
    },
     {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
        data: { preload: true }
    },
     {
        path: 'setting',
        loadComponent: () => import('./setting/setting.component').then(m => m.SettingComponent),
        data: { preload: true }
    },
    {
        path: 'user',
        loadComponent: () => import('./user-form/user-form.component').then(m => m.UserFormComponent),
        data: { preload: true }
    }
];
