import { Routes } from '@angular/router'

import { DocsGuard } from './docs/docs.guard'

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./docs/docs.component').then(m => m.DocsComponent),
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./categories/categories.component').then(
        m => m.CategoriesComponent,
      ),
  },
  {
    path: 'service/:serviceName',
    loadComponent: () =>
      import('./service/service.component').then(m => m.ServiceComponent),
  },
  // The bare list urls land on the first entry of the matching generated
  // list. The sidebar links carry the live first entry themselves, so these
  // only serve direct urls - update them if a new first entry appears.
  {
    path: 'service',
    redirectTo: 'service/AccessCode',
  },
  {
    path: 'characteristic/:characteristicName',
    loadComponent: () =>
      import('./characteristic/characteristic.component').then(
        m => m.CharacteristicComponent,
      ),
  },
  {
    path: 'characteristic',
    redirectTo: 'characteristic/AccessCodeControlPoint',
  },
  {
    path: 'matter-device-type/:deviceTypeName',
    loadComponent: () =>
      import('./matter-device-type/matter-device-type.component').then(
        m => m.MatterDeviceTypeComponent,
      ),
  },
  {
    path: 'matter-device-type',
    redirectTo: 'matter-device-type/AirQualitySensor',
  },
  // The config screen section moved from two flat pages to /config-screen/* in
  // 2026-08 - the old urls are linked from wikis, plugin READMEs and issues,
  // so they redirect rather than 404.
  {
    path: 'config-schema',
    redirectTo: 'config-screen/schema',
  },
  {
    path: 'custom-plugin-ui',
    redirectTo: 'config-screen/custom-ui',
  },
  {
    path: 'config-screen',
    pathMatch: 'full',
    redirectTo: 'config-screen/overview',
  },
  // The certification pages have their own section since 2026-12-31. The old
  // url is linked from requests and wikis.
  {
    path: 'api/common-findings',
    redirectTo: 'certification/common-mistakes',
  },
  {
    path: 'certification',
    pathMatch: 'full',
    redirectTo: 'certification/get-certified',
  },
  {
    path: 'api',
    loadComponent: () =>
      import('./docs/docs.component').then(m => m.DocsComponent),
    children: [
      {
        path: '',
        redirectTo: 'reference',
        pathMatch: 'full',
      },
      {
        path: '**',
        loadComponent: () =>
          import('./docs/docs.component').then(m => m.DocsComponent),
        canActivate: [DocsGuard],
      },
    ],
  },
  {
    path: '**',
    canActivate: [DocsGuard],
    loadComponent: () =>
      import('./docs/docs.component').then(m => m.DocsComponent),
  },
]
