import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeroesComponent } from './heroes/heroes.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { HeroDetailComponent } from './hero-detail/hero-detail.component';


const routes: Routes = [
  // {path: 'home', loadComponent: () => import ('./home/home.component').then(m => m.HomeComponent) },
  // {path: 'heroes',loadComponent: () => import ('./heroes/heroes.component').then(m => m.HeroesComponent) },
  // {path: 'hero-detail',loadComponent: () => import ('./hero-detail/hero-detail.component').then(m => m.HeroDetailComponent) }
  { path: 'heroes', component: HeroesComponent },
  { path: 'dashboard', component: DashboardComponent},
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'detail/:id', component: HeroDetailComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
