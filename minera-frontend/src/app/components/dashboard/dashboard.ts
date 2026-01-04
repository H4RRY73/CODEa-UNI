import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ChartConfiguration, ChartData, ChartType} from 'chart.js';
import {Mining} from '../../services/mining';
import {forkJoin} from 'rxjs';
import {Auth} from '../../services/auth';
import {Router} from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  productionList: any[] = [];
  topOperators: any[] = [];

  isChartReady = false;


  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true }
    }
  };
  public barChartType: ChartType = 'bar';
  public barChartData: ChartData<'bar'> = {
    labels: ['Norte', 'Sur', 'Este', 'Oeste'],
    datasets: [
      { data: [0, 0, 0, 0], label: 'Toneladas Extraídas', backgroundColor: '#0d6efd' }
    ]
  };

  constructor(
    private miningService: Mining,
    private cd: ChangeDetectorRef,
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProduction();
    this.loadRanking();
    this.loadChartData();
  }

  loadProduction() {
    this.miningService.getProduction(0, 10).subscribe({
      next: (resp) => {
        if (resp && resp.content) {
          this.productionList = resp.content;
        } else {
          this.productionList = resp;
        }

        console.log('Datos de tabla cargados:', this.productionList.length);


        this.cd.detectChanges();
      },
      error: (err) => console.error('Error cargando producción:', err)
    });
  }

  loadRanking() {
    this.miningService.getTopOperators().subscribe(data => {
      this.topOperators = data;
    });
  }

  loadChartData() {
    const zones = ['Norte', 'Sur', 'Este', 'Oeste'];

    const requests = [
      this.miningService.getZoneStats('Norte'),
      this.miningService.getZoneStats('Sur'),
      this.miningService.getZoneStats('Este'),
      this.miningService.getZoneStats('Oeste')
    ];

    forkJoin(requests).subscribe({
      next: (results) => {
        const dataValues = results.map(stat => stat ? stat.totalTons : 0);

        console.log('Datos recibidos, forzando actualización...', dataValues);

        this.barChartData = {
          labels: zones,
          datasets: [
            { data: dataValues, label: 'Toneladas Extraídas', backgroundColor: '#0d6efd' }
          ]
        };

        this.isChartReady = true;

        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error cargando gráfico:', err);
        this.isChartReady = true;
        this.cd.detectChanges();
      }
    });
  }

  logout() {
    this.authService.logout(); // Borra el token
    this.router.navigate(['/login']); // Redirige al login
  }
}
