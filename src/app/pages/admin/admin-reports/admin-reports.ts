import { Component } from '@angular/core';
import { AdminHeader } from '../admin-header/admin-header';
import { AdminFooter } from '../admin-footer/admin-footer';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';

@Component({
  selector: 'app-admin-reports',
  imports: [AdminHeader, AdminFooter, AdminSidebar],
  templateUrl: './admin-reports.html',
  styleUrl: './admin-reports.css',
})
export class AdminReports {}
