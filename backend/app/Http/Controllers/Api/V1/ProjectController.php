<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectCategoryResource;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use App\Models\ProjectCategory;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProjectController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Project::query()
            ->active()
            ->with('category')
            ->orderBy('sort_order')
            ->latest('completed_at');

        if ($request->boolean('featured')) {
            $query->featured();
        }

        if ($request->filled('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $request->string('category')));
        }

        return ProjectResource::collection($query->paginate((int) $request->integer('per_page', 12)));
    }

    public function show(Project $project): ProjectResource
    {
        abort_unless($project->is_active, 404);

        $project->load(['category', 'images']);

        return new ProjectResource($project);
    }

    public function categories(): AnonymousResourceCollection
    {
        return ProjectCategoryResource::collection(
            ProjectCategory::query()->active()->withCount('projects')->orderBy('sort_order')->get()
        );
    }
}