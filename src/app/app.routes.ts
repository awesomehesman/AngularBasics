import { Routes } from '@angular/router';
import { AddUser } from './admin/add-user/add-user';
import { Crew } from './crew/crew';

export const routes: Routes = [
    //================LAZY LOADING================
    { //Lazy loading component
        path: 'crew',
        loadComponent: () => import('./crew/crew').then( c => c.Crew)
    },
    { // Lazy loading module
        path: 'admin',
        loadChildren: () => import('./admin/admin-module').then(m => m.AdminModule)
    },

    //================No lazy loading===============
    {
        path:'adduser',
        component: AddUser
    }
];
