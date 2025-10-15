import { Component, OnDestroy, OnInit } from '@angular/core';
import { RecipeService, Recipe } from '../recipe.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConfirmationModalComponent } from '../../shared/confirmation-modal/confirmation-modal';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ConfirmationModalComponent],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css']
})
export class RecipeListComponent implements OnInit, OnDestroy {
  recipes: Recipe[] = [];
  error: string | null = null;
  showDeleteModal = false;
  selectedRecipe: Recipe | null = null;
  private updateSubscription: Subscription | null = null;

  constructor(private recipeService: RecipeService) {}

  ngOnInit() {
    this.loadRecipes();
    this.updateSubscription = this.recipeService.onRecipeUpdate().subscribe(() => {
      this.loadRecipes();
    });
  }

  loadRecipes() {
    this.recipeService.getRecipes().subscribe({
      next: (recipes) => {
        this.recipes = recipes;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load recipes';
      }
    });
  }

  openDeleteModal(recipe: Recipe) {
    this.selectedRecipe = recipe;
    this.showDeleteModal = true;
  }

  deleteRecipe() {
    if (this.selectedRecipe) {
      this.recipeService.deleteRecipe(this.selectedRecipe.recipeId).subscribe({
        next: () => {
          this.recipes = this.recipes.filter(r => r.recipeId !== this.selectedRecipe!.recipeId);
          this.showDeleteModal = false;
          this.selectedRecipe = null;
          this.recipeService.notifyRecipeUpdate();
        },
        error: (err) => {
          this.error = err.message || 'Failed to delete recipe';
          this.showDeleteModal = false;
        }
      });
    }
  }

  ngOnDestroy() {
    if (this.updateSubscription) {
      this.updateSubscription.unsubscribe();
    }
  }
}