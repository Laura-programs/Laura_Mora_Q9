import { Routes } from '@angular/router';
import { InterpolationPb } from './interpolation-pb/interpolation-pb';
import { EventBinding } from './event-binding/event-binding';
import { TwoWayBinding } from './two-way-binding/two-way-binding';
import { FormularioReactivo } from './formulario-reactivo/formulario-reactivo';
import { FormularioRegistro } from './formulario-registro/formulario-registro';
import { ValidacionFormulario } from './validacion-formulario/validacion-formulario';
import { ListadoLibros } from './listado-libros/listado-libros';

export const routes: Routes = [
    {path: 'interpolation-pb', component: InterpolationPb},
    {path: 'event-binding', component: EventBinding},
    {path: 'two-way-binding', component: TwoWayBinding},
    {path: 'formulario-reactivo', component: FormularioReactivo},
    {path: 'formulario-registro', component: FormularioRegistro},
    {path : 'validacion-formulario', component : ValidacionFormulario},
    {path : 'listado-libros', component : ListadoLibros},
];
