import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home-page/home-page';
import { DashboardPage } from './pages/dashboard/dashboard-page/dashboard';
import { MainLayoutComponent } from './components/common/layouts/main-layout/main-layout';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            { path: '', component: HomePage },
            { path: 'dashboard', component: DashboardPage }
        ]
    }
];
