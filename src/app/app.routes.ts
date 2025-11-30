import { RouterModule, Routes } from '@angular/router';
import { UsersList } from '../components/users-list/users-list';
import { Login } from '../components/login/login';
import { UserForm } from '../components/user-form/user-form';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    {path: '', component: Login},
    {path: 'users', component: UsersList},
    {path: 'register', component: UserForm},
    {path: 'edit/:id', component: UserForm}   
];
@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}
