import { Routes } from '@angular/router';
import { Holamundo } from './pages/holamundo/holamundo';
import { PruebasComponent } from './component/pruebas/pruebas.component';

export const routes: Routes = [
    {
        path: "holamundo", component: Holamundo
    },
    {
        path: "pruebas", component: PruebasComponent
    }
];
