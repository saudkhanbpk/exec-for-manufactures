import type { Routes } from '@angular/router';
import { reportResolver } from '../core/resolvers/report.resolver';

export const EXECUTION_LAYOUT_ROUTES: Routes = [
    {
        path: ':reportId',
        title: 'Report Execution',
        resolve: { report: reportResolver },
        loadComponent: () =>
            import('../components/reports/execute-report.component').then(
                (m) => m.ExecuteReportComponent
            ),
    },
];
