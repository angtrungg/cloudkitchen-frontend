import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RecipeService, RecipeCreateRequest } from '../recipe.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recipe-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './recipe-create.html',
  styleUrls: ['./recipe-create.css']
})
export class RecipeCreateComponent {
  recipe: RecipeCreateRequest = {
    name: '',
    ingredients: '',
    instructions: '',
    mealType: '',
    cuisineType: '',
    prepTime: 0,
    cookTime: 0,
    difficulty: '',
    servings: 1
  };
  error: string | null = null;

  constructor(private recipeService: RecipeService, private router: Router) {}

  onSubmit() {
    this.error = null;
    console.log('Sending recipe:', this.recipe);
    this.recipeService.createRecipe(this.recipe).subscribe({
      next: () => {
        this.recipeService.notifyRecipeUpdate();
        this.router.navigate(['/recipes']);
      },
      error: (err) => {
        this.error = err.error?.message || err.message || 'Failed to create recipe';
        console.error('Create recipe error:', err);
      }
    });
  }
}