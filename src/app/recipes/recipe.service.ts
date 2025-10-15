import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Recipe {
  recipeId: string;
  userId: string;
  title: string;
  chef: string;
  ingredients: { itemName: string; quantity: string }[];
  instructions: string[];
  mealType: string;
  cuisineType: string;
  prepTime: number;
  cookTime: number;
  difficulty: string;
  servings: number;
  createdDate: string;
}

export interface RecipeCreateRequest {
  name: string;
  ingredients: string;
  instructions: string;
  mealType: string;
  cuisineType: string;
  prepTime: number;
  cookTime: number;
  difficulty: string;
  servings: number;
}

export interface HealthAnalysis {
  healthScore: number;
  concerns: string[];
  suggestions: string[];
}

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private apiUrl = 'http://localhost:8080';
  private recipeUpdated = new Subject<void>();

  constructor(private http: HttpClient) {}

  getRecipes(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`${this.apiUrl}/recipes-34897828?api=1`, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error fetching recipes:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to fetch recipes'));
      })
    );
  }

  getRecipe(recipeId: string): Observable<Recipe> {
    return this.http.get<Recipe>(`${this.apiUrl}/api/recipes/single-34897828?recipeId=${recipeId}`, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error fetching recipe:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to fetch recipe'));
      })
    );
  }

  createRecipe(recipe: RecipeCreateRequest): Observable<Recipe> {
    return this.http.post<Recipe>(`${this.apiUrl}/add-recipe-34897828`, recipe, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error creating recipe:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to create recipe'));
      })
    );
  }

  updateRecipe(recipe: Partial<Recipe> & { recipeId: string; name?: string }): Observable<Recipe> {
    const payload = {
      recipeId: recipe.recipeId,
      name: recipe.name || recipe.title || '',
      ingredients: recipe.ingredients ? (typeof recipe.ingredients === 'string' ? recipe.ingredients : recipe.ingredients.map(i => `${i.itemName} ${i.quantity}`).join(', ')) : '',
      instructions: recipe.instructions ? (typeof recipe.instructions === 'string' ? recipe.instructions : recipe.instructions.join('\n')) : '',
      mealType: recipe.mealType || '',
      cuisineType: recipe.cuisineType || '',
      prepTime: recipe.prepTime || 0,
      cookTime: recipe.cookTime || 0,
      difficulty: recipe.difficulty || '',
      servings: recipe.servings || 0
    };
    console.log('Backend payload:', payload); // Debug log
    return this.http.post<Recipe>(`${this.apiUrl}/edit-recipe-34897828`, payload, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error updating recipe:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to update recipe'));
      })
    );
  }

  deleteRecipe(recipeId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/delete-recipe-34897828`, { recipeId }, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error deleting recipe:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to delete recipe'));
      })
    );
  }

  analyzeRecipeHealth(ingredients: string[]): Observable<HealthAnalysis> {
    return this.http.post<HealthAnalysis>(`${this.apiUrl}/analyze-recipe-health-34897828`, { ingredients }, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error analyzing recipe health:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to analyze recipe health'));
      })
    );
  }

  notifyRecipeUpdate() {
    this.recipeUpdated.next();
  }

  onRecipeUpdate(): Observable<void> {
    return this.recipeUpdated.asObservable();
  }
}