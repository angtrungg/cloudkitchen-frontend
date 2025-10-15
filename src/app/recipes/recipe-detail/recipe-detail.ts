import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService, Recipe, HealthAnalysis } from '../recipe.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './recipe-detail.html',
  styleUrls: ['./recipe-detail.css']
})
export class RecipeDetailComponent implements OnInit {
  recipe: Recipe | null = null;
  healthAnalysis: HealthAnalysis | null = null;
  error: string | null = null;
  isAnalyzing = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.recipeService.getRecipe(id).subscribe({
        next: (recipe) => {
          this.recipe = recipe;
        },
        error: (err) => {
          this.error = err.message || 'Failed to load recipe';
        }
      });
    }
  }

  analyzeHealth() {
    if (this.recipe) {
      this.isAnalyzing = true;
      this.error = null;
      this.healthAnalysis = null;
      const ingredients = this.recipe.ingredients.map(ing => `${ing.quantity} ${ing.itemName}`);
      this.recipeService.analyzeRecipeHealth(ingredients).subscribe({
        next: (analysis) => {
          this.healthAnalysis = analysis;
          this.isAnalyzing = false;
        },
        error: (err) => {
          this.error = err.message || 'Failed to analyze recipe health';
          this.isAnalyzing = false;
          console.error('Health analysis error:', err);
        }
      });
    }
  }

  getHealthScoreColor(score: number): string {
    if (score >= 70) return 'bg-success text-white';
    if (score >= 40) return 'bg-warning text-dark';
    return 'bg-danger text-white';
  }
}