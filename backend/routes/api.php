<?php

use App\Http\Controllers\Api\V1\BlogPostController;
use App\Http\Controllers\Api\V1\BookingController;
use App\Http\Controllers\Api\V1\ClientController;
use App\Http\Controllers\Api\V1\ContactMessageController;
use App\Http\Controllers\Api\V1\HomeController;
use App\Http\Controllers\Api\V1\LeadController;
use App\Http\Controllers\Api\V1\PlantController;
use App\Http\Controllers\Api\V1\ProductController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\ServiceController;
use App\Http\Controllers\Api\V1\SettingController;
use App\Http\Controllers\Api\V1\TeamMemberController;
use App\Http\Controllers\Api\V1\TestimonialController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->name('api.v1.')->group(function () {
    Route::get('home', HomeController::class)->name('home');

    Route::get('services', [ServiceController::class, 'index'])->name('services.index');
    Route::get('services/{service:slug}', [ServiceController::class, 'show'])->name('services.show');

    Route::get('projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::get('projects/categories', [ProjectController::class, 'categories'])->name('projects.categories');
    Route::get('projects/{project:slug}', [ProjectController::class, 'show'])->name('projects.show');

    Route::get('products', [ProductController::class, 'index'])->name('products.index');
    Route::get('products/categories', [ProductController::class, 'categories'])->name('products.categories');
    Route::get('products/{product:slug}', [ProductController::class, 'show'])->name('products.show');

    Route::get('plants', [PlantController::class, 'index'])->name('plants.index');
    Route::get('plants/{plant:slug}', [PlantController::class, 'show'])->name('plants.show');

    Route::get('blog', [BlogPostController::class, 'index'])->name('blog.index');
    Route::get('blog/categories', [BlogPostController::class, 'categories'])->name('blog.categories');
    Route::get('blog/{blogPost:slug}', [BlogPostController::class, 'show'])->name('blog.show');

    Route::get('testimonials', [TestimonialController::class, 'index'])->name('testimonials.index');

    Route::get('team', [TeamMemberController::class, 'index'])->name('team.index');
    Route::get('team/{teamMember:slug}', [TeamMemberController::class, 'show'])->name('team.show');

    Route::get('clients', [ClientController::class, 'index'])->name('clients.index');

    Route::get('settings', [SettingController::class, 'index'])->name('settings.index');

    Route::middleware('throttle:forms')->group(function () {
        Route::post('leads', [LeadController::class, 'store'])->name('leads.store');
        Route::post('bookings', [BookingController::class, 'store'])->name('bookings.store');
        Route::post('contact', [ContactMessageController::class, 'store'])->name('contact.store');
    });
});
