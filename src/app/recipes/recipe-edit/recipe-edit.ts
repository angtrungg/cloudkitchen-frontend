import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService, Recipe } from '../recipe.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recipe-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './recipe-edit.html',
  styleUrls: ['./recipe-edit.css']
})
export class RecipeEditComponent implements OnInit {
  recipe: Recipe | null = null;
  ingredientsInput: string = '';
  instructionsInput: string = '';
  error: string | null = null;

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
          this.ingredientsInput = recipe.ingredients.map(i => `${i.itemName} ${i.quantity}`).join(', ');
          this.instructionsInput = recipe.instructions.join('\n');
        },
        error: (err) => {
          this.error = err.message || 'Failed to load recipe';
        }
      });
    }
  }

  onSubmit() {
    if (this.recipe) {
      this.error = null;
      if (!this.recipe.mealType || !this.recipe.cuisineType || !this.recipe.difficulty) {
        this.error = 'Please select valid options for Meal Type, Cuisine Type, and Difficulty';
        return;
      }
      const updatedRecipe: Partial<Recipe> & { recipeId: string } = {
        recipeId: this.recipe.recipeId, 
        title: this.recipe.title,
        ingredients: this.ingredientsInput.split(',').map(line => {
          const [itemName, ...quantityParts] = line.trim().split(' ');
          return { itemName, quantity: quantityParts.join(' ') || '1' };
        }),
        instructions: this.instructionsInput.split('\n').map(step => step.trim()).filter(step => step),
        mealType: this.recipe.mealType,
        cuisineType: this.recipe.cuisineType,
        prepTime: this.recipe.prepTime,
        cookTime: this.recipe.cookTime,
        difficulty: this.recipe.difficulty,
        servings: this.recipe.servings
      };
      console.log('Update payload:', updatedRecipe); 
      this.recipeService.updateRecipe(updatedRecipe).subscribe({
        next: () => {
          this.recipeService.notifyRecipeUpdate();
          this.router.navigate(['/recipes']);
        },
        error: (err) => {
          this.error = err.error?.message || err.message || 'Failed to update recipe';
          console.error('Update recipe error:', err);
        }
      });
    }
  }
}