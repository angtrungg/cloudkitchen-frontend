import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';
import { AuthGuard } from './auth/auth-guard';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { DashboardComponent } from './dashboard/dashboard/dashboard';
import { RecipeListComponent } from './recipes/recipe-list/recipe-list';
import { RecipeCreateComponent } from './recipes/recipe-create/recipe-create';
import { RecipeDetailComponent } from './recipes/recipe-detail/recipe-detail';
import { RecipeEditComponent } from './recipes/recipe-edit/recipe-edit';
import { InventoryListComponent } from './inventory/inventory-list/inventory-list';
import { InventoryCreateComponent } from './inventory/inventory-create/inventory-create';
import { InventoryEditComponent } from './inventory/inventory-edit/inventory-edit';
import { NotFoundComponent } from './not-found/not-found';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      { path: '', component: DashboardComponent, canActivate: [AuthGuard] },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'recipes', component: RecipeListComponent, canActivate: [AuthGuard] },
      { path: 'recipes/create', component: RecipeCreateComponent, canActivate: [AuthGuard] },
      { path: 'recipes/:id', component: RecipeDetailComponent, canActivate: [AuthGuard] },
      { path: 'recipes/edit/:id', component: RecipeEditComponent, canActivate: [AuthGuard] },
      { path: 'inventory', component: InventoryListComponent, canActivate: [AuthGuard] },
      { path: 'inventory/create', component: InventoryCreateComponent, canActivate: [AuthGuard] },
      { path: 'inventory/edit/:id', component: InventoryEditComponent, canActivate: [AuthGuard] },
      { path: '**', component: NotFoundComponent }
    ], withComponentInputBinding()),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor]))
  ]
};