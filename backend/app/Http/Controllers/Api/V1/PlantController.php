<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\PlantResource;
use App\Models\Plant;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class PlantController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Plant::query()->active()->orderBy('sort_order')->orderBy('name');

        if ($request->boolean('featured')) {
            $query->featured();
        }

        if ($request->filled('care_level')) {
            $query->where('care_level', $request->string('care_level'));
        }

        return PlantResource::collection($query->paginate((int) $request->integer('per_page', 12)));
    }

    public function show(Plant $plant): PlantResource
    {
        abort_unless($plant->is_active, 404);

        return new PlantResource($plant);
    }
}