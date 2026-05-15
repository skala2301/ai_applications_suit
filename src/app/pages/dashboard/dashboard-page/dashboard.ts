import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { OptionsMenuComponent } from '@components/common/options-menu/options-menu';
import { MachineLearningAPIService } from '@services/machine-learning-api.service';
import { OptionsMenuOutput } from '@components/common/options-menu/options-menu'
import { LinearRegressionOptions, LinearRegressionDataResponse, ModelLRDataSet } from '@interfaces/linear-regression.model';
import { tap } from 'rxjs';



@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [OptionsMenuComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardPage {
  private mlService = inject(MachineLearningAPIService);
  protected canvas = viewChild<ElementRef<HTMLCanvasElement>>('myCanvas');
  dataset = signal<LinearRegressionDataResponse>({
    feature_name: '',
    label_name: '',
    data: []
  });
  errorMessage = signal<string>('');

  onSubmit(data: OptionsMenuOutput) {
    this.errorMessage.set('');
    const file: File = data?.file;
    const options: LinearRegressionOptions = data.options;
    const optionType = data.optionType;
    if(!file){
      this.errorMessage.set('File has not been uploaded.');
      return;
    }
    if(options?.featureIndex === options?.labelIndex){
      this.errorMessage.set('Features and Labels Indexes should be diferent.');
      return;
    }
    if(!optionType){
      this.errorMessage.set('Select An option Type.');
      return;
    }

    this.mlService.extractLinearRegressionVariables(file,options).pipe(
      tap(d => {
        this.dataset.set(
          {
            feature_name: d.feature_name, 
            label_name: d.label_name, 
            data: d.data
          }
        )
        // Draw the canvas when new data is received
        this.drawOnCanvas();
      })
    ).subscribe();
  }

  drawOnCanvas(){
    const canvasElement = this.canvas()?.nativeElement;
    if (!canvasElement) return;
    
    const cx = canvasElement.getContext('2d');
    if (!cx) return;
    
    // Clear canvas with dark background to match theme
    cx.fillStyle = 'var(--color-bg-primary)';
    cx.fillRect(0, 0, canvasElement.width, canvasElement.height);
    
    const data = this.dataset().data;
    if (data.length === 0) return;
    
    // Set canvas size to match container with null checks
    const parentWidth = canvasElement.parentElement?.clientWidth || 800;
    const parentHeight = canvasElement.parentElement?.clientHeight || 600;
    canvasElement.width = parentWidth;
    canvasElement.height = parentHeight;
    
    // Set up drawing properties - use more visible colors
    cx.strokeStyle = 'var(--color-accent-cyan)';
    cx.fillStyle = 'var(--color-accent-cyan)';
    cx.lineWidth = 2;
    
    // Add padding
    const padding = 50;
    const plotWidth = canvasElement.width - 2 * padding;
    const plotHeight = canvasElement.height - 2 * padding;
    
    // Find min/max values for scaling
    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    
    data.forEach(point => {
      const xValue = point.features[0]; // First feature
      const yValue = point.label;
      
      if (xValue < minX) minX = xValue;
      if (xValue > maxX) maxX = xValue;
      if (yValue < minY) minY = yValue;
      if (yValue > maxY) maxY = yValue;
    });
    
    // Add some margin to avoid points on edges
    const xRange = maxX - minX || 1;
    const yRange = maxY - minY || 1;
    minX -= xRange * 0.05;
    maxX += xRange * 0.05;
    minY -= yRange * 0.05;
    maxY += yRange * 0.05;
    
    // Draw grid with better visibility
    cx.strokeStyle = 'rgba(0, 212, 255, 0.2)'; // Increased opacity
    cx.lineWidth = 1;
    
    // Vertical grid lines
    for (let i = 0; i <= 10; i++) {
      const x = padding + (plotWidth * i / 10);
      cx.beginPath();
      cx.moveTo(x, padding);
      cx.lineTo(x, padding + plotHeight);
      cx.stroke();
    }
    
    // Horizontal grid lines
    for (let i = 0; i <= 10; i++) {
      const y = padding + (plotHeight * i / 10);
      cx.beginPath();
      cx.moveTo(padding, y);
      cx.lineTo(padding + plotWidth, y);
      cx.stroke();
    }
    
    // Draw axes with bright cyan
    cx.strokeStyle = 'var(--color-accent-cyan)';
    cx.lineWidth = 2;
    
    // X-axis
    cx.beginPath();
    cx.moveTo(padding, padding + plotHeight);
    cx.lineTo(padding + plotWidth, padding + plotHeight);
    cx.stroke();
    
    // Y-axis
    cx.beginPath();
    cx.moveTo(padding, padding);
    cx.lineTo(padding, padding + plotHeight);
    cx.stroke();
    
    // Draw data points with lime accent for better contrast
    cx.fillStyle = 'var(--color-accent-lime)';
    data.forEach(point => {
      const xValue = point.features[0]; // First feature
      const yValue = point.label;
      
      // Scale to canvas coordinates
      const screenX = padding + ((xValue - minX) / (maxX - minX)) * plotWidth;
      const screenY = padding + plotHeight - ((yValue - minY) / (maxY - minY)) * plotHeight;
      
      // Draw point
      cx.beginPath();
      cx.arc(screenX, screenY, 5, 0, Math.PI * 2); // Slightly larger points
      cx.fill();
      
      // Add outer glow effect
      cx.strokeStyle = 'var(--color-accent-cyan)';
      cx.lineWidth = 1;
      cx.stroke();
    });
    
    // Draw labels with primary text color
    cx.fillStyle = 'var(--color-text-primary)';
    cx.font = '14px var(--font-body)';
    cx.textAlign = 'center';
    cx.fillText(this.dataset().feature_name || 'Feature', padding + plotWidth / 2, padding + plotHeight + 30);
    
    cx.save();
    cx.translate(padding - 20, padding + plotHeight / 2);
    cx.rotate(-Math.PI / 2);
    cx.textAlign = 'center';
    cx.fillText(this.dataset().label_name || 'Label', 0, 0);
    cx.restore();
    
    // Draw title with accent color
    cx.fillStyle = 'var(--color-accent-cyan)';
    cx.font = '18px var(--font-display)';
    cx.textAlign = 'center';
    cx.fillText('Linear Regression Data Visualization', canvasElement.width / 2, 30);
    
    // Add subtle glow to title
    cx.shadowColor = 'var(--color-accent-cyan)';
    cx.shadowBlur = 5;
    cx.fillText('Linear Regression Data Visualization', canvasElement.width / 2, 30);
    cx.shadowBlur = 0;
  }
}