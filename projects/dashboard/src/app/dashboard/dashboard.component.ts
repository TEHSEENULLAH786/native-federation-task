import { Component, computed, signal } from '@angular/core';

interface ProjectHours {
  name: string;
  hours: number;
}

interface EmployeeHours {
  name: string;
  tracked: number;
  expected: number;
}

interface FiscalData {
  timesheetsCreated: number;
  timesheetsExpected: number;
  projects: ProjectHours[];
  employees: EmployeeHours[];
}

const DATA: Record<string, FiscalData> = {
  'FY 2026': {
    timesheetsCreated: 162,
    timesheetsExpected: 208,
    projects: [
      { name: 'Animations Project', hours: 480 },
      { name: 'Data Pipeline', hours: 320 },
      { name: 'Mobile App', hours: 240 },
      { name: 'Web Platform', hours: 180 },
      { name: 'Internal Tools', hours: 75 },
    ],
    employees: [
      { name: 'John Smith', tracked: 360, expected: 400 },
      { name: 'Sarah Johnson', tracked: 180, expected: 400 },
      { name: 'Michael Brown', tracked: 95, expected: 400 },
      { name: 'Emily Davis', tracked: 60, expected: 200 },
      { name: 'David Wilson', tracked: 280, expected: 400 },
      { name: 'Lisa Anderson', tracked: 320, expected: 400 },
    ],
  },
  'FY 2025': {
    timesheetsCreated: 196,
    timesheetsExpected: 208,
    projects: [
      { name: 'Animations Project', hours: 520 },
      { name: 'Data Pipeline', hours: 480 },
      { name: 'Mobile App', hours: 410 },
      { name: 'Web Platform', hours: 360 },
      { name: 'Internal Tools', hours: 190 },
    ],
    employees: [
      { name: 'John Smith', tracked: 390, expected: 400 },
      { name: 'Sarah Johnson', tracked: 350, expected: 400 },
      { name: 'Michael Brown', tracked: 280, expected: 400 },
      { name: 'Emily Davis', tracked: 190, expected: 200 },
      { name: 'David Wilson', tracked: 380, expected: 400 },
      { name: 'Lisa Anderson', tracked: 370, expected: 400 },
    ],
  },
};

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  clientName = 'Acme Corporation';
  integrations = ['Jira', 'GitHub', 'Slack'];
  fiscalYears = Object.keys(DATA);
  selectedYear = signal('FY 2026');

  data = computed(() => DATA[this.selectedYear()]);

  // KPIs derived from the employee list — single source of truth.
  hoursTracked = computed(() =>
    this.data().employees.reduce((sum, e) => sum + e.tracked, 0),
  );

  hoursExpected = computed(() =>
    this.data().employees.reduce((sum, e) => sum + e.expected, 0),
  );

  hoursPct = computed(() =>
    Math.round((this.hoursTracked() / this.hoursExpected()) * 100),
  );

  timesheetsPct = computed(() =>
    Math.round((this.data().timesheetsCreated / this.data().timesheetsExpected) * 100),
  );

  maxProjectHours = computed(() => Math.max(...this.data().projects.map((p) => p.hours)));

  selectYear(year: string) {
    this.selectedYear.set(year);
  }

  employeePct(e: EmployeeHours) {
    return Math.round((e.tracked / e.expected) * 100);
  }
}
