
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartOptions } from 'chart.js';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Chart.js ke required components register karna
import { registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-chart-builder',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, FormsModule],
  templateUrl: './chart-builder.html',
  styleUrl: './chart-builder.css'
})

export class ChartBuilder implements OnInit {

  // LocalStorage se projects lena
  projects: any[] = [];

  // Filter hone ke baad projects
  filteredProjects: any[] = [];

  // Dashboard Cards
  totalProjects = 0;
  activeProjects = 0;
  inactiveProjects = 0;

  // On Hold Projects
  onHoldProjects = 0;

  // Year Filter
  selectedYear: string = '';

  // Complete and Pending Chart
  completePercentage = 0;
  pendingPercentage = 100;

  progressLabels: string[] = ['Completed', 'Pending', 'On hold'];
  progressValues: number[] = [0, 100, 0];

  // Common Chart Settings
  chartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false
  };

  // Category Wise Chart
  categoryLabels: string[] = [];
  categoryValues: number[] = [];

  // Category Chart Colors
  categoryColors: string[] = [
    '#4f46e5',
    '#06b6d4',
    '#22c55e',
    '#f59e0b',
    '#ec4899',
    '#8b5cf6',
    '#ef4444'
  ];

  // Category Chart Settings
  categoryChartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',

    plugins: {
      legend: {
        display: false
      }
    },

    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  };


  // Component Load
  ngOnInit(): void {

    // LocalStorage se projects lena
    this.projects = JSON.parse(localStorage.getItem('projects') || '[]');

    // project ki copy lana
    this.filteredProjects = [...this.projects];

    //cards or charts ki calculation
    this.updateDashboard();
  }


  // Dashboard aur Charts Update
  updateDashboard(): void {
    // Total Projects
    this.totalProjects = this.filteredProjects.length;

    // Active Projects
    this.activeProjects = this.filteredProjects.filter(p => p.status === 'Active').length;

    // Inactive Projects
    this.inactiveProjects = this.filteredProjects.filter(p => p.status === 'Inactive').length;

    // On Hold Projects
    this.onHoldProjects = this.filteredProjects.filter(p => p.status === 'On Hold').length;


    // Category Wise Chart

    // Sabhi categories nikalna
    const categories = this.filteredProjects.map(p => p.category || 'Other');

    // Duplicate categories remove karna
    this.categoryLabels = [...new Set(categories)];

    // Har category ke projects count karna
    this.categoryValues = this.categoryLabels.map(category =>
      categories.filter(c => c === category).length
    );


    // Complete and Pending Chart

    // Sabhi projects ka complete percentage add karna
    const totalComplete = this.filteredProjects.reduce(
      (sum, p) => sum + Number(p.complete || 0), 0
    );

    // Average Complete Percentage
    this.completePercentage = this.filteredProjects.length
      ? Math.round(totalComplete / this.filteredProjects.length)
      : 0;

    // Pending Percentage
    this.pendingPercentage = 100 - this.completePercentage;

    // Doughnut Chart Data
    this.progressValues = [
      this.completePercentage,
      this.pendingPercentage
    ];

  }


  // Year Filter
  filterYear(): void {
    // All Years select hone par
    if (this.selectedYear === '') {
      this.filteredProjects = [...this.projects];

    } else {

      // Selected Year ke projects filter karna
      this.filteredProjects = this.projects.filter(p => {

        // p.date = Project ki date.
        // new Date(p.date) = Date ko JavaScript date format mein convert karna.
        // .getFullYear() = Date mein se sirf year nikalna.
        const projectYear = new Date(p.date).getFullYear();

        return projectYear === Number(this.selectedYear);

      });
    }
    // Filter ke baad dashboard update karna
    this.updateDashboard();
  }


  // PDF Download
  downloadPDF(): void {

    // Report HTML element lena
    const element = document.getElementById('report');
    if (!element) {
      return;
    }

    // HTML ko image mein convert karna
    html2canvas(element, {
      scale: 2,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight
    }).then(canvas => {
      // Canvas ko image mein convert karna
      const image = canvas.toDataURL('image/png');

      // PDF create karna
      const pdf = new jsPDF('p', 'mm', 'a4');

      const width = 190;
      const pageHeight = 260;

      // PDF Heading
      pdf.text('Project Report', 10, 10);

      // Dashboard image PDF mein add karna
      pdf.addImage(image, 'PNG', 10, 20, width, pageHeight);

      // PDF Download
      pdf.save('Project-Report.pdf');
    });
  }
}
